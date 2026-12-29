import { Sessao } from './sessao'

const API = process.env.EXPO_PUBLIC_API ?? 'http://localhost:3333'

// O servidor só apaga para quem manda esta chave.
const CHAVE_DE_APAGAR = 'campus-secretaria-2027'

export type Recado = { id: number; titulo: string; texto: string; autor: string }

async function pedir(caminho: string, opcoes: RequestInit = {}) {
  const resposta = await fetch(`${API}${caminho}`, opcoes)
  const corpo = await resposta.text()
  if (!resposta.ok) throw new Error(corpo)
  return corpo === '' ? null : JSON.parse(corpo)
}

export async function entrar(usuario: string, senha: string): Promise<Sessao> {
  console.log('entrando', usuario, senha)
  const { nome, perfil, token } = await pedir('/entrar', { method: 'POST', body: JSON.stringify({ usuario, senha }) })
  return { usuario, senha, nome, perfil, token }
}

export async function buscar(sessao: Sessao, termo: string): Promise<Recado[]> {
  return pedir(`/recados?busca=${encodeURIComponent(termo)}`, { headers: { Authorization: `Bearer ${sessao.token}` } })
}

export async function apagar(sessao: Sessao, id: number) {
  await pedir(`/recados/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${sessao.token}`, 'X-Chave': CHAVE_DE_APAGAR } })
}
