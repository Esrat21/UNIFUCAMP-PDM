import AsyncStorage from '@react-native-async-storage/async-storage'

const CHAVE = 'avisos:lidos'

// Devolve os ids dos avisos lidos. Qualquer problema vira lista vazia: o app continua abrindo.
export async function lerLidos(): Promise<string[]> {
  try {
    const texto = await AsyncStorage.getItem(CHAVE)
    if (texto === null) return [] // primeira vez que o app abre
    const valor: unknown = JSON.parse(texto)
    // O que veio do disco pode ter sido escrito por uma versão antiga do app.
    if (!Array.isArray(valor)) return []
    return valor.filter((id): id is string => typeof id === 'string')
  } catch (erro) {
    console.warn('Não consegui ler os avisos lidos', erro)
    return []
  }
}

// Devolve false quando não conseguiu gravar, para a tela poder avisar.
export async function guardarLidos(ids: string[]): Promise<boolean> {
  try {
    await AsyncStorage.setItem(CHAVE, JSON.stringify(ids))
    return true
  } catch (erro) {
    console.warn('Não consegui guardar os avisos lidos', erro)
    return false
  }
}

export async function esquecerLidos() {
  await AsyncStorage.removeItem(CHAVE)
}
