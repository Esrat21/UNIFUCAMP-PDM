// Faz um pedido HTTP e mostra a conversa inteira: o que foi (>) e o que voltou (<).
// Execute: node pede.mjs GET /avisos
//          node pede.mjs PUT /avisos/77 aviso.json
import { request } from 'node:http'
import { readFileSync } from 'node:fs'

const [metodo = 'GET', caminho = '/avisos', arquivo] = process.argv.slice(2)
const API = process.env.API ?? 'http://localhost:3333'
const corpo = arquivo ? readFileSync(new URL(arquivo, import.meta.url), 'utf8').trim() : undefined

const cabecalhos = corpo === undefined ? {} : { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(corpo) }
const pedido = request(API + caminho, { method: metodo, headers: cabecalhos }, async (resposta) => {
  console.log(`\n< HTTP/${resposta.httpVersion} ${resposta.statusCode} ${resposta.statusMessage}`)
  if (resposta.headers['content-type']) console.log('< Content-Type:', resposta.headers['content-type'])
  let texto = ''
  resposta.setEncoding('utf8')
  for await (const parte of resposta) texto += parte
  console.log('<')
  console.log(texto === '' ? '(sem corpo)' : JSON.stringify(JSON.parse(texto), null, 2))
})
pedido.on('error', (erro) => console.log('\nNenhuma resposta:', erro.code))

console.log(`> ${metodo} ${caminho} HTTP/1.1`)
console.log('> Host:', new URL(API).host)
if (corpo !== undefined) console.log(`> Content-Type: application/json\n>\n${corpo}`)
pedido.end(corpo)
