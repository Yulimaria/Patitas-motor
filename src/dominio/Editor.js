const { Pila } = require("../estructuras/Pila");

/* El Editor envuelve al RegistroClinico. Toda modificación pasa por aquí para poder deshacerla.
   Cada acción es un objeto que describe qué se hizo y cómo revertirlo. */
class Editor {
    constructor(registro) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    /* Ejecuta una acción nueva: la aplica, la apila y vacía la pila de rehacer. */
    ejecutar(accion) {
        accion.aplicar();
        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer = new Pila(); /* regla: toda acción nueva vacía rehacer */
        return accion;
    }

    agregar(mascota, atencion) {
        const registro = this.registro;
        return this.ejecutar({
            descripcion: `agregar "${atencion.motivo}" a ${mascota}`,
            aplicar() { registro.agregarAtencion(mascota, atencion); },
            revertir() { registro.eliminarAtencion(mascota, (a) => a === atencion); },
        });
    }

    /* Elimina la primera atención que cumpla la condición. Si no existe, no hace nada. */
    eliminar(mascota, condicion) {
        const registro = this.registro;
        const encontrada = registro.historial(mascota).buscar(condicion);
        if (encontrada === null) {
            console.log(`⚠️  No hay atención que eliminar en ${mascota}.`);
            return null;
        }
        let indice = 0;
        return this.ejecutar({
            descripcion: `eliminar "${encontrada.motivo}" de ${mascota}`,
            aplicar() { indice = registro.eliminarAtencion(mascota, (a) => a === encontrada).indice; },
            revertir() { registro.insertarAtencion(mascota, indice, encontrada); },
        });
    }

    /* Saca la última acción, la revierte y la pasa a la pila de rehacer. */
    deshacer() {
        const accion = this.pilaDeshacer.desapilar();
        if (accion === null) {
            console.log("⚠️  No hay acciones para deshacer.");
            return null;
        }
        accion.revertir();
        this.pilaRehacer.apilar(accion);
        return accion;
    }

    /* Vuelve a aplicar la última acción deshecha. */
    rehacer() {
        const accion = this.pilaRehacer.desapilar();
        if (accion === null) {
            console.log("⚠️  No hay acciones para rehacer.");
            return null;
        }
        accion.aplicar();
        this.pilaDeshacer.apilar(accion);
        return accion;
    }

    estado() {
        const nombres = (pila) => pila.aArreglo().reverse().map((a) => a.descripcion);
        return { deshacer: nombres(this.pilaDeshacer), rehacer: nombres(this.pilaRehacer) };
    }
}

module.exports = { Editor };
