import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { AppState } from 'react-native'

export type Passagem = { id: number; estado: string; hora: string }

const CicloContexto = createContext<Passagem[]>([])

// Anota cada vez que o app passa para a frente ou sai dela.
export function CicloProvider({ children }: { children: ReactNode }) {
  const [passagens, setPassagens] = useState<Passagem[]>([])

  useEffect(() => {
    function anotar(estado: string) {
      const hora = new Date().toLocaleTimeString('pt-BR')
      setPassagens((antes) => [{ id: antes.length + 1, estado, hora }, ...antes])
    }

    anotar('active')
    const inscricao = AppState.addEventListener('change', anotar)
    // Quem se inscreve também cancela: sem isto, cada montagem deixaria um ouvinte a mais.
    return () => inscricao.remove()
  }, [])

  return <CicloContexto.Provider value={passagens}>{children}</CicloContexto.Provider>
}

export function usePassagens() {
  return useContext(CicloContexto)
}
