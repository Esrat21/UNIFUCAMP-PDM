import { File } from 'expo-file-system'
import { Aviso } from './tipos'

// Vem do arquivo .env. Tudo que começa com EXPO_PUBLIC_ vai dentro do app e pode ser lido por qualquer pessoa.
const API = process.env.EXPO_PUBLIC_API ?? 'http://localhost:3333'
const LIMITE = 8000 // milissegundos de espera antes de desistir

export type AvisoRemoto = Omit<Aviso, 'lido' | 'situacao' | 'foto'> & { temFoto?: boolean }

export class ErroDeRede extends Error {
  // codigo só existe quando o servidor respondeu. Sem código: não houve resposta.
  constructor(mensagem: string, readonly codigo?: number) {
    super(mensagem)
  }
}

async function pedir(caminho: string, opcoes: RequestInit = {}) {
  const relogio = new AbortController()
  const alarme = setTimeout(() => relogio.abort(), LIMITE)
  let resposta: Response
  try {
    resposta = await fetch(`${API}${caminho}`, { ...opcoes, signal: relogio.signal })
  } catch {
    throw new ErroDeRede(relogio.signal.aborted ? 'O servidor demorou demais.' : 'Não consegui falar com o servidor.')
  } finally {
    clearTimeout(alarme)
  }
  // fetch não considera 404 ou 500 um erro. Quem confere é você.
  if (!resposta.ok) throw new ErroDeRede(`O servidor respondeu ${resposta.status}.`, resposta.status)
  return resposta
}

export async function baixar(): Promise<AvisoRemoto[]> {
  const lista: unknown = await (await pedir('/avisos')).json()
  if (!Array.isArray(lista)) throw new ErroDeRede('O servidor mandou um formato inesperado.')
  return lista
}

// PUT com o id escolhido pelo app: mandar duas vezes dá o mesmo resultado que mandar uma.
export async function enviar(aviso: Aviso) {
  const { id, titulo, local, mensagem, categoria, criadoEm } = aviso
  await pedir(`/avisos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo, local, mensagem, categoria, criadoEm }),
  })
}

// O corpo é o arquivo, byte por byte, sem JSON. O tipo avisa o servidor do que está chegando.
export async function enviarFoto(id: string, uri: string) {
  await pedir(`/fotos/${id}`, { method: 'PUT', headers: { 'Content-Type': 'image/jpeg' }, body: new File(uri) })
}

export const enderecoDaFoto = (id: string) => `${API}/fotos/${id}`

export async function removerDoServidor(id: string) {
  await pedir(`/avisos/${id}`, { method: 'DELETE' })
}
