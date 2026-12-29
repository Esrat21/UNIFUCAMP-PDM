import { useEffect, useState } from 'react'
import { Botao, Cartao, Faixa, Tela } from './pecas'
import { Aviso, servidor } from './simulador/servidor'

type Situacao = 'buscando' | 'erro' | 'pronto'

// Etapa 3: carregando, erro, vazio e lista são quatro telas diferentes.
export default function App() {
  const [situacao, setSituacao] = useState<Situacao>('buscando')
  const [avisos, setAvisos] = useState<Aviso[]>([])

  async function buscar() {
    setSituacao('buscando')
    try {
      setAvisos(await servidor.listarAvisos())
      setSituacao('pronto')
    } catch {
      setSituacao('erro')
    }
  }

  useEffect(() => {
    buscar()
  }, [])

  if (situacao === 'buscando') {
    return (
      <Tela titulo="Avisos">
        <Faixa texto="Buscando avisos..." />
      </Tela>
    )
  }

  if (situacao === 'erro') {
    return (
      <Tela titulo="Avisos">
        <Cartao titulo="Não foi possível buscar os avisos" detalhe="O servidor não respondeu" />
        <Botao texto="Tentar de novo" aoTocar={buscar} />
      </Tela>
    )
  }

  if (avisos.length === 0) {
    return (
      <Tela titulo="Avisos">
        <Cartao titulo="Nenhum aviso hoje" detalhe="Quando houver, aparece aqui" />
        <Botao texto="Atualizar" aoTocar={buscar} />
      </Tela>
    )
  }

  return (
    <Tela titulo="Avisos">
      {avisos.map((aviso) => (
        <Cartao key={aviso.id} titulo={aviso.titulo} detalhe={aviso.quando} />
      ))}
      <Botao texto="Atualizar" aoTocar={buscar} />
    </Tela>
  )
}
