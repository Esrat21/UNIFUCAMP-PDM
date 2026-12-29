// O que acontece com cada valor ao virar texto e voltar. Preveja antes: node json.mjs
const valores = {
  'lista de ids': ['1', '3'],
  'texto com aspas': 'Copo "novo"',
  'número': 2,
  'verdadeiro': true,
  'data': new Date('2026-03-02T19:00:00Z'),
  'campo sem valor': { titulo: 'Reunião', local: undefined },
  'função': { titulo: 'Reunião', abrir: () => {} },
}

for (const [nome, valor] of Object.entries(valores)) {
  const texto = JSON.stringify(valor)
  const volta = JSON.parse(texto)
  console.log(nome)
  console.log('  guardado:', texto)
  console.log('  de volta:', volta, `(${typeof volta})`)
}
