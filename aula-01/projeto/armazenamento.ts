import AsyncStorage from '@react-native-async-storage/async-storage'

// O que passa por aqui fica gravado no aparelho e continua lá depois que o app fecha.
// O armazenamento só aceita texto, por isso a informação é convertida na ida e na volta.

export async function guardar(chave: string, valor: unknown) {
  await AsyncStorage.setItem(chave, JSON.stringify(valor))
}

// Devolve null quando não há nada guardado com esse nome.
export async function ler<Tipo>(chave: string): Promise<Tipo | null> {
  const texto = await AsyncStorage.getItem(chave)
  return texto === null ? null : (JSON.parse(texto) as Tipo)
}

// O dia e a hora do aparelho, como "29/09, 18h40".
export function agora() {
  const data = new Date()
  const dois = (numero: number) => String(numero).padStart(2, '0')
  return `${dois(data.getDate())}/${dois(data.getMonth() + 1)}, ${data.getHours()}h${dois(data.getMinutes())}`
}
