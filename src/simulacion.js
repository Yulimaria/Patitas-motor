const { Recepcion } = require("./Recepcion");
const { llegadasManiana } = require("./datos");

/* ---------- Utilidades de hora ---------- */
const aMinutos = (hora) => {
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
};
const aHora = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

/* Recorre la mañana minuto a minuto. Solo se atiende a quien ya llegó. */
function simularManiana(llegadas, { alTerminar = () => {}, mostrar = true } = {}) {
    const recepcion = new Recepcion();
    const pendientes = llegadas
        .map((l) => ({ ...l, llegada: aMinutos(l.llegada) }))
        .sort((a, b) => a.llegada - b.llegada);
    const reporte = [];
    let reloj = pendientes[0].llegada;
    let libreEn = reloj;     /* minuto en que el consultorio queda libre */
    let enCurso = null;      /* atención que se está realizando */

    while (pendientes.length > 0 || recepcion.hayPacientes() || enCurso) {
        /* 1. Termina la atención en curso */
        if (enCurso && reloj >= libreEn) {
            alTerminar(enCurso);
            enCurso = null;
        }
        /* 2. Registra las llegadas que ocurren en este minuto */
        while (pendientes.length > 0 && pendientes[0].llegada === reloj) {
            const turno = pendientes.shift();
            recepcion.registrarLlegada(turno);
            if (mostrar) console.log(`🐾 ${aHora(reloj)} llega ${turno.mascota}${turno.urgente ? " (URGENCIA)" : ""} – ${turno.motivo}`);
        }
        /* 3. Si el consultorio está libre, llama al siguiente */
        if (!enCurso && recepcion.hayPacientes()) {
            const turno = recepcion.llamarSiguiente();
            enCurso = {
                ...turno,
                inicio: reloj,
                fin: reloj + turno.duracion,
                espera: reloj - turno.llegada,
            };
            libreEn = enCurso.fin;
            reporte.push(enCurso);
            if (mostrar) console.log(`🩺 ${aHora(reloj)} entra ${turno.mascota} → sale ${aHora(enCurso.fin)} (esperó ${enCurso.espera} min)`);
        }
        reloj++;
    }
    return { reporte, recepcion };
}

function imprimirReporte(reporte) {
    console.log("\n===== REPORTE DE ATENCIÓN =====");
    console.table(reporte.map((r, i) => ({
        orden: i + 1,
        mascota: r.mascota,
        tipo: r.urgente ? "Urgencia" : "General",
        llegada: aHora(r.llegada),
        atencion: aHora(r.inicio),
        fin: aHora(r.fin),
        esperaMin: r.espera,
    })));
    const promedio = (lista) => (lista.length ? lista.reduce((s, r) => s + r.espera, 0) / lista.length : 0);
    const urg = reporte.filter((r) => r.urgente);
    const gen = reporte.filter((r) => !r.urgente);
    console.log(`Espera promedio urgencias: ${promedio(urg).toFixed(2)} min`);
    console.log(`Espera promedio generales: ${promedio(gen).toFixed(2)} min`);
}

module.exports = { simularManiana, imprimirReporte, aHora, aMinutos };

/* Solo se ejecuta si se corre directamente: node src/simulacion.js */
if (require.main === module) {
    console.log("\n===== MAÑANA EN PATITAS =====\n");
    const { reporte } = simularManiana(llegadasManiana);
    imprimirReporte(reporte);
}
