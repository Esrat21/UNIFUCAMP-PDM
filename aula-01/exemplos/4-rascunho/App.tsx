import { useEffect, useState } from 'react'
import { guardar, ler } from './armazenamento'
import { Campo, Faixa, Tela } from './pecas'

// Etapa 4: escreva um pedido, feche o app no meio e abra de novo.
// Depois troque false por true e repita.
const SALVAR = false

export default function App() {
  // O texto digitado mora na memória.
  const [texto, setTexto] = useState('')

  async function escrever(novo: string) {
    setTexto(novo)
    if (SALVAR) await guardar('rascunho', novo) // e agora também no armazenamento
  }

  // Ao abrir, procura o rascunho que ficou guardado.
  useEffect(() => {
    async function abrir() {
      const rascunho = await ler<string>('rascunho')
      if (rascunho) setTexto(rascunho)
    }
    abrir()
  }, [])

  return (
    <Tela titulo="Novo pedido">
      <Campo nome="Escreva o seu pedido" valor={texto} aoMudar={escrever} />
      {SALVAR && texto !== '' && <Faixa texto="Rascunho salvo neste aparelho" />}
    </Tela>
  )
}
