interface Usuario {
    id: string;
    nombre: string;
}

// Simulamos 100,000 usuarios
const listaUsuarios: Usuario[] = Array.from({ length: 100_000 }, (_, i) => ({
    id: `usr_${i}`,
    nombre: `Usuario ${i}`
}));

// Construimos la Tabla Hash (O(n) una sola vez)
const tablaHash = new Map<string, Usuario>(
    listaUsuarios.map(u => [u.id, u])
);

// Búsqueda en O(n) - Escaneo lineal
console.time("Array.find O(n)");
listaUsuarios.find(u => u.id === "usr_99999");
console.timeEnd("Array.find O(n)");

// Búsqueda en O(1) - Acceso directo por hash
console.time("Map.get O(1)");
tablaHash.get("usr_99999");
console.timeEnd("Map.get O(1)");