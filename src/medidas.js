// As contas que viram tabela no README.

import { zigzag, entringer } from './zigzag.js'

const fatorial = n => { let f = 1n; for (let i = 2n; i <= BigInt(n); i++) f *= i; return f }

// A(n)/n! com 18 algarismos de precisao, sem passar pelo double no meio da conta.
function razaoFatorial (a, n) {
  const ESC = 10n ** 30n
  return Number((a * ESC) / fatorial(n)) / 1e30
}

// O erro relativo da formula 2 (2/pi)^(n+1) n!, e esse erro vezes 3^(n+1): se o proximo termo da
// serie e o que se espera, esse produto vai a +-1.
export function assintotica (N) {
  const A = zigzag(N)
  const out = []
  for (let n = 1; n <= N; n++) {
    const prev = 2 * (2 / Math.PI) ** (n + 1)
    const r = razaoFatorial(A[n], n) / prev - 1
    out.push({ n, fracao: razaoFatorial(A[n], n), erro: r, vezes3: r * 3 ** (n + 1) })
  }
  return out
}

const v2 = x => { let c = 0; while (x % 2n === 0n) { x /= 2n; c++ } return c }

// Os numeros tangentes T(m) = A(2m - 1): a valorizacao 2-adica contra 2m - 2 - v2(m).
export function tangentes2 (M) {
  const A = zigzag(2 * M - 1)
  const out = []
  for (let m = 1; m <= M; m++) {
    const t = A[2 * m - 1]
    out.push({ m, v2: v2(t), previsto: 2 * m - 2 - v2(BigInt(m)) })
  }
  return out
}

// Os secantes S(m) = A(2m): quantos sao impares e o ultimo algarismo de cada um.
export function secantes (M) {
  const A = zigzag(2 * M)
  const out = []
  for (let m = 0; m <= M; m++) out.push({ m, impar: A[2 * m] % 2n === 1n, ultimo: Number(A[2 * m] % 10n) })
  return out
}

// Em cada linha do triangulo de Entringer: E(n, k) cresce estritamente ate k = n - 1, e os dois
// ultimos sao iguais? Devolve as linhas em que isso nao vale.
export function formaDasLinhas (N) {
  const T = entringer(N)
  const fora = []
  for (let n = 2; n <= N; n++) {
    const l = T[n]
    let ok = l[n] === l[n - 1]
    for (let k = 1; k < n - 1 && ok; k++) if (!(l[k] < l[k + 1])) ok = false
    if (!ok) fora.push(n)
  }
  return fora
}
