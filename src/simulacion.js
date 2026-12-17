const { Mascota } = require("./Mascota");
const { Cola } = require("./Cola");
const { Editor } = require("./Editor");

/* ---------- Utilidades de hora ---------- */
const aMinutos = (hora) => {
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
};
const aHora = (minutos) =>
    `${String(Math.floor(minutos / 60)).padStart(2, "0")}:${String(minutos % 60).padStart(2, "0")}`;

/* ---------- Datos de la mañana ---------- */
const FECHA = "2026-12-17";
const lola = new Mascota("Lola", "Gato", "Ana");
const max = new Mascota("Max", "Perro", "Carlos");
const toby = new Mascota("Toby", "Perro", "Lucía");
const michi = new Mascota("Michi", "Gato", "Pedro");

/* Historial previo de Lola (del mini reto anterior) */
lola.historial.agregarAlFinal({ motivo: "Vacunación", fecha: "2026-02-02", veterinario: "Dra. Ríos", costo: 85000 });
lola.historial.agregarAlFinal({ motivo: "Control de peso", fecha: "2026-03-15", veterinario: "Dr. Gómez", costo: 40000 });

const sala = new Cola();       // FIFO: sala de espera
const editor = new Editor();   // LIFO: acciones para deshacer
const reporte = [];
let relojVeterinario = aMinutos("08:00"); // hora en que el veterinario queda libre

/* ---------- Funciones de la simulación ---------- */
function llegar(mascota, hora, motivo, duracion, costo) {
    sala.encolar({ mascota, llegada: aMinutos(hora), motivo, duracion, costo });
    console.log(`🐾 ${hora} llega ${mascota.nombre} (${motivo}). En sala: ${sala.tamaño}`);
}

/* Validación de seguridad: si la sala está vacía, muestra un mensaje y no falla. */
function llamarSiguiente() {
    if (sala.estaVacia()) {
        console.log("⚠️  La sala de espera está vacía: no hay mascotas para llamar.");
        return null;
    }
    const turno = sala.desencolar();
    const inicio = Math.max(relojVeterinario, turno.llegada);
    const fin = inicio + turno.duracion;
    relojVeterinario = fin;

    const atencion = { motivo: turno.motivo, fecha: FECHA, veterinario: "Dra. Ríos", costo: turno.costo };
    reporte.push({
        orden: reporte.length + 1,
        mascota: turno.mascota.nombre,
        llegada: aHora(turno.llegada),
        inicio: aHora(inicio),
        fin: aHora(fin),
        esperaMin: inicio - turno.llegada,
    });
    console.log(`🩺 ${aHora(inicio)} se atiende a ${turno.mascota.nombre} → termina ${aHora(fin)}`);
    return { mascota: turno.mascota, atencion };
}

/* Registra en el historial a través del Editor cuando la atención termina. */
function terminarAtencion(resultado, mascotaDestino = resultado.mascota) {
    editor.registrarAtencion(mascotaDestino, resultado.atencion);
    console.log(`📝 Registrado "${resultado.atencion.motivo}" en el historial de ${mascotaDestino.nombre}.`);
}

/* ---------- Mañana en Patitas ---------- */
console.log("\n===== MAÑANA EN PATITAS =====\n");
llegar(lola, "08:00", "Revisión general", 20, 60000);
llegar(max, "08:05", "Vacuna antirrábica", 15, 70000);
llegar(toby, "08:10", "Desparasitación", 10, 35000);
llegar(michi, "08:20", "Corte de uñas", 10, 20000);
console.log("");

terminarAtencion(llamarSiguiente()); // Lola

/* Error de la recepcionista: la atención de Max se registra en Lola */
const atencionMax = llamarSiguiente();
console.log("\n❌ Error de la recepcionista:");
terminarAtencion(atencionMax, lola);

/* Detección: la última atención de Lola no corresponde a la mascota atendida */
const ultima = lola.historial.cola.dato;
if (ultima === atencionMax.atencion && atencionMax.mascota !== lola) {
    console.log(`🔎 Error detectado: "${ultima.motivo}" era de ${atencionMax.mascota.nombre}, no de Lola.`);
    editor.deshacer();
    terminarAtencion(atencionMax); // registro correcto en Max
}
console.log("");

terminarAtencion(llamarSiguiente()); // Toby
terminarAtencion(llamarSiguiente()); // Michi

/* Prueba de la validación: llamar con la sala vacía */
console.log("");
llamarSiguiente();

/* ---------- Reporte final ---------- */
console.log("\n===== REPORTE DE ATENCIÓN =====");
console.table(reporte);
const promedio = reporte.reduce((s, r) => s + r.esperaMin, 0) / reporte.length;
console.log(`Espera promedio: ${promedio.toFixed(1)} min`);

console.log("\n===== HISTORIAL ACTUALIZADO =====");
for (const m of [lola, max, toby, michi]) {
    console.log(`\n${m.nombre} (${m.especie}) – ${m.historial.tamaño} atención(es):`);
    m.historial.aArreglo().forEach((a, i) =>
        console.log(`  ${i + 1}. ${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString("es-CO")}`)
    );
}
