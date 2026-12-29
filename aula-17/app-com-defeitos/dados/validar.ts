// import type some antes de executar. É o que deixa o Node abrir este arquivo sozinho, nos testes.
import type { Erros, Rascunho } from './tipos'

// Devolve um objeto só com os campos que têm problema. Objeto vazio: pode publicar.
export function validar(rascunho: Rascunho): Erros {
  const erros: Erros = {}
  if (rascunho.titulo.length < 3) erros.titulo = 'Escreva um título com pelo menos 3 letras.'
  if (rascunho.local === '') erros.local = 'Diga onde ou quando.'
  if (rascunho.mensagem === '') erros.mensagem = 'Escreva a mensagem do aviso.'
  return erros
}
