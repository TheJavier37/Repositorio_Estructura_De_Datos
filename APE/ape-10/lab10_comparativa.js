const { ArbolBinarioBusqueda } = require('../ape-09/lab09_bst');
const { insertar, verificarAVL, rotacionesTotales } = require('./lab10_insercion');
const { alturaDe } = require('./lab10_avl');
const { performance } = require('perf_hooks');

const n = 4000;
const ordenadas = Array.from({ length: n }, (_, i) => i + 1);

// BST sin balanceo, con las claves en orden ascendente: el peor caso
let t0 = performance.now();
const bst = new ArbolBinarioBusqueda();
for (const c of ordenadas) bst.insertar(c, null);
let t1 = performance.now();
console.log(
    `BST | altura: ${String(bst.altura()).padStart(5)}` +
    ` | construccion: ${(t1 - t0).toFixed(2)} ms`
);

// AVL con exactamente las mismas claves y el mismo orden
t0 = performance.now();
let raiz = null;
for (const c of ordenadas) raiz = insertar(raiz, c);
t1 = performance.now();
console.log(
    `AVL | altura: ${String(alturaDe(raiz)).padStart(5)}` +
    ` | construccion: ${(t1 - t0).toFixed(2)} ms`
);

console.log(`AVL valido: ${verificarAVL(raiz)} | rotaciones aplicadas: ${rotacionesTotales()}`);
console.log(
    `Cota de Adelson-Velsky y Landis: 1.44*log2(${n}+2) = ` +
    `${(1.44 * Math.log2(n + 2)).toFixed(2)}`
);