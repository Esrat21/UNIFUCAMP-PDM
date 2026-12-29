import { Erros, Rascunho } from './tipos'

// Devolve um objeto só com os campos que têm problema. Objeto vazio: pode publicar.
export function validar(rascunho: Rascunho): Erros {
  const erros: Erros = {}
  if (rascunho.titulo.trim().length < 3) erros.titulo = 'Escreva um título com pelo menos 3 letras.'
  if (rascunho.local.trim() === '') erros.local = 'Diga onde ou quando.'
  if (rascunho.mensagem.trim() === '') erros.mensagem = 'Escreva a mensagem do aviso.'
  return erros
}
