// Os juizes: nenhum usa o triangulo de Seidel.
//
// 1. Forca bruta: gera TODAS as n! permutacoes (algoritmo de Heap) e confere a regra a1 < a2 > a3 ...
//    em cada uma, contando tambem por primeiro elemento. Vai ate n = 10 (3.628.800 permutacoes).
// 2. Construcao: monta so as permutacoes que vao ficando alternantes, casa por casa, e conta as
//    que chegam ao fim. Nao gera as outras, entao vai ate n = 13.
// 3. A convolucao: derivando tan + sec sai 2 A(n+1) = soma de C(n, k) A(k) A(n - k), para n >= 1.
// 4. A A000111 da OEIS, copiada sem mexer.

import { readFileSync } from 'node:fs'

// Conta as permutacoes de 1..n com a1 < a2 > a3 < ..., e quantas comecam por cada valor,
// separando as que comecam descendo (a1 > a2 < a3 ...), que sao as do triangulo de Entringer.
export function forcaBruta (n) {
  const a = Array.from({ length: n }, (_, i) => i + 1)
  const sobe = new Array(n + 1).fill(0)
  const desce = new Array(n + 1).fill(0)
  const ve = () => {
    let s = true; let d = true
    for (let i = 0; i + 1 < n && (s || d); i++) {
      const subiu = a[i] < a[i + 1]
      if (subiu !== (i % 2 === 0)) s = false
      if (subiu === (i % 2 === 0)) d = false
    }
    if (s) sobe[a[0]]++
    if (d) desce[a[0]]++
  }
  // Heap iterativo
  const c = new Array(n).fill(0)
  ve()
  let i = 1
  while (i < n) {
    if (c[i] < i) {
      const j = i % 2 === 0 ? 0 : c[i]
      const t = a[j]; a[j] = a[i]; a[i] = t
      ve()
      c[i]++; i = 1
    } else { c[i] = 0; i++ }
  }
  return { total: sobe.reduce((x, y) => x + y, 0), sobe, desce }
}

export function construcao (n) {
  const usado = new Uint8Array(n + 1)
  let total = 0
  const anda = (pos, ult) => {
    if (pos === n) { total++; return }
    const sobe = pos % 2 === 1 // a casa pos (contando de 0) tem que ser maior que a anterior se pos for impar
    for (let v = 1; v <= n; v++) {
      if (usado[v]) continue
      if (pos > 0 && (sobe ? v < ult : v > ult)) continue
      usado[v] = 1; anda(pos + 1, v); usado[v] = 0
    }
  }
  anda(0, 0)
  return n === 0 ? 1 : total
}

export function convolucao (N) {
  const A = [1n, 1n]
  const C = [[1n]]
  for (let n = 1; n <= N; n++) {
    const lin = [1n]
    for (let k = 1; k < n; k++) lin.push(C[n - 1][k - 1] + C[n - 1][k])
    lin.push(1n)
    C.push(lin)
  }
  for (let n = 1; n < N; n++) {
    let s = 0n
    for (let k = 0; k <= n; k++) s += C[n][k] * A[k] * A[n - k]
    A.push(s / 2n)
  }
  return A.slice(0, N + 1)
}

export function a000111 () {
  return readFileSync(new URL('../oeis/b000111.txt', import.meta.url), 'utf8').split('\n')
    .filter(l => l.trim() && !l.startsWith('#'))
    .map(l => BigInt(l.trim().split(/\s+/)[1]))
}
