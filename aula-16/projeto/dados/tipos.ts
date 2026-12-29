export const CATEGORIAS = ['geral', 'aula', 'evento', 'carona'] as const
export type Categoria = (typeof CATEGORIAS)[number]

// O que falta fazer com o aviso no servidor.
export type Situacao = 'enviado' | 'criar' | 'apagar' | 'recusado'

export type Aviso = {
  id: string
  titulo: string
  local: string
  mensagem: string
  categoria: Categoria
  lido: boolean
  situacao: Situacao
  meu: boolean // escrito neste aparelho
  voz: string | null // nome do arquivo do recado gravado
  foto: string | null // nome do arquivo na pasta do app
  criadoEm: number // milissegundos, para ordenar do mais novo para o mais antigo
}

// O que a pessoa digita no formulário, antes de virar um aviso.
export type Rascunho = { titulo: string; local: string; mensagem: string; categoria: Categoria; foto: string | null; voz: string | null }
export type Erros = Partial<Record<keyof Rascunho, string>>

// O que o app guarda sobre quem usa este aparelho.
export type Resumo = { escritos: number; lidos: number; fotos: number; vozes: number; naFila: number }

// O que a tela da lista pede ao banco.
export type Filtro = { busca: string; soNovos: boolean }
