class NodoAVL {
    constructor(clave) {
        this.clave = clave;
        this.izq = null;
        this.der = null;
        this.altura = 1; // un nodo hoja mide 1
    }
}

const alturaDe = (nodo) => (nodo === null ? 0 : nodo.altura);

function recalcularAltura(nodo) {
    nodo.altura = 1 + Math.max(alturaDe(nodo.izq), alturaDe(nodo.der));
}

// Factor de equilibrio = altura(izq) - altura(der). Válido solo en {-1, 0, +1}.
function factorEquilibrio(nodo) {
    return nodo === null ? 0 : alturaDe(nodo.izq) - alturaDe(nodo.der);
}

// Rotación simple a la DERECHA: corrige el caso Izquierda-Izquierda (LL)
function rotarDerecha(y) {
    const x = y.izq;
    const t = x.der;

    x.der = y;
    y.izq = t;

    recalcularAltura(y);
    recalcularAltura(x);

    return x; // x pasa a ser la raíz del subárbol
}

// Rotación simple a la IZQUIERDA: corrige el caso Derecha-Derecha (RR)
function rotarIzquierda(x) {
    const y = x.der;
    const t = y.izq;

    y.izq = x;
    x.der = t;

    recalcularAltura(x);
    recalcularAltura(y);

    return y; // y pasa a ser la raíz del subárbol
}

module.exports = {
    NodoAVL,
    alturaDe,
    recalcularAltura,
    factorEquilibrio,
    rotarDerecha,
    rotarIzquierda,
};