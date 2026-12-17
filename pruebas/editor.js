const { RegistroClinico } = require("../src/dominio/RegistroClinico");
const { Editor } = require("../src/dominio/Editor");

const registro = new RegistroClinico();
registro.registrarMascota("Lola", "Gata", "Ana");
const editor = new Editor(registro);

const A = { motivo: "A", fecha: "2026-12-17", veterinario: "Dra. Ríos", costo: 10000 };
const B = { motivo: "B", fecha: "2026-12-17", veterinario: "Dra. Ríos", costo: 20000 };
const C = { motivo: "C", fecha: "2026-12-17", veterinario: "Dra. Ríos", costo: 30000 };

const historial = () => registro.historial("Lola").aArreglo().map((a) => a.motivo).join(", ") || "(vacío)";
const corto = (lista) => "[" + lista.join(", ") + "]"; /* de la base al tope */

const pasos = [
    ["agregar A", () => editor.agregar("Lola", A), "A"],
    ["agregar B", () => editor.agregar("Lola", B), "A, B"],
    ["eliminar A", () => editor.eliminar("Lola", (a) => a.motivo === "A"), "B"],
    ["deshacer", () => editor.deshacer(), "A, B"],
    ["deshacer", () => editor.deshacer(), "A"],
    ["rehacer", () => editor.rehacer(), "A, B"],
    ["agregar C", () => editor.agregar("Lola", C), "A, B, C"],
    ["rehacer", () => editor.rehacer(), "A, B, C"],
];

let fallas = 0;
pasos.forEach(([nombre, accion, esperado], i) => {
    const resultado = accion();
    const h = historial();
    const ok = h === esperado;
    if (!ok) fallas++;
    const { deshacer, rehacer } = editor.estado();
    console.log(`${i + 1}. ${nombre.padEnd(10)} historial: [${h}]  deshacer: ${corto(deshacer)}  rehacer: ${corto(rehacer)}  ${ok ? "OK" : "FALLA (esperado " + esperado + ")"}`);
    if (i === pasos.length - 1) console.log(`   El último rehacer ${resultado === null ? "no hizo nada (OK)" : "hizo algo (FALLA)"}`);
});
console.log(fallas === 0 ? "\nTodas las verificaciones OK" : `\n${fallas} FALLA(S)`);
