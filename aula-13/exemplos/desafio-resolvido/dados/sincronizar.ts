import type { SQLiteDatabase } from 'expo-sqlite'
import * as banco from './banco'
import { baixarFoto, caminhoDaFoto } from './fotos'
import { AvisoRemoto, baixar, enderecoDaFoto, enviar, enviarFoto, ErroDeRede, removerDoServidor } from './rede'

// Primeiro esvazia a fila, depois busca a lista do servidor.
// Se cair no meio, o que não foi continua na fila para a próxima vez.
export async function sincronizar(db: SQLiteDatabase) {
  for (const aviso of await banco.listarFila(db)) {
    try {
      if (aviso.situacao === 'criar') {
        await enviar(aviso)
        if (aviso.foto !== null) await enviarFoto(aviso.id, caminhoDaFoto(aviso.foto))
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
  const remotos = await baixar()
  await banco.receber(db, remotos)
  await trazerFotos(db, remotos)
}

async function trazerFotos(db: SQLiteDatabase, remotos: AvisoRemoto[]) {
  for (const { id, temFoto } of remotos) {
    const aviso = temFoto ? await banco.buscarPorId(db, id) : null
    if (aviso === null || aviso.foto !== null) continue
    try {
      const nome = await baixarFoto(enderecoDaFoto(id), id)
      if (nome !== null) await banco.gravarFoto(db, id, nome)
    } catch {
      // O texto já chegou. A foto fica para a próxima atualização.
    }
  }
}
