// Dois aparelhos, o mesmo app novo. Execute: node versoes.mjs
// Para ver um degrau falhar no meio: node versoes.mjs --falha
import { DatabaseSync } from 'node:sqlite'

const falha = process.argv.includes('--falha')

const versaoDe = (db) => db.prepare('PRAGMA user_version').get().user_version
const colunasDe = (db) => db.prepare('PRAGMA table_info(avisos)').all().map((c) => c.name).join(', ') || 'sem tabela'

function transacao(db, trabalho) {
  db.exec('BEGIN')
  try {
    trabalho()
    db.exec('COMMIT')
  } catch (erro) {
    db.exec('ROLLBACK')
    throw erro
  }
}

function preparar(db) {
  const versao = versaoDe(db)
  if (versao < 1) {
    transacao(db, () => {
      db.exec('CREATE TABLE avisos (id TEXT PRIMARY KEY NOT NULL, titulo TEXT NOT NULL)')
      db.exec('PRAGMA user_version = 1')
      console.log('  subiu para a versão 1')
    })
  }
  if (versao < 2) {
    transacao(db, () => {
      db.exec("ALTER TABLE avisos ADD COLUMN categoria TEXT NOT NULL DEFAULT 'geral'")
      if (falha) throw new Error('falha provocada no meio do degrau 2')
      db.exec('PRAGMA user_version = 2')
      console.log('  subiu para a versão 2')
    })
  }
}

function abrirApp(nome, db) {
  console.log(`\n${nome}: versão ${versaoDe(db)}, ${colunasDe(db)}`)
  try {
    preparar(db)
  } catch (erro) {
    console.log('  erro:', erro.message)
  }
  console.log(`  agora: versão ${versaoDe(db)}, ${colunasDe(db)}`)
}

const deAna = new DatabaseSync(':memory:') // instalou o app hoje
const deBia = new DatabaseSync(':memory:') // já usava a versão 1, com um aviso
deBia.exec("CREATE TABLE avisos (id TEXT PRIMARY KEY NOT NULL, titulo TEXT NOT NULL); INSERT INTO avisos VALUES ('7', 'Monitoria de PDM'); PRAGMA user_version = 1")

abrirApp('Aparelho da Ana', deAna)
abrirApp('Aparelho da Bia', deBia)
console.log('  avisos da Bia:', deBia.prepare('SELECT * FROM avisos').all().map((a) => ({ ...a })))
abrirApp('Aparelho da Bia, no dia seguinte', deBia)
