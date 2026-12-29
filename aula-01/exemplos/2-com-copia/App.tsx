import { useEffect, useState } from 'react'
import { agora, guardar, ler } from './armazenamento'
import { Botao, Cartao, Faixa, Tela } from './pecas'
import { Aviso, servidor } from './simulador/servidor'

type Copia = { avisos: Aviso[]; hora: string }

// Etapa 2: a última lista fica guardada no aparelho, com a hora em que chegou.
export default function App() {
  const [avisos, setAvisos] = useState<Aviso[]>([])
  const [frase, setFrase] = useState('')

  async function atualizar() {
    try {
      const novos = await servidor.listarAvisos()
      setAvisos(novos)
      setFrase('Atualizado agora')
      await guardar('copia', { avisos: novos, hora: agora() })
    } catch {
      const copia = await ler<Copia>('copia')
      if (copia) setFrase(`Sem internet. Lista de ${copia.hora}.`)
      else setFrase('Sem internet e nenhuma lista guardada.')
    }
  }

  // Executa uma vez, quando o app abre: mostra a cópia e tenta atualizar.
  useEffect(() => {
    async function abrir() {
      const copia = await ler<Copia>('copia')
      if (copia) setAvisos(copia.avisos)
      await atualizar()
    }
    abrir()
  }, [])

  return (
    <Tela titulo="Avisos">
      {frase !== '' && <Faixa texto={frase} alerta={frase.startsWith('Sem internet')} />}
      {avisos.map((aviso) => (
        <Cartao key={aviso.id} titulo={aviso.titulo} detalhe={aviso.quando} />
      ))}
      <Botao texto="Atualizar" aoTocar={atualizar} />
    </Tela>
  )
}
