const { Cola } = require("../estructuras/Cola");

/* Recepción con dos colas FIFO: primero se atienden las urgencias y luego las generales. */
class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    /* O(1). turno = { mascota, llegada, motivo, duracion, costo, urgente } */
    registrarLlegada(turno) {
        if (turno.urgente) this.urgencias.encolar(turno);
        else this.generales.encolar(turno);
    }

    /* O(1). Validación de seguridad: con la sala vacía avisa y devuelve null, no falla. */
    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) return this.urgencias.desencolar();
        if (!this.generales.estaVacia()) return this.generales.desencolar();
        console.log("⚠️  La sala de espera está vacía: no hay mascotas para llamar.");
        return null;
    }

    hayPacientes() {
        return !this.urgencias.estaVacia() || !this.generales.estaVacia();
    }

    enEspera() {
        return this.urgencias.tamanio() + this.generales.tamanio();
    }
}

module.exports = { Recepcion };
