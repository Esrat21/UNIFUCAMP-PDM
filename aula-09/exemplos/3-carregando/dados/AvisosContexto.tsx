import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { Alert } from 'react-native'
import { guardarLidos, lerLidos } from './guardado'
import { AVISOS_INICIAIS } from './iniciais'
import { Aviso, Rascunho } from './tipos'

// O que qualquer tela do app pode usar.
type Contexto = {
  avisos: Aviso[]
  carregando: boolean
  publicar: (rascunho: Rascunho) => void
  alternarLido: (id: string) => void
}

const AvisosContexto = createContext<Contexto | null>(null)

// Fica em volta de todas as telas. Por isso a lista não some quando uma tela fecha.
export function AvisosProvider({ children }: { children: ReactNode }) {
  const [avisos, setAvisos] = useState(AVISOS_INICIAIS)
  const [carregando, setCarregando] = useState(true)

  // Uma vez, quando o app abre: junta a lista com o que estava guardado no aparelho.
  useEffect(() => {
    lerLidos().then((ids) => {
      setAvisos((atuais) => atuais.map((a) => ({ ...a, lido: ids.includes(a.id) })))
      setCarregando(false)
    })
  }, [])

  function publicar(rascunho: Rascunho) {
    const novo: Aviso = { ...rascunho, id: String(Date.now()), lido: false }
    setAvisos((atuais) => [novo, ...atuais])
  }

  async function alternarLido(id: string) {
    const seguintes = avisos.map((a) => (a.id === id ? { ...a, lido: !a.lido } : a))
    setAvisos(seguintes) // a tela muda na hora; o disco vem depois
    const guardou = await guardarLidos(seguintes.filter((a) => a.lido).map((a) => a.id))
    if (!guardou) Alert.alert('Não foi possível guardar', 'A marca pode sumir quando o app fechar.')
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
