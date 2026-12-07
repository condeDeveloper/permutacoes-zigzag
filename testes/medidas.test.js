import { test } from 'node:test'
import assert from 'node:assert/strict'
import { assintotica, tangentes2, secantes, formaDasLinhas } from '../src/medidas.js'

test('o erro da formula vezes 3^(n+1) vai a +-1 ate n = 20', () => {
  const a = assintotica(20)
  assert.deepEqual(a.slice(0, 4).map(l => l.vezes3.toFixed(6)), ['2.103305', '-0.838454', '1.188921', '-0.933648'])
  assert.equal(a[19].vezes3.toFixed(6), '-0.999991')
  assert.equal(a[19].erro.toExponential(4), '-9.5598e-11')
  for (const l of a) assert.equal(Math.sign(l.vezes3), l.n % 2 ? 1 : -1)
})

test('o double nao aguenta a conta depois de n = 20 (e o ruido muda com a versao do Node)', () => {
  const a = assintotica(30)
  // em n = 20 a conta ainda fica a 1e-5 de -1; em n = 30 o arredondamento ja passou da metade do valor.
  // O numero exato em n = 30 nao e preso: o Node 20 e o 22 dao -2,1258, o 24 da -2,1944.
  assert.ok(Math.abs(Math.abs(a[19].vezes3) - 1) < 1e-5)
  assert.ok(Math.abs(Math.abs(a[29].vezes3) - 1) > 0.5)
})

test('a fracao de alternantes em 10 elementos e 1,39%', () => {
  assert.equal(assintotica(10)[9].fracao.toExponential(6), '1.392223e-2')
})

test('v2 dos tangentes: 2m - 2 - v2(m) em todo m ate 250', () => {
  const t = tangentes2(250)
  assert.equal(t.length, 250)
  assert.ok(t.every(x => x.v2 === x.previsto))
  assert.deepEqual(t.slice(0, 6).map(x => x.v2), [0, 1, 4, 4, 8, 9])
})

test('os secantes ate S(250): todos impares, e terminam em 1 e 5 alternados', () => {
  const s = secantes(250)
  assert.ok(s.every(x => x.impar))
  assert.ok(s.slice(1).every(x => x.ultimo === (x.m % 2 ? 1 : 5)))
})

test('as linhas de Entringer crescem ate a penultima, que empata com a ultima (ate 300)', () => {
  assert.deepEqual(formaDasLinhas(300), [])
})
