const { ListaEnlazada } = require("../estructuras/ListaEnlazada");

/* Registro clínico: guarda todas las mascotas y el historial (lista enlazada) de cada una. */
class RegistroClinico {
    constructor() {
        this.mascotas = new Map(); /* nombre -> { nombre, especie, tutor, historial } */
    }

    registrarMascota(nombre, especie, tutor) {
        if (!this.mascotas.has(nombre)) {
            this.mascotas.set(nombre, { nombre, especie, tutor, historial: new ListaEnlazada() });
        }
        return this.mascotas.get(nombre);
    }

    obtener(nombre) {
        const mascota = this.mascotas.get(nombre);
        if (!mascota) throw new Error(`La mascota "${nombre}" no está registrada.`);
        return mascota;
    }

    historial(nombre) {
        return this.obtener(nombre).historial;
    }

    agregarAtencion(nombre, atencion) {
        this.historial(nombre).agregarAlFinal(atencion);
    }

    eliminarAtencion(nombre, condicion) {
        return this.historial(nombre).eliminar(condicion);
    }

    insertarAtencion(nombre, indice, atencion) {
        this.historial(nombre).insertarEn(indice, atencion);
    }

    /* Reporte recorriendo cada lista: atenciones, costo total y última atención. O(total de atenciones). */
    reporte(nombres = [...this.mascotas.keys()]) {
        return nombres.map((nombre) => {
            const m = this.obtener(nombre);
            const ultima = m.historial.cola ? m.historial.cola.dato : null;
            return {
                mascota: m.nombre,
                especie: m.especie,
                atenciones: m.historial.tamanio(),
                costoTotal: m.historial.costoTotal(),
                ultima: ultima ? `${ultima.fecha} ${ultima.motivo}` : "—",
            };
        });
    }

    /* Imprime el historial de las mascotas indicadas (o de todas). */
    imprimirHistoriales(nombres = [...this.mascotas.keys()]) {
        for (const nombre of nombres) {
            const m = this.obtener(nombre);
            console.log(`\n${m.nombre} (${m.especie}, tutor: ${m.tutor}) – ${m.historial.tamanio()} atención(es), total $${m.historial.costoTotal().toLocaleString("es-CO")}`);
            m.historial.aArreglo().forEach((a, i) =>
                console.log(`  ${i + 1}. ${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString("es-CO")}`)
            );
        }
    }
}

module.exports = { RegistroClinico };
