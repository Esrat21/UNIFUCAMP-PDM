import { createContext, ReactNode, useContext, useState } from 'react'
import { AVISOS_INICIAIS } from './iniciais'
import { Aviso, Rascunho } from './tipos'

// O que qualquer tela do app pode usar.
type Contexto = {
  avisos: Aviso[]
  publicar: (rascunho: Rascunho) => void
  alternarLido: (id: string) => void
  apagar: (id: string) => void
}

const AvisosContexto = createContext<Contexto | null>(null)

// Fica em volta de todas as telas. Por isso a lista não some quando uma tela fecha.
export function AvisosProvider({ children }: { children: ReactNode }) {
  const [avisos, setAvisos] = useState(AVISOS_INICIAIS)

  function publicar(rascunho: Rascunho) {
    const novo: Aviso = { ...rascunho, id: String(Date.now()), lido: false }
    setAvisos((atuais) => [novo, ...atuais])
  }

  function alternarLido(id: string) {
    setAvisos((atuais) => atuais.map((a) => (a.id === id ? { ...a, lido: !a.lido } : a)))
  }

  function apagar(id: string) {
    setAvisos((atuais) => atuais.filter((a) => a.id !== id))
  }

  return (
    <AvisosContexto.Provider value={{ avisos, publicar, alternarLido, apagar }}>
      {children}
    </AvisosContexto.Provider>
  )
}

export function useAvisos() {
  const contexto = useContext(AvisosContexto)
  if (contexto === null) throw new Error('useAvisos precisa estar dentro de AvisosProvider')
  return contexto
}
