// Permutacoes alternantes (zigzag): a1 < a2 > a3 < a4 > ...  O numero delas em n elementos e
// A(n), os numeros de Euler "zigzag" de Andre (1879): 1, 1, 1, 2, 5, 16, 61, 272, 1385, ...
// Para n impar sao os numeros tangentes, para n par os secantes: tan x + sec x = soma A(n) x^n / n!.

// O triangulo de Seidel-Entringer, lido em bustrofedon: cada linha e a soma acumulada da anterior
// lida de tras para a frente. E(n, k) e o numero de permutacoes alternantes de n + 1 elementos
// que comecam pelo valor k + 1 e descem; o ultimo da linha n e A(n).
export function entringer (N) {
  const linhas = [[1n]]
  for (let n = 1; n <= N; n++) {
    const ant = linhas[n - 1]
    const lin = [0n]
    for (let k = 1; k <= n; k++) lin.push(lin[k - 1] + ant[n - k])
    linhas.push(lin)
  }
  return linhas
}

export function zigzag (N) {
  return entringer(N).map(l => l[l.length - 1])
}
