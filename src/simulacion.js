const { Recepcion } = require("./dominio/Recepcion");
const { RegistroClinico } = require("./dominio/RegistroClinico");
const { Editor } = require("./dominio/Editor");
const { llegadasManiana, mascotas, historialPrevio } = require("./dominio/datos");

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

/* Crea el registro con las mascotas y su historial previo. */
function crearRegistro() {
    const registro = new RegistroClinico();
    for (const m of mascotas) registro.registrarMascota(m.nombre, m.especie, m.tutor);
    for (const [nombre, atenciones] of Object.entries(historialPrevio)) {
        for (const a of atenciones) registro.agregarAtencion(nombre, a);
    }
    return registro;
}

/* Simulación completa (v0.2): cada atención terminada se registra a través del Editor.
   Con la atención de "mascotaConError" la recepcionista se equivoca de mascota. */
function simulacionCompleta({ fecha = "2026-12-17", mascotaConError = "Max", mascotaEquivocada = "Simón", mostrar = true } = {}) {
    const registro = crearRegistro();
    const editor = new Editor(registro);

    const alTerminar = (turno) => {
        const atencion = { motivo: turno.motivo, fecha, veterinario: "Dra. Ríos", costo: turno.costo };

        if (turno.mascota === mascotaConError) {
            /* Error de la recepcionista: registra en la mascota equivocada */
            editor.agregar(mascotaEquivocada, atencion);
            if (mostrar) console.log(`   ❌ Error: "${atencion.motivo}" se registró en ${mascotaEquivocada}`);
            /* Detección: la última atención de esa mascota no corresponde a quien se atendió */
            const ultima = registro.historial(mascotaEquivocada).cola.dato;
            if (ultima === atencion && mascotaEquivocada !== turno.mascota) {
                if (mostrar) console.log(`   🔎 Detectado: ${mascotaEquivocada} no es la mascota atendida en este turno. Se deshace.`);
                editor.deshacer();
            }
        }
        editor.agregar(turno.mascota, atencion);
        if (mostrar) console.log(`   📝 ${turno.mascota}: "${atencion.motivo}" registrada en su historial`);
    };

    const { reporte, recepcion } = simularManiana(llegadasManiana, { alTerminar, mostrar });
    return { reporte, recepcion, registro, editor };
}

module.exports = { simularManiana, imprimirReporte, simulacionCompleta, crearRegistro, aHora, aMinutos };

/* Solo se ejecuta si se corre directamente: node src/simulacion.js */
if (require.main === module) {
    console.log("\n===== MAÑANA EN PATITAS =====\n");
    const { reporte, recepcion, registro } = simulacionCompleta();

    console.log("\n--- Validación de seguridad: llamar con la sala vacía ---");
    recepcion.llamarSiguiente();

    imprimirReporte(reporte);
    console.log("\n===== HISTORIAL ACTUALIZADO DE LAS MASCOTAS ATENDIDAS =====");
    registro.imprimirHistoriales(reporte.map((r) => r.mascota));
}


