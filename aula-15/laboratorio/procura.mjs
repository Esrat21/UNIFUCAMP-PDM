// Diz em quais arquivos de uma pasta um texto aparece, inclusive dentro do pacote do app.
//   node procura.mjs "texto" PASTA
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const [texto, pasta = '.'] = process.argv.slice(2)
if (!texto) {
  console.log('Use: node procura.mjs "texto" PASTA')
} else {
  const arquivos = readdirSync(pasta, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile() && !e.parentPath.includes('node_modules'))
    .map((e) => join(e.parentPath, e.name))
  const achados = arquivos.filter((arquivo) => readFileSync(arquivo).includes(texto))
  for (const arquivo of achados) console.log(arquivo)
  console.log(`"${texto}": ${achados.length} de ${arquivos.length} arquivos`)
}
