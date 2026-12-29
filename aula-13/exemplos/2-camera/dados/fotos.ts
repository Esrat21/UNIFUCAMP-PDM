import * as ImagePicker from 'expo-image-picker'

export type Escolhida =
  | { tipo: 'pronta'; uri: string }
  | { tipo: 'desistiu' }
  | { tipo: 'negada'; podePerguntarDeNovo: boolean }

export async function tirarFoto(): Promise<Escolhida> {
  const permissao = await ImagePicker.requestCameraPermissionsAsync()
  if (!permissao.granted) return { tipo: 'negada', podePerguntarDeNovo: permissao.canAskAgain }
  const resposta = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 1 })
  return resposta.canceled ? { tipo: 'desistiu' } : { tipo: 'pronta', uri: resposta.assets[0].uri }
}

// O seletor do sistema entrega só a foto escolhida. Por isso não pede permissão para a galeria inteira.
export async function escolherFoto(): Promise<Escolhida> {
  const resposta = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 1 })
  return resposta.canceled ? { tipo: 'desistiu' } : { tipo: 'pronta', uri: resposta.assets[0].uri }
}
