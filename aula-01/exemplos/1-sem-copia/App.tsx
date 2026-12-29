import { useState } from 'react'
import { Botao, Cartao, Tela } from './pecas'
import { Aviso, servidor } from './simulador/servidor'

// Etapa 1: o app pede os avisos a cada toque e não guarda nada.
export default function App() {
  // O estado: o que o app sabe agora.
  const [avisos, setAvisos] = useState<Aviso[]>([])
  const [erro, setErro] = useState(false)

  // O que acontece no toque em Atualizar.
  async function atualizar() {
    try {
      setAvisos(await servidor.listarAvisos())
      setErro(false)
    } catch {
      setAvisos([])
      setErro(true)
    }
  }

  // A tela, montada a partir do estado.
  return (
    <Tela titulo="Avisos">
      <Botao texto="Atualizar" aoTocar={atualizar} />
      {erro && <Cartao titulo="Não foi possível buscar os avisos" detalhe="Verifique a conexão" />}
      {avisos.map((aviso) => (
        <Cartao key={aviso.id} titulo={aviso.titulo} detalhe={aviso.quando} />
      ))}
    </Tela>
  )
}
