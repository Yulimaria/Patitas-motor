const { Pila } = require("./Pila");

/* El Editor es el único que modifica historiales. Cada cambio se apila para poder deshacerlo. */
class Editor {
    constructor() {
        this.acciones = new Pila();
    }

    /* O(1): agrega la atención al final del historial y guarda la acción. */
    registrarAtencion(mascota, atencion) {
        mascota.historial.agregarAlFinal(atencion);
        this.acciones.apilar({ tipo: "registrar", mascota, atencion });
    }

    /* Deshace la última acción (LIFO). O(n) por eliminarUltimo en la lista. */
    deshacer() {
        const accion = this.acciones.desapilar();
        if (accion === null) {
            console.log("⚠️  No hay acciones para deshacer.");
            return null;
        }
        accion.mascota.historial.eliminarUltimo();
        console.log(`↩️  Deshecho: "${accion.atencion.motivo}" retirado del historial de ${accion.mascota.nombre}.`);
        return accion;
    }
}

module.exports = { Editor };
