import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { useSQLiteContext } from 'expo-sqlite'
import * as banco from './banco'
import { Aviso, Rascunho } from './tipos'

// As telas não escrevem SQL. Elas chamam estas funções.
type Contexto = {
  avisos: Aviso[]
  carregando: boolean
  publicar: (rascunho: Rascunho) => Promise<void>
  mudarLido: (id: string, lido: boolean) => Promise<void>
  apagar: (id: string) => Promise<void>
}

const AvisosContexto = createContext<Contexto | null>(null)

export function AvisosProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext()
  const [avisos, setAvisos] = useState<Aviso[]>([])
  const [carregando, setCarregando] = useState(true)

  async function ler() {
    setAvisos(await banco.listar(db))
    setCarregando(false)
  }

  useEffect(() => { ler() }, [])

  // Primeiro grava, depois lê de novo. A tela mostra o que está no banco.
  const valor: Contexto = {
    avisos,
    carregando,
    publicar: (rascunho) => banco.inserir(db, rascunho).then(ler),
    mudarLido: (id, lido) => banco.mudarLido(db, id, lido).then(ler),
    apagar: (id) => banco.apagar(db, id).then(ler),
  }
  return <AvisosContexto.Provider value={valor}>{children}</AvisosContexto.Provider>
}

export function useAvisos() {
  const contexto = useContext(AvisosContexto)
  if (contexto === null) throw new Error('useAvisos precisa estar dentro de AvisosProvider')
  return contexto
}
