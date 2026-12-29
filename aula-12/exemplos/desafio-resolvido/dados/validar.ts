import { Erros, Rascunho } from './tipos'

// Os mesmos limites do servidor. Sem eles, o aviso sairia do aparelho só para ser recusado.
const MAXIMO = { titulo: 80, local: 80, mensagem: 500 }

// Devolve um objeto só com os campos que têm problema. Objeto vazio: pode publicar.
export function validar(rascunho: Rascunho): Erros {
  const erros: Erros = {}
  if (rascunho.titulo.trim().length < 3) erros.titulo = 'Escreva um título com pelo menos 3 letras.'
  if (rascunho.local.trim() === '') erros.local = 'Diga onde ou quando.'
  if (rascunho.mensagem.trim() === '') erros.mensagem = 'Escreva a mensagem do aviso.'
  if (rascunho.titulo.length > MAXIMO.titulo) erros.titulo = `Use até ${MAXIMO.titulo} letras no título.`
  if (rascunho.local.length > MAXIMO.local) erros.local = `Use até ${MAXIMO.local} letras aqui.`
  if (rascunho.mensagem.length > MAXIMO.mensagem) erros.mensagem = `Use até ${MAXIMO.mensagem} letras na mensagem.`
  return erros
}
