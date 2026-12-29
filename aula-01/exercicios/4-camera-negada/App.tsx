import { useState } from 'react'
import { Botao, Cartao, Tela } from './pecas'

type Permissao = 'não perguntei' | 'permitiu' | 'negou'

// Exercício 4: quem nega a câmera fica sem saída. Dê a essa pessoa outro caminho.
// A permissão aqui é de mentira: os dois botões fazem o papel da pergunta do sistema.
export default function App() {
  const [permissao, setPermissao] = useState<Permissao>('não perguntei')

  if (permissao === 'não perguntei') {
    return (
      <Tela titulo="Anexo do pedido">
        <Cartao titulo="Permitir que Avisos do Campus use a câmera?" detalhe="Para fotografar o documento" />
        <Botao texto="Permitir" aoTocar={() => setPermissao('permitiu')} />
        <Botao texto="Não permitir" aoTocar={() => setPermissao('negou')} />
      </Tela>
    )
  }

  if (permissao === 'permitiu') {
    return (
      <Tela titulo="Anexo do pedido">
        <Cartao titulo="Fotografe o documento" detalhe="A foto aparece aqui antes do envio" />
        <Botao texto="Tirar foto" aoTocar={() => {}} />
      </Tela>
    )
  }

  // Complete esta tela.
  return (
    <Tela titulo="Anexo do pedido">
      <Cartao titulo="Erro" detalhe="Sem permissão" />
    </Tela>
  )
}
