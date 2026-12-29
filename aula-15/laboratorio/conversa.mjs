// Fala com o servidor da aula pelo terminal e mostra o que volta, sem passar pelo app.
//   node conversa.mjs entrar USUARIO SENHA
//   node conversa.mjs recados TOKEN "texto da busca"
//   node conversa.mjs apagar TOKEN ID "Cabecalho: valor"
// Só fala com localhost, de propósito: o servidor testado é sempre o seu.
const API = `http://localhost:${process.env.PORTA ?? 3333}`
const [acao, a = '', b = '', c = ''] = process.argv.slice(2)

const pedidos = {
  entrar: () => ['POST', '/entrar', {}, JSON.stringify({ usuario: a, senha: b })],
  recados: () => ['GET', `/recados?busca=${encodeURIComponent(b)}`, { Authorization: `Bearer ${a}` }],
  apagar: () => ['DELETE', `/recados/${b}`, { Authorization: `Bearer ${a}`, ...cabecalho(c) }],
}
function cabecalho(texto) {
  const [nome, ...valor] = texto.split(':')
  return valor.length === 0 ? {} : { [nome.trim()]: valor.join(':').trim() }
}

if (!(acao in pedidos)) {
  console.log('Use: entrar USUARIO SENHA, recados TOKEN "busca" ou apagar TOKEN ID "Cabecalho: valor"')
} else {
  const [method, caminho, headers, body] = pedidos[acao]()
  console.log(`> ${method} ${caminho}`)
  for (const [nome, valor] of Object.entries(headers)) console.log(`> ${nome}: ${valor}`)
  if (body) console.log(`> ${body}`)
  try {
    const resposta = await fetch(API + caminho, { method, headers, body })
    const texto = await resposta.text()
    console.log(`< ${resposta.status}`)
    try {
      console.log(JSON.stringify(JSON.parse(texto), null, 2))
    } catch {
      console.log(texto === '' ? '(sem corpo)' : texto)
    }
  } catch (erro) {
    console.log('Nenhuma resposta:', erro.cause?.code ?? erro.message)
  }
}
