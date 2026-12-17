/* MiniReto 4: historiales completos, reporte y comparación lista enlazada vs arreglo. */
const { RegistroClinico } = require("../src/dominio/RegistroClinico");
const { historialPrevio } = require("../src/dominio/datos");

const registro = new RegistroClinico();
registro.registrarMascota("Lola", "Gata", "Ana");
registro.registrarMascota("Toby", "Perro", "Lucía");
registro.registrarMascota("Mía", "Gata", "Pedro");
for (const [nombre, atenciones] of Object.entries(historialPrevio)) {
    for (const a of atenciones) registro.agregarAtencion(nombre, a);
}

console.log("===== HISTORIALES =====");
registro.imprimirHistoriales();

console.log("\n===== REPORTE =====");
const reporte = registro.reporte();
console.table(reporte);
const total = reporte.reduce((s, r) => s + r.costoTotal, 0);
console.log(`Total facturado: $${total.toLocaleString("es-CO")}`);

/* Comparación con un arreglo: mismos resultados, distinto costo de las operaciones */
console.log("\n===== LISTA ENLAZADA vs ARREGLO (historial de Toby) =====");
const lista = registro.historial("Toby");
const arreglo = [...historialPrevio.Toby];
const totalArreglo = arreglo.reduce((s, a) => s + a.costo, 0);
console.log(`Costo total → lista: ${lista.costoTotal()} | arreglo: ${totalArreglo} | ${lista.costoTotal() === totalArreglo ? "OK" : "FALLA"}`);
console.log(`Tercera atención → lista (recorre 3 nodos): ${lista.aArreglo()[2].motivo} | arreglo (acceso directo): ${arreglo[2].motivo}`);
