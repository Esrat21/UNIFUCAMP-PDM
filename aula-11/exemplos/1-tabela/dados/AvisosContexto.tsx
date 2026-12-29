import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { useSQLiteContext } from 'expo-sqlite'
import * as banco from './banco'
import { Aviso, Rascunho } from './tipos'

// O que qualquer tela do app pode usar.
type Contexto = {
  avisos: Aviso[]
  carregando: boolean
  publicar: (rascunho: Rascunho) => void
  alternarLido: (id: string) => void
}

const AvisosContexto = createContext<Contexto | null>(null)

export function AvisosProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext()
  const [avisos, setAvisos] = useState<Aviso[]>([])
  const [carregando, setCarregando] = useState(true)

  // A lista agora vem do banco. O que muda depois ainda fica só na memória.
  useEffect(() => {
    banco.listar(db).then((lista) => {
      setAvisos(lista)
      setCarregando(false)
    })
  }, [db])

  function publicar(rascunho: Rascunho) {
    const agora = Date.now()
    setAvisos((atuais) => [{ ...rascunho, id: String(agora), lido: false, criadoEm: agora }, ...atuais])
  }

  function alternarLido(id: string) {
    setAvisos((atuais) => atuais.map((a) => (a.id === id ? { ...a, lido: !a.lido } : a)))
  }

  return (
    <AvisosContexto.Provider value={{ avisos, carregando, publicar, alternarLido }}>{children}</AvisosContexto.Provider>
  )
}

export function useAvisos() {
  const contexto = useContext(AvisosContexto)
  if (contexto === null) throw new Error('useAvisos precisa estar dentro de AvisosProvider')
  return contexto
}
