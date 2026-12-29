import type { Rascunho } from './tipos'

// Há algo que a pessoa perderia se a tela fechasse agora?
export function temConteudo(r: Rascunho) {
  return r.titulo.trim() !== ''
}
