// Console de SQL da aula, sem nenhum pacote: node sql.mjs
// Digite uma instrução SQL e termine com ponto e vírgula. O banco fica no arquivo mural.db.
import { DatabaseSync } from 'node:sqlite'
import { existsSync, readFileSync, rmSync } from 'node:fs'
import { createInterface } from 'node:readline'

const pasta = new URL('.', import.meta.url)
const ARQUIVO = new URL('mural.db', pasta)
let db

function abrir(doZero) {
  db?.close()
  if (doZero) rmSync(ARQUIVO, { force: true })
  const novo = !existsSync(ARQUIVO)
  db = new DatabaseSync(ARQUIVO)
  if (novo) db.exec(readFileSync(new URL('mural.sql', pasta), 'utf8'))
}

function mostrar(linhas) {
  if (linhas.length > 0) console.table(Object.fromEntries(linhas.map((l, i) => [i + 1, { ...l }])))
  console.log(linhas.length === 1 ? '1 linha' : `${linhas.length} linhas`)
}

function executar(sql) {
  try {
    const instrucao = db.prepare(sql)
    // Só quem devolve colunas tem uma tabela para mostrar.
    if (instrucao.columns().length > 0) mostrar(instrucao.all())
    else console.log(`feito, ${instrucao.run().changes} linha(s) alterada(s)`)
  } catch (erro) {
    console.log('erro:', erro.message)
  }
}

abrir(false)
console.log('Tabela: avisos. Comandos: .zerar volta ao mural do começo, .sair fecha.')
const teclado = createInterface({ input: process.stdin, output: process.stdout, prompt: 'sql> ' })
teclado.prompt()

let parte = ''
for await (const linha of teclado) {
  const comando = linha.trim()
  if (comando === '.sair') break
  if (comando === '.zerar') {
    abrir(true)
    parte = ''
    console.log('mural do começo')
  } else {
    parte += linha + '\n'
    if (comando.endsWith(';')) {
      executar(parte)
      parte = ''
    }
  }
  teclado.setPrompt(parte.trim() === '' ? 'sql> ' : '...> ')
  teclado.prompt()
}
teclado.close()
