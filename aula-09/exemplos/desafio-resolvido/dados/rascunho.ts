import AsyncStorage from '@react-native-async-storage/async-storage'
import { Rascunho } from './tipos'

const CHAVE = 'avisos:rascunho'
export const VAZIO: Rascunho = { titulo: '', local: '', mensagem: '' }

const texto = (valor: unknown) => (typeof valor === 'string' ? valor : '')

export async function lerRascunho(): Promise<Rascunho> {
  try {
    const guardado = await AsyncStorage.getItem(CHAVE)
    if (guardado === null) return VAZIO
    const valor: unknown = JSON.parse(guardado)
    if (typeof valor !== 'object' || valor === null) return VAZIO
    // Campo a campo: um rascunho antigo pode ter mais, menos ou outros campos.
    const { titulo, local, mensagem } = valor as Record<string, unknown>
    return { titulo: texto(titulo), local: texto(local), mensagem: texto(mensagem) }
  } catch (erro) {
    console.warn('Não consegui ler o rascunho', erro)
    return VAZIO
  }
}

export async function guardarRascunho(rascunho: Rascunho) {
  try {
    await AsyncStorage.setItem(CHAVE, JSON.stringify(rascunho))
  } catch (erro) {
    console.warn('Não consegui guardar o rascunho', erro)
  }
}

export async function apagarRascunho() {
  try {
    await AsyncStorage.removeItem(CHAVE)
  } catch (erro) {
    console.warn('Não consegui apagar o rascunho', erro)
  }
}
