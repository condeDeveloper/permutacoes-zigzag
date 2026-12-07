// A forca bruta em 11 e 12 elementos (479 milhoes de permutacoes, ~40 s) e a construcao em 13.
// Roda uma vez, no job das tabelas do CI.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { zigzag, entringer } from '../src/zigzag.js'
import { forcaBruta, construcao, convolucao } from '../src/juiz.js'

test('forca bruta em 11 e 12 elementos', { timeout: 900000 }, () => {
  const A = zigzag(12); const T = entringer(12)
  for (const n of [11, 12]) {
    const f = forcaBruta(n)
    assert.equal(BigInt(f.total), A[n])
    for (let k = 0; k < n; k++) assert.equal(BigInt(f.desce[k + 1]), T[n - 1][k])
  }
})

test('construcao em 12 e 13 elementos', { timeout: 900000 }, () => {
  assert.equal(construcao(12), 2702765)
  assert.equal(construcao(13), 22368256)
})

test('convolucao e Seidel iguais ate 1000', { timeout: 900000 }, () => {
  assert.deepEqual(convolucao(1000), zigzag(1000))
})
