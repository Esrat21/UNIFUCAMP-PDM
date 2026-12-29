import { Directory, File, Paths } from 'expo-file-system'

const pasta = () => new Directory(Paths.document, 'voz')

// A gravação nasce na pasta temporária. Publicar é o momento de guardá-la.
export function guardarVoz(uriTemporaria: string, id: string): string {
  if (!pasta().exists) pasta().create()
  const origem = new File(uriTemporaria)
  const nome = `${id}${origem.extension}`
  origem.copySync(new File(pasta(), nome))
  return nome
}

export function caminhoDaVoz(nome: string) {
  return new File(pasta(), nome).uri
}

export function apagarVoz(nome: string) {
  const arquivo = new File(pasta(), nome)
  if (arquivo.exists) arquivo.delete()
}
