// Servidor da aula, sem nenhum pacote: node servidor/servidor.mjs
// Guarda os avisos na memória. Fechou, voltou ao começo.
import { createServer } from 'node:http'
import { networkInterfaces } from 'node:os'

const PORTA = Number(process.env.PORTA ?? 3333)
const ATRASO = Number(process.env.ATRASO ?? 0) // milissegundos; use para ver o app esperando
const VALIDADE = 30 * 24 * 60 * 60 * 1000 // um aviso vale 30 dias; depois some do servidor e dos aparelhos
const CATEGORIAS = ['geral', 'aula', 'evento', 'carona']

const agora = Date.now()
const avisos = new Map([
  { id: '1', titulo: 'Mudança de sala', local: 'Hoje, 19h, sala 204', mensagem: 'A aula de PDM será no segundo andar.', categoria: 'aula', criadoEm: agora },
  { id: '2', titulo: 'Biblioteca fecha mais cedo', local: 'Sexta, 18h', mensagem: 'O prédio passa por dedetização. A devolução de livros fica para segunda.', categoria: 'geral', criadoEm: agora - 1 },
  { id: '3', titulo: 'Carona para Coromandel', local: 'Portão 2, 22h40', mensagem: 'Duas vagas no carro. Combine pelo mural do bloco B.', categoria: 'carona', criadoEm: agora - 2 },
].map((a) => [a.id, a]))

const texto = (v, max) => typeof v === 'string' && v.trim() !== '' && v.length <= max

function responder(res, codigo, corpo) {
  res.writeHead(codigo, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(corpo === undefined ? undefined : JSON.stringify(corpo))
}

async function lerCorpo(req) {
  let dados = ''
  for await (const parte of req) {
    dados += parte
    if (dados.length > 10_000) throw new Error('corpo grande demais')
  }
  return JSON.parse(dados)
}

createServer(async (req, res) => {
  await new Promise((ok) => setTimeout(ok, ATRASO))
  const [, recurso, id] = new URL(req.url, 'http://x').pathname.split('/')
  console.log(new Date().toLocaleTimeString('pt-BR'), req.method, req.url)

  try {
    if (recurso !== 'avisos') return responder(res, 404, { erro: 'endereço desconhecido' })
    for (const a of avisos.values()) if (Date.now() - a.criadoEm > VALIDADE) avisos.delete(a.id)
    if (req.method === 'GET' && !id) return responder(res, 200, [...avisos.values()])
    if (req.method === 'PUT' && id) {
      const a = await lerCorpo(req)
      if (!texto(a.titulo, 80) || !texto(a.local, 80) || !texto(a.mensagem, 500) || !CATEGORIAS.includes(a.categoria)) {
        return responder(res, 400, { erro: 'aviso incompleto' })
      }
      const novo = !avisos.has(id)
      avisos.set(id, { id, titulo: a.titulo, local: a.local, mensagem: a.mensagem, categoria: a.categoria, criadoEm: Number(a.criadoEm) || Date.now() })
      return responder(res, novo ? 201 : 200, avisos.get(id))
    }
    if (req.method === 'DELETE' && id) {
      avisos.delete(id)
      return responder(res, 204)
    }
    responder(res, 405, { erro: 'método não aceito' })
  } catch (erro) {
    responder(res, 400, { erro: String(erro.message) })
  }
}).listen(PORTA, () => {
  const ips = Object.values(networkInterfaces()).flat().filter((r) => r.family === 'IPv4' && !r.internal)
  console.log('Servidor no ar. No celular, use um destes endereços:')
  for (const r of ips) console.log(`  EXPO_PUBLIC_API=http://${r.address}:${PORTA}`)
})
