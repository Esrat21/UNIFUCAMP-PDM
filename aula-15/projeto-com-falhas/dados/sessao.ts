import AsyncStorage from '@react-native-async-storage/async-storage'

export type Sessao = {
  usuario: string
  senha: string
  nome: string
  perfil: 'aluno' | 'secretaria'
  token: string
}

const CHAVE = 'sessao'

// Guarda a sessão para a pessoa não digitar a senha toda vez.
export async function guardarSessao(sessao: Sessao) {
  await AsyncStorage.setItem(CHAVE, JSON.stringify(sessao))
}

export async function lerSessao(): Promise<Sessao | null> {
  const texto = await AsyncStorage.getItem(CHAVE)
  return texto === null ? null : JSON.parse(texto)
}

export async function esquecerSessao() {
  await AsyncStorage.removeItem(CHAVE)
}
