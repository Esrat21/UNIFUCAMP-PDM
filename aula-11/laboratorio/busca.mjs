// O que acontece quando o texto da pessoa vira parte da consulta.
// Execute: node busca.mjs "carona"
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'

const busca = process.argv[2] ?? 'carona'
const db = new DatabaseSync(':memory:') // um banco novo a cada execução: pode estragar
db.exec(readFileSync(new URL('mural.sql', import.meta.url), 'utf8'))

function mostrar(nome, consultar) {
  console.log('\n' + nome)
  try {
    const linhas = consultar()
    for (const l of linhas) console.log('  ', l.lido ? 'lido' : 'novo', l.titulo)
    console.log(`   ${linhas.length} de 6 avisos`)
  } catch (erro) {
    console.log('   erro:', erro.message)
  }
}

// A tela promete mostrar só os avisos não lidos.
mostrar('Texto colado na consulta', () => {
  const sql = `SELECT * FROM avisos WHERE lido = 0 AND titulo LIKE '%${busca}%'`
  console.log('  ', sql)
  return db.prepare(sql).all()
})

mostrar('Texto entregue no lugar do ?', () => {
  const sql = 'SELECT * FROM avisos WHERE lido = 0 AND titulo LIKE ?'
  console.log('  ', sql)
  return db.prepare(sql).all(`%${busca}%`)
})
