const { Nodo } = require("./Nodo");

/* Lista enlazada: guarda el historial de atenciones de una mascota en orden (secuencial). */
class ListaEnlazada {
    constructor() {
        this.cabeza = null; /* primer nodo */
        this.cola = null;   /* último nodo */
        this.tamaño = 0;
    }

    /* O(1): usa la cola para conectar directamente el nuevo nodo. */
    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);
        if (this.cabeza === null) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }
        this.tamaño++;
    }

    /* O(1): el nuevo nodo apunta al que antes era el primero. */
    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = this.cabeza;
        this.cabeza = nuevoNodo;
        if (this.cola === null) this.cola = nuevoNodo;
        this.tamaño++;
    }

    /* O(n): hay que recorrer hasta el penúltimo nodo. Lo usa el Editor para deshacer. */
    eliminarUltimo() {
        if (this.cabeza === null) return null;
        const dato = this.cola.dato;
        if (this.cabeza === this.cola) {
            this.cabeza = null;
            this.cola = null;
        } else {
            let actual = this.cabeza;
            while (actual.siguiente !== this.cola) actual = actual.siguiente;
            actual.siguiente = null;
            this.cola = actual;
        }
        this.tamaño--;
        return dato;
    }

    /* O(n): recorre desde la cabeza hasta encontrar null. */
    aArreglo() {
        const datos = [];
        let actual = this.cabeza;
        while (actual !== null) {
            datos.push(actual.dato);
            actual = actual.siguiente;
        }
        return datos;
    }
}

module.exports = { ListaEnlazada };
