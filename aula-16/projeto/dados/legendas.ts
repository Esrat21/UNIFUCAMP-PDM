// Cada legenda vale de "de" até "ate", em segundos do vídeo.
type Legenda = { de: number; ate: number; texto: string }

export const LEGENDAS: Legenda[] = [
  { de: 0, ate: 4, texto: 'Os avisos novos aparecem no alto da lista.' },
  { de: 4, ate: 8, texto: 'Toque em Novo aviso, preencha e escolha a categoria.' },
  { de: 8, ate: 12, texto: 'Sem conexão, o aviso espera no aparelho e vai depois.' },
]

export function legendaEm(segundo: number) {
  return LEGENDAS.find((l) => segundo >= l.de && segundo < l.ate)?.texto ?? ''
}
