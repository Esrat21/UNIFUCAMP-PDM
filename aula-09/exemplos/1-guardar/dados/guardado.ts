import AsyncStorage from '@react-native-async-storage/async-storage'

const CHAVE = 'avisos:lidos'

// Devolve os ids dos avisos lidos.
export async function lerLidos(): Promise<string[]> {
  const texto = await AsyncStorage.getItem(CHAVE)
  if (texto === null) return [] // primeira vez que o app abre
  return JSON.parse(texto)
}

export async function guardarLidos(ids: string[]) {
  await AsyncStorage.setItem(CHAVE, JSON.stringify(ids))
}
