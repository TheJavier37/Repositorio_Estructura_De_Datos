import { createHash } from 'node:crypto';

function generarSHA256(entrada: string): string {
    return createHash('sha256').update(entrada).digest('hex');
}

const texto1 = "Hola mundo";
const texto2 = "hola mundo"; // Solo cambia una minúscula (1 bit de diferencia)

console.log("Texto 1:", generarSHA256(texto1));
// Salida: ca8f60b2cc7f05837d98b208b57fb6481553fc5f1219d59618fd025002a66f5c

console.log("Texto 2:", generarSHA256(texto2));
// Salida: 0b894166d3336435c800bea36ff21b29eaa801a52f584c006c49289a0dcf6e2f