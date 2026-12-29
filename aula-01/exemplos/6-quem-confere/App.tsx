import { useState } from 'react'
import { Botao, Cartao, Faixa, Tela } from './pecas'
import { servidor } from './simulador/servidor'

// Etapa 6: o app esconde o botão Publicar de quem não é da secretaria. Isso protege?
export default function App() {
  const [pessoa, setPessoa] = useState('Bia, aluna')
  const [resposta, setResposta] = useState('')

  async function publicar() {
    try {
      setResposta(await servidor.publicar(pessoa, 'Hoje não tem aula'))
    } catch {
      setResposta('O servidor não respondeu')
    }
  }

  return (
    <Tela titulo="Mural">
      <Cartao titulo={`Você entrou como ${pessoa}`} detalhe="Só a secretaria publica avisos" />
      <Botao texto="Entrar como secretaria" aoTocar={() => setPessoa('secretaria')} />
      <Botao texto="Entrar como Bia, aluna" aoTocar={() => setPessoa('Bia, aluna')} />

      {/* O botão some para a Bia. */}
      {pessoa === 'secretaria' && <Botao texto="Publicar aviso" aoTocar={publicar} />}

      {/* O mesmo pedido, feito por um programa que não é o app. */}
      <Botao texto="Mandar o pedido por fora do app" aoTocar={publicar} />
      {resposta !== '' && <Faixa texto={`Resposta do servidor: ${resposta}`} />}
    </Tela>
  )
}
