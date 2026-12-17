const { Nodo } = require("./Nodo");

/* Cola (FIFO) con nodos: el primero que llega es el primero en ser atendido. */
class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    /* O(1) */
    encolar(dato) {
        const nuevoNodo = new Nodo(dato);
        if (this.final === null) this.frente = nuevoNodo;
        else this.final.siguiente = nuevoNodo;
        this.final = nuevoNodo;
        this.cantidad++;
    }

    /* O(1). Devuelve null si está vacía (no falla). */
    desencolar() {
        if (this.estaVacia()) return null;
        const dato = this.frente.dato;
        this.frente = this.frente.siguiente;
        if (this.frente === null) this.final = null;
        this.cantidad--;
        return dato;
    }

    /* O(1) */
    verFrente() {
        return this.estaVacia() ? null : this.frente.dato;
    }

    /* O(1) */
    estaVacia() {
        return this.cantidad === 0;
    }

    /* O(1) */
    tamanio() {
        return this.cantidad;
    }
}

module.exports = { Cola };
