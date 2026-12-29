import type { SQLiteDatabase } from 'expo-sqlite'
import { AVISOS_INICIAIS } from './iniciais'
import { lerLidos } from './guardado'
import { apagarFoto, guardarFoto } from './fotos'
import type { AvisoRemoto } from './rede'
import { Aviso, Filtro, Rascunho, Resumo, Situacao } from './tipos'
import { apagarVoz, guardarVoz } from './voz'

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

  if (versao < 3) {
    // Os avisos que já existiam só neste aparelho entram na fila; os de exemplo o servidor já tem.
    await db.withTransactionAsync(async () => {
      await db.execAsync("ALTER TABLE avisos ADD COLUMN situacao TEXT NOT NULL DEFAULT 'enviado'")
      await db.execAsync("UPDATE avisos SET situacao = 'criar' WHERE id NOT IN ('1', '2', '3')")
      await db.execAsync('PRAGMA user_version = 3')
    })
  }

  if (versao < 4) {
    await db.withTransactionAsync(async () => {
      await db.execAsync('ALTER TABLE avisos ADD COLUMN foto TEXT')
      await db.execAsync('PRAGMA user_version = 4')
    })
  }

  if (versao < 5) {
    await db.withTransactionAsync(async () => {
      await db.execAsync('ALTER TABLE avisos ADD COLUMN voz TEXT')
      await db.execAsync('PRAGMA user_version = 5')
    })
  }

  if (versao < 6) {
    await db.withTransactionAsync(async () => {
      await db.execAsync('ALTER TABLE avisos ADD COLUMN meu INTEGER NOT NULL DEFAULT 0')
      // Só aviso escrito aqui tem id com traço e pode estar na fila, ter foto ou voz.
      await db.execAsync("UPDATE avisos SET meu = 1 WHERE situacao IN ('criar', 'recusado') OR foto IS NOT NULL OR voz IS NOT NULL")
      await db.execAsync('PRAGMA user_version = 6')
    })
  }
}

// SQLite não tem verdadeiro e falso: lido e meu voltam como 0 ou 1.
type Linha = Omit<Aviso, 'lido' | 'meu' | 'criadoEm'> & { lido: number; meu: number; criado_em: number }

function paraAviso({ lido, meu, criado_em, ...resto }: Linha): Aviso {
  return { ...resto, lido: lido === 1, meu: meu === 1, criadoEm: criado_em }
}

export async function listar(db: SQLiteDatabase, { busca, soNovos }: Filtro): Promise<Aviso[]> {
  const trecho = `%${busca.trim()}%`
  const linhas = await db.getAllAsync<Linha>(
    `SELECT * FROM avisos
     WHERE (titulo LIKE ? OR local LIKE ? OR mensagem LIKE ?)
       AND (? = 0 OR lido = 0)
       AND situacao <> 'apagar'
     ORDER BY criado_em DESC`,
    [trecho, trecho, trecho, soNovos ? 1 : 0],
  )
  return linhas.map(paraAviso)
}

export async function buscarPorId(db: SQLiteDatabase, id: string): Promise<Aviso | null> {
  const linha = await db.getFirstAsync<Linha>('SELECT * FROM avisos WHERE id = ?', [id])
  return linha === null ? null : paraAviso(linha)
}

export async function contarNovos(db: SQLiteDatabase): Promise<number> {
  const linha = await db.getFirstAsync<{ total: number }>("SELECT COUNT(*) AS total FROM avisos WHERE lido = 0 AND situacao <> 'apagar'")
  return linha?.total ?? 0
}

// Dois celulares podem publicar no mesmo milissegundo. O pedaço sorteado separa um do outro.
function novoId(agora: number) {
  return `${agora}-${Math.random().toString(36).slice(2, 8)}`
}

export async function inserir(db: SQLiteDatabase, r: Rascunho) {
  const agora = Date.now()
  const id = novoId(agora)
  const foto = r.foto === null ? null : guardarFoto(r.foto, id)
  const voz = r.voz === null ? null : guardarVoz(r.voz, id)
  await db.runAsync(
    "INSERT INTO avisos (id, titulo, local, mensagem, categoria, criado_em, foto, voz, situacao, meu) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'criar', 1)",
    [id, r.titulo.trim(), r.local.trim(), r.mensagem.trim(), r.categoria, agora, foto, voz],
  )
}

export async function mudarLido(db: SQLiteDatabase, id: string, lido: boolean) {
  await db.runAsync('UPDATE avisos SET lido = ? WHERE id = ?', [lido ? 1 : 0, id])
}

