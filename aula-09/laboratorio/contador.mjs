// Um contador na memória e outro no disco. Execute três vezes: node contador.mjs
import fs from 'node:fs'

const ARQUIVO = 'contador.txt'

let naMemoria = 0
naMemoria = naMemoria + 1

const texto = fs.existsSync(ARQUIVO) ? fs.readFileSync(ARQUIVO, 'utf8') : '0'
const noDisco = Number(texto) + 1
fs.writeFileSync(ARQUIVO, String(noDisco))

console.log('na memória:', naMemoria)
console.log('no disco:  ', noDisco)
