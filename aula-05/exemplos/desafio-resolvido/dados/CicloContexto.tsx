import { createContext, ReactNode, useContext, useEffect, useState } from 'react'
import { AppState } from 'react-native'

export type Passagem = { id: number; estado: string; hora: string; quando: number }

const CicloContexto = createContext<Passagem[]>([])

// Anota cada vez que o app passa para a frente ou sai dela.
export function CicloProvider({ children }: { children: ReactNode }) {
  const [passagens, setPassagens] = useState<Passagem[]>([])

  useEffect(() => {
    function anotar(estado: string) {
      const agora = new Date()
      const hora = agora.toLocaleTimeString('pt-BR')
      setPassagens((antes) => [{ id: antes.length + 1, estado, hora, quando: agora.getTime() }, ...antes])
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

// A lista começa pela passagem mais nova: a volta vem antes da saída.
export function resumir(passagens: Passagem[]) {
  // No iOS também passa por inactive, que não conta como saída.
  const saidas = passagens.filter((p) => p.estado === 'background').length
  const saida = passagens.findIndex((p) => p.estado === 'background')
  const volta = passagens.slice(0, saida === -1 ? 0 : saida).findLast((p) => p.estado === 'active')
  const segundos = volta === undefined ? null : Math.round((volta.quando - passagens[saida].quando) / 1000)
  return { saidas, segundos }
}
