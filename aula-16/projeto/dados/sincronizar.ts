import type { SQLiteDatabase } from 'expo-sqlite'
import * as banco from './banco'
import { baixar, enviar, ErroDeRede, removerDoServidor } from './rede'

// Primeiro esvazia a fila, depois busca a lista do servidor.
// Se cair no meio, o que não foi continua na fila para a próxima vez.
export async function sincronizar(db: SQLiteDatabase) {
  for (const aviso of await banco.listarFila(db)) {
    try {
      if (aviso.situacao === 'criar') {
        await enviar(aviso)
        await banco.mudarSituacao(db, aviso.id, 'enviado')
      } else {
        await removerDoServidor(aviso.id)
        await banco.tirar(db, aviso.id)
      }
    } catch (erro) {
      // 400: o servidor leu e recusou. Tentar de novo não adianta, e travaria a fila.
      if (erro instanceof ErroDeRede && erro.codigo === 400) await banco.mudarSituacao(db, aviso.id, 'recusado')
      else throw erro
    }
  }
  await banco.receber(db, await baixar())
}
