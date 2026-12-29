import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react'
import { useSQLiteContext } from 'expo-sqlite'
import * as banco from './banco'
import { baixar } from './rede'
import { Aviso, Filtro, Rascunho } from './tipos'

type Sinal = { tipo: 'atualizando' } | { tipo: 'em dia'; hora: string } | { tipo: 'sem atualizar'; motivo: string }

// As telas não escrevem SQL nem falam com o servidor. Elas chamam estas funções.
type Contexto = {
  mudancas: number // cresce a cada gravação, e avisa as telas de que é hora de ler de novo
  sinal: Sinal
  atualizar: () => Promise<void>
  publicar: (rascunho: Rascunho) => Promise<void>
  mudarLido: (id: string, lido: boolean) => Promise<void>
  apagar: (id: string) => Promise<void>
}

const AvisosContexto = createContext<Contexto | null>(null)

export function AvisosProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext()
  const [mudancas, setMudancas] = useState(0)
  const [sinal, setSinal] = useState<Sinal>({ tipo: 'atualizando' })
  const mudou = () => setMudancas((n) => n + 1)

  // A lista do banco já está na tela. Isto roda por trás e troca o que mudou.
  const atualizar = useCallback(async () => {
    setSinal({ tipo: 'atualizando' })
    try {
      await banco.receber(db, await baixar())
      setSinal({ tipo: 'em dia', hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) })
    } catch (erro) {
      setSinal({ tipo: 'sem atualizar', motivo: erro instanceof Error ? erro.message : 'Algo deu errado.' })
    } finally {
      setMudancas((n) => n + 1)
    }
  }, [db])

  useEffect(() => { atualizar() }, [atualizar])

  const valor: Contexto = {
    mudancas,
    sinal,
    atualizar,
    publicar: (rascunho) => banco.inserir(db, rascunho).then(mudou),
    mudarLido: (id, lido) => banco.mudarLido(db, id, lido).then(mudou),
    apagar: (id) => banco.apagar(db, id).then(mudou),
  }
  return <AvisosContexto.Provider value={valor}>{children}</AvisosContexto.Provider>
}

export function useAvisos() {
  const contexto = useContext(AvisosContexto)
  if (contexto === null) throw new Error('useAvisos precisa estar dentro de AvisosProvider')
  return contexto
}

// Lista do banco, refeita quando o filtro muda ou quando alguém grava.
export function useLista({ busca, soNovos }: Filtro) {
  const db = useSQLiteContext()
  const { mudancas } = useAvisos()
  const [avisos, setAvisos] = useState<Aviso[] | null>(null)
  const [novos, setNovos] = useState(0)

  useEffect(() => {
    let valendo = true // uma busca antiga que termina atrasada não pode apagar a mais nova
    Promise.all([banco.listar(db, { busca, soNovos }), banco.contarNovos(db)]).then(([lista, total]) => {
      if (!valendo) return
      setAvisos(lista)
      setNovos(total)
    })
    return () => { valendo = false }
  }, [db, busca, soNovos, mudancas])

  return { avisos, novos }
}

// undefined: ainda lendo. null: não existe.
export function useAviso(id: string) {
  const db = useSQLiteContext()
  const { mudancas } = useAvisos()
  const [aviso, setAviso] = useState<Aviso | null | undefined>(undefined)

  useEffect(() => {
    banco.buscarPorId(db, id).then(setAviso)
  }, [db, id, mudancas])

  return aviso
}
