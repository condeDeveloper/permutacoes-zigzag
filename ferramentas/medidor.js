// Imprime as tabelas do README. Uso:
//   node ferramentas/medidor.js assintotica 30
//   node ferramentas/medidor.js tangentes 250
//   node ferramentas/medidor.js secantes 250
//   node ferramentas/medidor.js entringer 300
//   node ferramentas/medidor.js forca 10
import { assintotica, tangentes2, secantes, formaDasLinhas } from '../src/medidas.js'
import { forcaBruta } from '../src/juiz.js'
import { zigzag } from '../src/zigzag.js'

const [qual = 'assintotica', arg = '20'] = process.argv.slice(2)
const N = Number(arg)
const t = Date.now()
if (qual === 'assintotica') {
  for (const l of assintotica(N)) console.log(l.n, '|', l.fracao.toExponential(6), '|', l.erro.toExponential(4), '|', l.vezes3.toFixed(6))
} else if (qual === 'tangentes') {
  const v = tangentes2(N)
  console.log('fora de 2m - 2 - v2(m):', v.filter(x => x.v2 !== x.previsto).length, 'de', v.length, '| v2 dos 12 primeiros:', v.slice(0, 12).map(x => x.v2).join(' '))
} else if (qual === 'secantes') {
  const s = secantes(N)
  console.log('pares:', s.filter(x => !x.impar).length, 'de', s.length, '| ultimos algarismos:', s.slice(0, 20).map(x => x.ultimo).join(''))
} else if (qual === 'entringer') {
  console.log('linhas fora da forma:', JSON.stringify(formaDasLinhas(N)))
} else if (qual === 'forca') {
  const A = zigzag(N)
  for (let n = 1; n <= N; n++) { const f = forcaBruta(n); console.log(n, f.total, String(A[n]), f.desce.slice(1).join(',')) }
} else {
  console.log('tabela desconhecida:', qual); process.exit(1)
}
console.log('(' + ((Date.now() - t) / 1000).toFixed(1) + ' s)')
