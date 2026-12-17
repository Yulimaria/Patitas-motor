const { Nodo } = require("./Nodo");

/* Cola (FIFO): la sala de espera. El primero que llega es el primero en ser atendido. */
class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.tamaño = 0;
    }

    /* O(1): la mascota llega y se ubica al final. */
    encolar(dato) {
        const nuevoNodo = new Nodo(dato);
        if (this.final === null) {
            this.frente = nuevoNodo;
        } else {
            this.final.siguiente = nuevoNodo;
        }
        this.final = nuevoNodo;
        this.tamaño++;
    }

    /* O(1): se llama a la mascota que está al frente. */
    desencolar() {
        if (this.estaVacia()) return null;
        const dato = this.frente.dato;
        this.frente = this.frente.siguiente;
        if (this.frente === null) this.final = null;
        this.tamaño--;
        return dato;
    }

    /* O(1) */
    verFrente() {
        return this.estaVacia() ? null : this.frente.dato;
    }

    estaVacia() {
        return this.tamaño === 0;
    }
}

module.exports = { Cola };
