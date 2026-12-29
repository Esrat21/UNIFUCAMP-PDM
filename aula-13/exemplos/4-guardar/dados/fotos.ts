import { Directory, File, Paths } from 'expo-file-system'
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

async function reduzir({ uri, width, height }: ImagePicker.ImagePickerAsset) {
  const trabalho = ImageManipulator.manipulate(uri)
  if (Math.max(width, height) > MAIOR_LADO) {
    trabalho.resize(width >= height ? { width: MAIOR_LADO } : { height: MAIOR_LADO })
  }
  const imagem = await trabalho.renderAsync()
  const pronta = await imagem.saveAsync({ format: SaveFormat.JPEG, compress: 0.7 })
  return pronta.uri // está na pasta temporária: o sistema pode apagar
}

const pasta = () => new Directory(Paths.document, 'fotos')

// Copia para a pasta do app e devolve só o nome. O caminho completo muda quando o app é atualizado no iOS.
export function guardarFoto(uriTemporaria: string, id: string): string {
  if (!pasta().exists) pasta().create()
  const nome = `${id}.jpg`
  new File(uriTemporaria).copySync(new File(pasta(), nome))
  return nome
}

export function caminhoDaFoto(nome: string) {
  return new File(pasta(), nome).uri
}

// Andaime da aula: mostra no terminal o que há na pasta. Sai no passo 5.
export function mostrarFotos() {
  console.log('fotos guardadas:', pasta().exists ? pasta().list().map((arquivo) => arquivo.name) : [])
}
