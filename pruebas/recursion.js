const { ListaEnlazada } = require("../src/estructuras/ListaEnlazada");
const { historialPrevio } = require("../src/dominio/datos");

/* 1. Comparación recursivo vs iterativo con Lola, Toby y Mía */
console.log("===== Recursivo vs iterativo =====");
let fallas = 0;
for (const nombre of ["Lola", "Toby", "Mía"]) {
    const lista = new ListaEnlazada();
    historialPrevio[nombre].forEach((a) => lista.agregarAlFinal(a));
    const cond = (a) => a.costo > 70000;
    const comparaciones = [
        ["tamaño", lista.tamanio(), lista.tamanioRecursivo()],
        ["costo total", lista.costoTotal(), lista.costoTotalRecursivo()],
        ["buscar costo > 70.000", lista.buscar(cond)?.motivo ?? null, lista.buscarRecursivo(cond)?.motivo ?? null],
    ];
    console.log(`\n${nombre}:`);
    for (const [op, it, rec] of comparaciones) {
        const ok = it === rec;
        if (!ok) fallas++;
        console.log(`  ${op.padEnd(22)} iterativo: ${String(it).padEnd(16)} recursivo: ${String(rec).padEnd(16)} ${ok ? "OK" : "FALLA"}`);
    }
    console.log("  Al revés (más reciente primero):");
    lista.imprimirAlReves();
}
console.log(fallas === 0 ? "\nTodas coinciden: OK" : `\n${fallas} FALLA(S)`);

/* 2. Lista de 100.000 atenciones */
console.log("\n===== 10.000 atenciones =====");
const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) grande.agregarAlFinal({
    motivo: `atencion
    ${i}`, fecha: "2026-12-17", costo: 1000
});
console.log(`tamanio() iterativo: ${grande.tamanio()}`);
console.log(`costoTotal() iterativo: ${grande.costoTotal()}`);
try {
    console.log(`tamanioRecursivo(): ${grande.tamanioRecursivo()}`);
} catch (e) {
    console.log(`tamanioRecursivo() falló → ${e.name}: ${e.message}`);
}