const {
    NodoAVL,
    recalcularAltura,
    factorEquilibrio,
    rotarDerecha,
    rotarIzquierda,
} = require('./lab10_avl');

let rotaciones = 0;

function insertar(nodo, clave) {
    // 1) Inserción normal de BST
    if (nodo === null) return new NodoAVL(clave);
    if (clave < nodo.clave) nodo.izq = insertar(nodo.izq, clave);
    else if (clave > nodo.clave) nodo.der = insertar(nodo.der, clave);
    else return nodo; // clave repetida

    // 2) Al regresar de la recursión, actualizar la altura
    recalcularAltura(nodo);

    // 3) Rebalancear si el factor se salió de {-1, 0, +1}
    const fe = factorEquilibrio(nodo);

    if (fe > 1 && clave < nodo.izq.clave) {
        // LL -> una rotación derecha
        rotaciones += 1;
        return rotarDerecha(nodo);
    }
    if (fe < -1 && clave > nodo.der.clave) {
        // RR -> una rotación izquierda
        rotaciones += 1;
        return rotarIzquierda(nodo);
    }
    if (fe > 1 && clave > nodo.izq.clave) {
        // LR -> doble: izquierda y derecha
        rotaciones += 2;
        nodo.izq = rotarIzquierda(nodo.izq);
        return rotarDerecha(nodo);
    }
    if (fe < -1 && clave < nodo.der.clave) {
        // RL -> doble: derecha e izquierda
        rotaciones += 2;
        nodo.der = rotarDerecha(nodo.der);
        return rotarIzquierda(nodo);
    }

    return nodo;
    }

    function verificarAVL(nodo) {
    if (nodo === null) return true;
    if (Math.abs(factorEquilibrio(nodo)) > 1) return false;
    return verificarAVL(nodo.izq) && verificarAVL(nodo.der);
    }

    // Esta demostración solo corre si el archivo se ejecuta directamente,
    // no cuando otro módulo lo importa con require().
    if (require.main === module) {
    for (const [caso, claves] of [
        ['LL', [30, 20, 10]],
        ['RR', [10, 20, 30]],
        ['LR', [30, 10, 20]],
        ['RL', [10, 30, 20]],
    ]) {
        let raiz = null;
        for (const c of claves) raiz = insertar(raiz, c);
        console.log(
        `Caso ${caso} | claves ${claves.join(',')} -> raiz ${raiz.clave}` +
        ` | AVL valido: ${verificarAVL(raiz)}`
        );
    }
}

module.exports = { insertar, verificarAVL, rotacionesTotales: () => rotaciones };