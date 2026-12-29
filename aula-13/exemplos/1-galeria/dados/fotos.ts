import * as ImagePicker from 'expo-image-picker'

export type Escolhida =
  | { tipo: 'pronta'; uri: string }
  | { tipo: 'desistiu' }

// O seletor do sistema entrega só a foto escolhida. Por isso não pede permissão para a galeria inteira.
export async function escolherFoto(): Promise<Escolhida> {
  const resposta = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 1 })
  return resposta.canceled ? { tipo: 'desistiu' } : { tipo: 'pronta', uri: resposta.assets[0].uri }
}
