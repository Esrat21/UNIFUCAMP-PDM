import { test } from 'node:test'
import assert from 'node:assert/strict'
import { relogio } from '../dados/relogio.ts'
import { legendaEm } from '../dados/legendas.ts'

test('o relógio tem sempre dois dígitos nos segundos', () => {
  assert.equal(relogio(0), '0:00')
  assert.equal(relogio(5.9), '0:05')
  assert.equal(relogio(60), '1:00')
  assert.equal(relogio(67), '1:07')
})

test('no segundo exato da troca vale a legenda nova', () => {
  assert.equal(legendaEm(3.99), 'Os avisos novos aparecem no alto da lista.')
  assert.equal(legendaEm(4), 'Toque em Novo aviso, preencha e escolha a categoria.')
  assert.equal(legendaEm(12), '')
})
