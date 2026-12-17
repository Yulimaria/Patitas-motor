const { Nodo } = require("./Nodo");

/* Pila (LIFO): guarda las acciones del Editor. La última acción es la primera en deshacerse. */
class Pila {
    constructor() {
        this.tope = null;
        this.tamaño = 0;
    }

    /* O(1) */
    apilar(dato) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = this.tope;
        this.tope = nuevoNodo;
        this.tamaño++;
    }

    /* O(1) */
    desapilar() {
        if (this.estaVacia()) return null;
        const dato = this.tope.dato;
        this.tope = this.tope.siguiente;
        this.tamaño--;
        return dato;
    }

    /* O(1) */
    verTope() {
        return this.estaVacia() ? null : this.tope.dato;
    }

    estaVacia() {
        return this.tamaño === 0;
    }
}

module.exports = { Pila };
