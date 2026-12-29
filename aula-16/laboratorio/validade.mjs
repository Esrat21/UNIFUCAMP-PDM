// Publica dois avisos de teste, um com 29 dias e outro com 31, e mostra o que o servidor devolve.
// Uso: node validade.mjs   (com o servidor da aula ligado neste computador)
const API = `http://localhost:${process.env.PORTA ?? 3333}/avisos`
const DIA = 24 * 60 * 60 * 1000

for (const dias of [29, 31]) {
  await fetch(`${API}/teste-${dias}`, {
    method: 'PUT',
    body: JSON.stringify({ titulo: `Aviso de ${dias} dias`, local: 'Teste', mensagem: 'Teste', categoria: 'geral', criadoEm: Date.now() - dias * DIA }),
  })
  console.log(`publicado: Aviso de ${dias} dias`)
}

const avisos = await (await fetch(API)).json()
console.log('\no servidor devolve:')
for (const aviso of avisos) console.log(`  ${aviso.titulo}`)

await fetch(`${API}/teste-29`, { method: 'DELETE' })
await fetch(`${API}/teste-31`, { method: 'DELETE' })
