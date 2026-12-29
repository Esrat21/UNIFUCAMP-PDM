import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validar } from '../dados/validar.ts'

const bom = { titulo: 'Prova adiada', local: 'Quinta, 19h', mensagem: 'Fica para a semana que vem.' }

test('aviso completo não tem erro', () => {
  assert.deepEqual(validar(bom), {})
})

test('aviso vazio tem erro nos três campos', () => {
  const erros = validar({ titulo: '', local: '', mensagem: '' })
  assert.deepEqual(Object.keys(erros), ['titulo', 'local', 'mensagem'])
})
