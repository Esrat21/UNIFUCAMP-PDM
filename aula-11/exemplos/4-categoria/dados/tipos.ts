export const CATEGORIAS = ['geral', 'aula', 'evento', 'carona'] as const
export type Categoria = (typeof CATEGORIAS)[number]

export type Aviso = {
  id: string
  titulo: string
  local: string
  mensagem: string
  categoria: Categoria
  lido: boolean
  criadoEm: number // milissegundos, para ordenar do mais novo para o mais antigo
}

// O que a pessoa digita no formulário, antes de virar um aviso.
export type Rascunho = { titulo: string; local: string; mensagem: string; categoria: Categoria }
export type Erros = Partial<Record<keyof Rascunho, string>>
