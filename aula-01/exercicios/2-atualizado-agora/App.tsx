import { useEffect, useState } from 'react'
import { ler, guardar, agora } from './armazenamento'
import { Botao, Cartao, Faixa, Tela } from './pecas'
import { Aviso, servidor } from './simulador/servidor'

type Copia = { avisos: Aviso[]; hora: string }

// Exercício 2: desligue a rede e toque em Atualizar.
// O app diz "Atualizado agora" mesmo assim. Descubra por quê e conserte.
export default function App() {
  const [avisos, setAvisos] = useState<Aviso[]>([])
  const [frase, setFrase] = useState('')

  async function atualizar() {
    setFrase('Atualizado agora')
    try {
      const novos = await servidor.listarAvisos()
      setAvisos(novos)
      await guardar('copia', { avisos: novos, hora: agora() })
    } catch {
      const copia = await ler<Copia>('copia')
      if (copia) setAvisos(copia.avisos)
    }
  }

  useEffect(() => {
    atualizar()
  }, [])

  return (
    <Tela titulo="Avisos">
      {frase !== '' && <Faixa texto={frase} />}
      {avisos.map((aviso) => (
        <Cartao key={aviso.id} titulo={aviso.titulo} detalhe={aviso.quando} />
      ))}
      <Botao texto="Atualizar" aoTocar={atualizar} />
    </Tela>
  )
}
