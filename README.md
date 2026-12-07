# Permutações zigzag

Uma permutação é **alternante** (ou zigzag) quando sobe, desce, sobe, desce: a1 < a2 > a3 < a4 > ... O número delas com n elementos é A(n): 1, 1, 1, 2, 5, 16, 61, 272, 1385, 7936, ... Em 1879 Désiré André mostrou que esses números são os coeficientes de tan x + sec x, com os tangentes nos n ímpares e os secantes nos pares. Aqui eles saem de três caminhos que não dividem código, em BigInt, em Node puro, sem dependência nenhuma.

---

## Os quatro achados

**1. Três caminhos dão a mesma sequência.** O triângulo de Seidel em bustrofedon, a convolução de tan + sec e a contagem uma a uma das permutações concordam até onde cada um alcança:
- o triângulo e a convolução concordam até n = 1000, onde A(1000) tem 2.372 algarismos;
- a força bruta gera as 12! = 479.001.600 permutações de 12 elementos, confere a regra em cada uma e acha 2.702.765 alternantes;
- os 486 termos da A000111 batem com o triângulo.

**2. A fórmula assintótica de André erra exatamente pelo termo seguinte.** A(n) ≈ 2·(2/π)^(n+1)·n!. O erro relativo, multiplicado por 3^(n+1), vai a +1 e −1 alternados: 2,10 em n = 1, −0,9965 em n = 10, −0,999991 em n = 20. Ou seja, o erro é o próximo termo da série, ±(1/3)^(n+1). Em n = 20 a fórmula erra uma parte em 10^10. Uma permutação de 10 elementos sorteada ao acaso é alternante com chance de 1,39%.

**3. Nos números tangentes, a potência de 2 que divide T(m) é exatamente 2m − 2 − v2(m).** T(m) = A(2m − 1): 1, 2, 16, 272, 7936, 353792, ... As potências de 2 que dividem cada um são 2^0, 2^1, 2^4, 2^4, 2^8, 2^9, ... A fórmula 2m − 2 − v2(m), em que v2(m) é quantas vezes 2 divide m, foi escrita antes da medida e acerta em todo m até 250.

**4. Os secantes são todos ímpares e terminam em 1 e 5 alternados até S(250).** S(m) = A(2m): 1, 1, 5, 61, 1385, 50521, 2702765, ... Nenhum dos 251 primeiros é par, e o último algarismo é 1 para m ímpar e 5 para m par, desde m = 1. No triângulo de Entringer, que conta as permutações que começam descendo pelo primeiro valor, toda linha até 300 cresce estritamente até a penúltima casa e empata na última. Começar pelo maior valor ou pelo segundo maior dá o mesmo número de permutações.

---

## As tabelas

Tudo sai de `node ferramentas/medidor.js` e está preso em `testes/`.

### A fórmula de André

| n | A(n)/n! | erro relativo | erro × 3^(n+1) |
| --- | --- | --- | --- |
| 1 | 1,000000 | 2,3370·10^−1 | 2,103305 |
| 2 | 5,000000·10^−1 | −3,1054·10^−2 | −0,838454 |
| 3 | 3,333333·10^−1 | 1,4678·10^−2 | 1,188921 |
| 4 | 2,083333·10^−1 | −3,8422·10^−3 | −0,933648 |
| 5 | 1,333333·10^−1 | 1,4471·10^−3 | 1,054919 |
| 6 | 8,472222·10^−2 | −4,4549·10^−4 | −0,974291 |
| 8 | 3,435020·10^−2 | −5,0316·10^−5 | −0,990366 |
| 10 | 1,392223·10^−2 | −5,6250·10^−6 | −0,996457 |
| 12 | 5,642497·10^−3 | −6,2642·10^−7 | −0,998710 |
| 14 | 2,286819·10^−3 | −6,9659·10^−8 | −0,999533 |
| 16 | 9,268129·10^−4 | −7,7422·10^−9 | −0,999831 |
| 18 | 3,756231·10^−4 | −8,6034·10^−10 | −0,999941 |
| 20 | 1,522343·10^−4 | −9,5598·10^−11 | −0,999991 |

