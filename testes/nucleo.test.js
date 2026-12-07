import { test } from 'node:test'
import assert from 'node:assert/strict'
import { zigzag, entringer } from '../src/zigzag.js'

test('os 13 primeiros numeros zigzag', () => {
  assert.deepEqual(zigzag(12).map(Number), [1, 1, 1, 2, 5, 16, 61, 272, 1385, 7936, 50521, 353792, 2702765])
})

test('o triangulo de Entringer ate a linha 4', () => {
  assert.deepEqual(entringer(4).map(l => l.map(Number)), [[1], [0, 1], [0, 1, 1], [0, 1, 2, 2], [0, 2, 4, 5, 5]])
})

test('cada linha soma a linha anterior lida de tras para a frente', () => {
  const T = entringer(30)
  for (let n = 1; n <= 30; n++) {
    for (let k = 1; k <= n; k++) assert.equal(T[n][k] - T[n][k - 1], T[n - 1][n - k])
  }
})

test('A(n) cresce rapido: A(1000) tem 2.372 algarismos', () => {
  assert.equal(String(zigzag(1000)[1000]).length, 2372)
})
