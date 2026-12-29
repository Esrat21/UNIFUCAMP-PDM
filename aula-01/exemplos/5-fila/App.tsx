import { useState } from 'react'
import { Botao, Campo, Faixa, Tela } from './pecas'
import { Pedido, servidor } from './simulador/servidor'

// Etapa 5: sem rede, o pedido espera em uma fila. Ele só sai dela depois da confirmação.
// Troque false por true para dar um número a cada pedido.
const COM_NUMERO = false

export default function App() {
  const [texto, setTexto] = useState('Preciso da declaração de matrícula')
  const [fila, setFila] = useState<Pedido[]>([])
  const [frase, setFrase] = useState('')

  function enviar() {
    const pedido: Pedido = COM_NUMERO ? { numero: Date.now(), texto } : { texto }
    setTexto('')
    tentar([...fila, pedido])
  }

  // Envia um pedido de cada vez, do mais antigo para o mais novo.
  async function tentar(pedidos: Pedido[]) {
    setFila(pedidos)
    setFrase('Enviando...')
    let faltam = pedidos
    try {
      while (faltam.length > 0) {
        await servidor.receberPedido(faltam[0])
        faltam = faltam.slice(1)
        setFila(faltam)
      }
      setFrase('Recebido pela secretaria')
    } catch {
      setFrase('Aguardando conexão para enviar')
    }
  }

  return (
    <Tela titulo="Novo pedido">
      <Campo nome="Escreva o seu pedido" valor={texto} aoMudar={setTexto} />
      <Botao texto="Enviar" aoTocar={enviar} />
      {frase !== '' && <Faixa texto={frase} alerta={fila.length > 0} />}
      {fila.length > 0 && <Botao texto={`Tentar de novo. Na fila: ${fila.length}`} aoTocar={() => tentar(fila)} />}
    </Tela>
  )
}
