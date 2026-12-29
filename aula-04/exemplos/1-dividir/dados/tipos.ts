export type Aviso = {
  id: string
  titulo: string
  local: string
  mensagem: string
  lido: boolean
}

// O que a pessoa digita no formulário, antes de virar um aviso.
export type Rascunho = { titulo: string; local: string; mensagem: string }
export type Erros = Partial<Record<keyof Rascunho, string>>
