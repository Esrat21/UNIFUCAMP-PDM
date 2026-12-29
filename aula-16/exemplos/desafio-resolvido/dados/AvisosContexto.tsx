import { createContext, ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useNetworkState } from 'expo-network'
import { useSQLiteContext } from 'expo-sqlite'
import * as banco from './banco'
import { esquecerLidos } from './guardado'
import { sincronizar } from './sincronizar'
import { Aviso, Filtro, Rascunho, Resumo } from './tipos'

type Sinal = { tipo: 'atualizando' } | { tipo: 'em dia'; hora: string } | { tipo: 'sem atualizar'; motivo: string }

// As telas não escrevem SQL nem falam com o servidor. Elas chamam estas funções.
type Contexto = {
  mudancas: number // cresce a cada gravação, e avisa as telas de que é hora de ler de novo
  sinal: Sinal
  atualizar: () => Promise<void>
  publicar: (rascunho: Rascunho) => Promise<void>
  mudarLido: (id: string, lido: boolean) => Promise<void>
  apagar: (id: string) => Promise<void>
  apagarMeusDados: () => Promise<void>
  copiarMeusDados: () => Promise<string>
}

const AvisosContexto = createContext<Contexto | null>(null)

export function AvisosProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext()
  const { isConnected } = useNetworkState()
  const [mudancas, setMudancas] = useState(0)
  const [sinal, setSinal] = useState<Sinal>({ tipo: 'atualizando' })
  const ocupado = useRef(false)
  const deNovo = useRef(false)

  const atualizar = useCallback(async () => {
    if (ocupado.current) {
      deNovo.current = true // duas ao mesmo tempo mandariam a fila em dobro; esta espera a vez
      return
    }
    ocupado.current = true
    setSinal({ tipo: 'atualizando' })
    try {
      do {
        deNovo.current = false
        await sincronizar(db)
      } while (deNovo.current)
      setSinal({ tipo: 'em dia', hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) })
    } catch (erro) {
      setSinal({ tipo: 'sem atualizar', motivo: erro instanceof Error ? erro.message : 'Algo deu errado.' })
    } finally {
      ocupado.current = false
      setMudancas((n) => n + 1)
    }
  }, [db])

  // Roda quando o app abre e toda vez que a conexão volta.
  useEffect(() => {
    if (isConnected === false) setSinal({ tipo: 'sem atualizar', motivo: 'Sem conexão.' })
    else atualizar()
  }, [isConnected, atualizar])

  // Grava no aparelho, redesenha e só então tenta o servidor.
  async function gravar(trabalho: Promise<void>, mandar: boolean) {
    await trabalho
    setMudancas((n) => n + 1)
    if (mandar && isConnected !== false) atualizar()
  }

  const valor: Contexto = {
    mudancas,
    sinal,
    atualizar,
    publicar: (rascunho) => gravar(banco.inserir(db, rascunho), true),
    mudarLido: (id, lido) => gravar(banco.mudarLido(db, id, lido), false), // o lido é de cada aparelho
    apagar: (id) => gravar(banco.marcarParaApagar(db, id), true),
    apagarMeusDados: () => gravar(banco.apagarMeusDados(db).then(esquecerLidos), true),
    copiarMeusDados: () => banco.copiarMeusDados(db),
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

export function useResumo() {
  const db = useSQLiteContext()
  const { mudancas } = useAvisos()
  const [resumo, setResumo] = useState<Resumo | null>(null)

  useEffect(() => {
    banco.resumir(db).then(setResumo)
  }, [db, mudancas])

  return resumo
}
