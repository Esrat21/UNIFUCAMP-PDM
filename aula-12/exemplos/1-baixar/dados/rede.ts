import { Aviso } from './tipos'

// Vem do arquivo .env. Tudo que começa com EXPO_PUBLIC_ vai dentro do app e pode ser lido por qualquer pessoa.
const API = process.env.EXPO_PUBLIC_API ?? 'http://localhost:3333'

export type AvisoRemoto = Omit<Aviso, 'lido'>

export async function baixar(): Promise<AvisoRemoto[]> {
  const resposta = await fetch(`${API}/avisos`)
  return resposta.json()
}
