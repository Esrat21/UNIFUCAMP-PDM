import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { useSQLiteContext } from 'expo-sqlite'
import * as banco from './banco'
import { Aviso, Filtro, Rascunho } from './tipos'

// As telas não escrevem SQL. Elas chamam estas funções.
type Contexto = {
  mudancas: number // cresce a cada gravação, e avisa as telas de que é hora de ler de novo
  publicar: (rascunho: Rascunho) => Promise<void>
  mudarLido: (id: string, lido: boolean) => Promise<void>
  apagar: (id: string) => Promise<void>
}

const AvisosContexto = createContext<Contexto | null>(null)

export function AvisosProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext()
  const [mudancas, setMudancas] = useState(0)
  const mudou = () => setMudancas((n) => n + 1)

  const valor: Contexto = {
    mudancas,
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
export function useLista({ busca, soNovos, categoria }: Filtro) {
  const db = useSQLiteContext()
  const { mudancas } = useAvisos()
  const [avisos, setAvisos] = useState<Aviso[] | null>(null)
  const [novos, setNovos] = useState(0)

  useEffect(() => {
    let valendo = true // uma busca antiga que termina atrasada não pode apagar a mais nova
    Promise.all([banco.listar(db, { busca, soNovos, categoria }), banco.contarNovos(db)]).then(([lista, total]) => {
      if (!valendo) return
      setAvisos(lista)
      setNovos(total)
    })
    return () => { valendo = false }
  }, [db, busca, soNovos, categoria, mudancas])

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
