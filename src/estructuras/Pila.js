const { Nodo } = require("./Nodo");

/* Pila (LIFO) construida con nodos.
   Decisión: con nodos, apilar y desapilar son O(1) SIEMPRE (solo se mueve el tope),
   sin copias por redimensionamiento como puede ocurrir en un arreglo; además reutiliza
   la clase Nodo del motor. */
class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    /* O(1) */
    apilar(dato) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = this.tope;
        this.tope = nuevoNodo;
        this.cantidad++;
    }

    /* O(1). Devuelve null si está vacía. */
    desapilar() {
        if (this.estaVacia()) return null;
        const dato = this.tope.dato;
        this.tope = this.tope.siguiente;
        this.cantidad--;
        return dato;
    }

    /* O(1) */
    verTope() {
        return this.estaVacia() ? null : this.tope.dato;
    }

    /* O(1) */
    estaVacia() {
        return this.cantidad === 0;
    }

    /* O(1) */
    tamanio() {
        return this.cantidad;
    }

    /* O(n): solo para mostrar el estado (del tope hacia abajo). */
    aArreglo() {
        const datos = [];
        let actual = this.tope;
        while (actual !== null) {
            datos.push(actual.dato);
            actual = actual.siguiente;
        }
        return datos;
    }
}

module.exports = { Pila };