### A força bruta: permutações de n que começam descendo, pelo primeiro valor

| n | alternantes | começando por 1, 2, ..., n |
| --- | --- | --- |
| 9 | 7.936 | 0, 272, 544, 800, 1024, 1202, 1324, 1385, 1385 |
| 10 | 50.521 | 0, 1385, 2770, 4094, 5296, 6320, 7120, 7664, 7936, 7936 |
| 11 | 353.792 | 0, 7936, 15872, 23536, 30656, 36976, 42272, 46366, 49136, 50521, 50521 |
| 12 | 2.702.765 | 0, 50521, 101042, 150178, 196544, 238816, 275792, 306448, 329984, 345856, 353792, 353792 |

Cada linha é uma linha do triângulo de Entringer, e a força bruta bate com ele casa por casa.

---

## Como funciona

**O triângulo de Seidel.** `src/zigzag.js` monta cada linha como a soma acumulada da linha anterior lida de trás para a frente: E(n, k) = E(n, k − 1) + E(n − 1, n − k). O último número da linha n é A(n). São só somas de BigInt.

**As medidas.** A(n)/n! é calculado em BigInt com 30 casas antes de virar `double`, e só então comparado com 2·(2/π)^(n+1).

---

## Os juízes

`src/juiz.js` não usa o triângulo:

- **A força bruta** gera todas as n! permutações pelo algoritmo de Heap e confere a regra em cada uma, contando também pelo primeiro valor. Até 10 elementos roda em todo teste; 11 e 12 rodam no job das tabelas do CI.
- **A construção** monta só as permutações que vão ficando alternantes, casa por casa, até 13 elementos.
- **A convolução** sai de derivar tan + sec: 2·A(n + 1) = soma de C(n, k)·A(k)·A(n − k).
- **A OEIS**: `oeis/b000111.txt` é a A000111 copiada sem mexer.

---

## O que as medidas me corrigiram

Eu ia tabelar o erro da fórmula de André até n = 30. A coluna "erro × 3^(n+1)" chega a −0,999991 em n = 20, e então desanda: 0,999970 em 21, −1,0001 em 22, −2,19 em 30. Não é a fórmula, é o `double`: (2/π)^(n+1) acumula um erro de arredondamento do tamanho do próprio erro que estou medindo. A tabela para em 20.

E errei de novo no teste que devia registrar isso: prendi o −2,194417 de n = 30. O CI rodou em Node 20 e 22 e deu −2,125841, porque o ruído do arredondamento muda com a versão do Node. O teste agora confere só que em n = 30 a conta já se afastou de ±1 por mais da metade, sem prender o número.

---

## Como usar

Node 20 ou mais novo. Sem dependência.

```bash
npm test                                      # os leves; pesados.test.js leva ~50 s
node ferramentas/medidor.js assintotica 20
node ferramentas/medidor.js tangentes 250
node ferramentas/medidor.js secantes 250
node ferramentas/medidor.js entringer 300
node ferramentas/medidor.js forca 10
node exemplos/uso.js
```

```js
import { zigzag, entringer } from 'permutacoes-zigzag'

zigzag(10)              // [1n, 1n, 1n, 2n, 5n, 16n, 61n, 272n, 1385n, 7936n, 50521n]
entringer(4)[4]         // [0n, 2n, 4n, 5n, 5n]
```

## Os arquivos

- `src/zigzag.js`: o triângulo de Seidel-Entringer e A(n).
- `src/juiz.js`: a força bruta, a construção, a convolução e a leitura da OEIS.
- `src/medidas.js`: a fórmula de André, os tangentes, os secantes e a forma das linhas.
- `ferramentas/medidor.js`: imprime as tabelas.
- `testes/`: 17 testes; 11 e 12 elementos ficam em `pesados.test.js`.

## Licença

MIT.
