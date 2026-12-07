import { test } from 'node:test'
import assert from 'node:assert/strict'
import { zigzag, entringer } from '../src/zigzag.js'
import { forcaBruta, construcao, convolucao, a000111 } from '../src/juiz.js'

test('forca bruta ate n = 10: o total e o triangulo, valor inicial por valor inicial', () => {
  const A = zigzag(10); const T = entringer(10)
  for (let n = 1; n <= 10; n++) {
    const f = forcaBruta(n)
    assert.equal(BigInt(f.total), A[n], 'total ' + n)
    // E(n - 1, k) = permutacoes de n que descem e comecam pelo valor k + 1
    for (let k = 0; k < n; k++) assert.equal(BigInt(f.desce[k + 1]), T[n - 1][k], `n = ${n}, comeca por ${k + 1}`)
  }
})

test('construcao casa por casa ate n = 11', () => {
  const A = zigzag(11)
  for (let n = 0; n <= 11; n++) assert.equal(BigInt(construcao(n)), A[n], String(n))
})

test('a convolucao de tan + sec da a mesma sequencia ate 500', () => {
  assert.deepEqual(convolucao(500), zigzag(500))
})

test('a sequencia e a A000111 inteira: 486 termos', () => {
  const o = a000111()
  assert.equal(o.length, 486)
  assert.deepEqual(zigzag(485), o)
})
