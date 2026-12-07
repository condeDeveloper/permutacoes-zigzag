// node exemplos/uso.js
import { zigzag, entringer } from '../src/index.js'

console.log('A(0..15):', zigzag(15).join(' '))
console.log('Entringer, linha 6:', entringer(6)[6].join(' '))