// Some da tela na hora. A linha só sai do banco depois que o servidor souber.
export async function marcarParaApagar(db: SQLiteDatabase, id: string) {
  await db.runAsync("UPDATE avisos SET situacao = 'apagar' WHERE id = ?", [id])
}

// Os arquivos saem junto com a linha. Sem isto, a foto e a gravação ficariam ocupando espaço para sempre.
export async function tirar(db: SQLiteDatabase, id: string) {
  const aviso = await buscarPorId(db, id)
  if (aviso?.foto) apagarFoto(aviso.foto)
  if (aviso?.voz) apagarVoz(aviso.voz)
  await db.runAsync('DELETE FROM avisos WHERE id = ?', [id])
}

export async function listarFila(db: SQLiteDatabase): Promise<Aviso[]> {
  const linhas = await db.getAllAsync<Linha>(
    "SELECT * FROM avisos WHERE situacao IN ('criar', 'apagar') ORDER BY criado_em",
  )
  return linhas.map(paraAviso)
}

// Só muda quem ainda espera o envio: se a pessoa apagou enquanto o pedido estava no ar, vale o apagar.
export async function mudarSituacao(db: SQLiteDatabase, id: string, situacao: Situacao) {
  await db.runAsync("UPDATE avisos SET situacao = ? WHERE id = ? AND situacao = 'criar'", [situacao, id])
}

// Deixa o aparelho igual ao servidor, sem mexer no lido nem no que está na fila.
export async function receber(db: SQLiteDatabase, remotos: AvisoRemoto[]) {
  await db.withTransactionAsync(async () => {
    for (const a of remotos) {
      await db.runAsync(
        `INSERT INTO avisos (id, titulo, local, mensagem, categoria, criado_em) VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT (id) DO UPDATE SET titulo = excluded.titulo, local = excluded.local,
           mensagem = excluded.mensagem, categoria = excluded.categoria, criado_em = excluded.criado_em
         WHERE situacao = 'enviado'`,
        [a.id, a.titulo, a.local, a.mensagem, a.categoria, a.criadoEm],
      )
    }
    const ids = new Set(remotos.map((a) => a.id))
    const guardados = await db.getAllAsync<{ id: string }>("SELECT id FROM avisos WHERE situacao = 'enviado'")
    for (const { id } of guardados) if (!ids.has(id)) await tirar(db, id)
  })
}

export async function resumir(db: SQLiteDatabase): Promise<Resumo> {
  const linha = await db.getFirstAsync<Resumo>(
    `SELECT COALESCE(SUM(meu), 0) AS escritos, COALESCE(SUM(lido), 0) AS lidos,
            COUNT(foto) AS fotos, COUNT(voz) AS vozes,
            COALESCE(SUM(situacao IN ('criar', 'apagar')), 0) AS naFila
     FROM avisos`,
  )
  return linha ?? { escritos: 0, lidos: 0, fotos: 0, vozes: 0, naFila: 0 }
}

// Apaga o que é da pessoa. O que já foi para o servidor entra na fila de remoção.
export async function apagarMeusDados(db: SQLiteDatabase) {
  const meus = await db.getAllAsync<Linha>('SELECT * FROM avisos WHERE meu = 1')
  for (const aviso of meus) {
    if (aviso.foto) apagarFoto(aviso.foto)
    if (aviso.voz) apagarVoz(aviso.voz)
  }
  await db.withTransactionAsync(async () => {
    // O conteúdo sai já. Fica só o id, que o servidor precisa receber para apagar o dele.
    await db.execAsync(`
      UPDATE avisos SET situacao = 'apagar', titulo = '', local = '', mensagem = '', foto = NULL, voz = NULL WHERE meu = 1;
      UPDATE avisos SET lido = 0`)
  })
}

// Uma cópia para a pessoa levar. Só o que ela escreveu: aviso dos outros não é dado dela.
export async function copiarMeusDados(db: SQLiteDatabase): Promise<string> {
  const linhas = await db.getAllAsync<Linha>("SELECT * FROM avisos WHERE meu = 1 AND situacao <> 'apagar' ORDER BY criado_em")
  if (linhas.length === 0) return 'Avisos do Campus: você não tem avisos guardados.'
  const avisos = linhas.map((a) => [
    a.titulo,
    `Local e horário: ${a.local}`,
    `Mensagem: ${a.mensagem}`,
    `Categoria: ${a.categoria}`,
    `Publicado em ${new Date(a.criado_em).toLocaleString('pt-BR')}`,
    `Foto: ${a.foto ? 'sim' : 'não'}. Recado de voz: ${a.voz ? 'sim' : 'não'}.`,
  ].join('\n'))
  return ['Avisos do Campus: o que você escreveu', ...avisos].join('\n\n')
}
