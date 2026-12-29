import { File } from 'expo-file-system'
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator'
import * as ImagePicker from 'expo-image-picker'

export type Escolhida =
  | { tipo: 'pronta'; uri: string }
  | { tipo: 'desistiu' }
  | { tipo: 'negada'; podePerguntarDeNovo: boolean }

export async function tirarFoto(): Promise<Escolhida> {
  const permissao = await ImagePicker.requestCameraPermissionsAsync()
  if (!permissao.granted) return { tipo: 'negada', podePerguntarDeNovo: permissao.canAskAgain }
  const resposta = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 1 })
  return resposta.canceled ? { tipo: 'desistiu' } : { tipo: 'pronta', uri: await reduzir(resposta.assets[0]) }
}

// O seletor do sistema entrega só a foto escolhida. Por isso não pede permissão para a galeria inteira.
export async function escolherFoto(): Promise<Escolhida> {
  const resposta = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 1 })
  return resposta.canceled ? { tipo: 'desistiu' } : { tipo: 'pronta', uri: await reduzir(resposta.assets[0]) }
}

const MAIOR_LADO = 1200 // pixels; a tela do celular não mostra mais que isso

const megas = (bytes: number) => `${(bytes / 1_000_000).toFixed(2)} MB`

async function reduzir({ uri, width, height, fileSize }: ImagePicker.ImagePickerAsset) {
  const trabalho = ImageManipulator.manipulate(uri)
  if (Math.max(width, height) > MAIOR_LADO) {
    trabalho.resize(width >= height ? { width: MAIOR_LADO } : { height: MAIOR_LADO })
  }
  const imagem = await trabalho.renderAsync()
  const pronta = await imagem.saveAsync({ format: SaveFormat.JPEG, compress: 0.7 })
  console.log('antes: ', width, 'x', height, megas(fileSize ?? 0))
  console.log('depois:', pronta.width, 'x', pronta.height, megas(new File(pronta.uri).size))
  return pronta.uri // está na pasta temporária: o sistema pode apagar
}
