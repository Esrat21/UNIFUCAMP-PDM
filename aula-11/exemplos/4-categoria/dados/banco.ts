import type { SQLiteDatabase } from 'expo-sqlite'
import { AVISOS_INICIAIS } from './iniciais'
import { lerLidos } from './guardado'
import { Aviso, Rascunho } from './tipos'

export const ARQUIVO = 'avisos.db'

// Leva o banco de qualquer versão antiga até a atual, um degrau por vez.
// Cada degrau é uma transação: ou o degrau inteiro vale, ou nada dele fica gravado.
export async function preparar(db: SQLiteDatabase) {
  const linha = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version')
  const versao = linha?.user_version ?? 0

  if (versao < 1) {
    const lidos = await lerLidos() // o que a aula 9 tinha guardado
    const agora = Date.now()
    await db.withTransactionAsync(async () => {
      await db.execAsync(`
        CREATE TABLE avisos (
          id TEXT PRIMARY KEY NOT NULL,
          titulo TEXT NOT NULL,
          local TEXT NOT NULL,
          mensagem TEXT NOT NULL,
          lido INTEGER NOT NULL DEFAULT 0,
          criado_em INTEGER NOT NULL
        )`)
      for (const [i, a] of AVISOS_INICIAIS.entries()) {
        await db.runAsync(
          'INSERT INTO avisos (id, titulo, local, mensagem, lido, criado_em) VALUES (?, ?, ?, ?, ?, ?)',
          [a.id, a.titulo, a.local, a.mensagem, lidos.includes(a.id) ? 1 : 0, agora - i],
        )
      }
      await db.execAsync('PRAGMA user_version = 1')
    })
  }

  if (versao < 2) {
    // Quem já tinha o app ganha a coluna sem perder nenhum aviso.
    await db.withTransactionAsync(async () => {
      await db.execAsync("ALTER TABLE avisos ADD COLUMN categoria TEXT NOT NULL DEFAULT 'geral'")
      await db.execAsync('PRAGMA user_version = 2')
    })
  }
}

// SQLite não tem verdadeiro e falso: lido volta como 0 ou 1.
type Linha = Omit<Aviso, 'lido' | 'criadoEm'> & { lido: number; criado_em: number }

function paraAviso({ lido, criado_em, ...resto }: Linha): Aviso {
  return { ...resto, lido: lido === 1, criadoEm: criado_em }
}

export async function listar(db: SQLiteDatabase): Promise<Aviso[]> {
  const linhas = await db.getAllAsync<Linha>('SELECT * FROM avisos ORDER BY criado_em DESC')
  return linhas.map(paraAviso)
}

export async function inserir(db: SQLiteDatabase, r: Rascunho) {
  const agora = Date.now()
  await db.runAsync(
    'INSERT INTO avisos (id, titulo, local, mensagem, categoria, criado_em) VALUES (?, ?, ?, ?, ?, ?)',
    [String(agora), r.titulo.trim(), r.local.trim(), r.mensagem.trim(), r.categoria, agora],
  )
}

export async function mudarLido(db: SQLiteDatabase, id: string, lido: boolean) {
  await db.runAsync('UPDATE avisos SET lido = ? WHERE id = ?', [lido ? 1 : 0, id])
}

export async function apagar(db: SQLiteDatabase, id: string) {
  await db.runAsync('DELETE FROM avisos WHERE id = ?', [id])
}
