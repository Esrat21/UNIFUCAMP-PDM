// Uma solução para leitura.mjs. Execute: node leitura-resolvida.mjs
// Ela recebe o que veio do disco (um texto ou null) e SEMPRE devolve uma lista de textos.

function ler(texto) {
  try {
    if (texto === null) return []
    const valor = JSON.parse(texto)
    if (!Array.isArray(valor)) return []
    return valor.filter((id) => typeof id === 'string')
  } catch {
    return []
  }
}

// Daqui para baixo não precisa mudar.
const casos = [
  ['primeira vez que o app abre', null, []],
  ['dois avisos lidos', '["1","3"]', ['1', '3']],
  ['gravação cortada no meio', '["1","3', []],
  ['formato de uma versão antiga', '{"1":true}', []],
  ['número no meio dos textos', '["1",3]', ['1']],
  ['a palavra null guardada', 'null', []],
]
let certos = 0
for (const [nome, texto, esperado] of casos) {
  let veio
  try {
    veio = ler(texto)
  } catch (erro) {
    veio = `${erro.name}: ${erro.message}`
  }
  const certo = JSON.stringify(veio) === JSON.stringify(esperado)
  if (certo) certos++
  console.log(certo ? 'certo ' : 'ERRADO', nome)
  if (!certo) console.log('        esperava', esperado, 'e veio', veio)
}
console.log(`${certos} de ${casos.length}`)
