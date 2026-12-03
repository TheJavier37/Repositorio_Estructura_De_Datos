import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

// 1. Al registrar usuario: generamos un salt único + hash lento
function registrarPassword(password: string): string {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`; // Guardamos ambos en la BD
}

// 2. Al iniciar sesión: extraemos el salt y comparamos de forma segura
function verificarPassword(passwordIngresada: string, guardadoEnBD: string): boolean {
    const [salt, hashOriginal] = guardadoEnBD.split(':');
    const hashBuffer = Buffer.from(hashOriginal, 'hex');
    const nuevoHashBuffer = scryptSync(passwordIngresada, salt, 64);

    // Evita ataques de tiempo (Timing Attacks)
    return timingSafeEqual(hashBuffer, nuevoHashBuffer);
}

const registro = registrarPassword("ClaveSecreta2026!");
console.log("Guardado en BD:", registro);
console.log("¿Login válido?:", verificarPassword("ClaveSecreta2026!", registro)); // true