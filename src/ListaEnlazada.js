const { Nodo } = require("./Nodo");

/* Lista enlazada: historial de atenciones de una mascota en orden cronológico (secuencial). */
class ListaEnlazada {
    constructor() {
        this.cabeza = null; /* primer nodo */
        this.cola = null;   /* último nodo */
        this.cantidad = 0;
    }

    /* O(1) */
    tamanio() {
        return this.cantidad;
    }

    estaVacia() {
        return this.cantidad === 0;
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
        this.cantidad++;
    }

    /* O(1): el nuevo nodo apunta al que antes era el primero. */
    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = this.cabeza;
        this.cabeza = nuevoNodo;
        if (this.cola === null) this.cola = nuevoNodo;
        this.cantidad++;
    }

    /* O(n): inserta en una posición (0 = inicio). Lo usa el Editor para deshacer una eliminación. */
    insertarEn(indice, dato) {
        if (indice <= 0 || this.cabeza === null) return this.agregarAlInicio(dato);
        if (indice >= this.cantidad) return this.agregarAlFinal(dato);
        let anterior = this.cabeza;
        for (let i = 0; i < indice - 1; i++) anterior = anterior.siguiente;
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = anterior.siguiente;
        anterior.siguiente = nuevoNodo;
        this.cantidad++;
    }

    /* O(n): devuelve el primer dato que cumple la condición, o null. */
    buscar(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) return actual.dato;
            actual = actual.siguiente;
        }
        return null;
    }

    /* O(n): elimina el primer dato que cumple la condición.
       Devuelve { dato, indice } o null si no existe (eliminación segura). */
    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;
        let indice = 0;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                if (anterior === null) this.cabeza = actual.siguiente;
                else anterior.siguiente = actual.siguiente;
                if (actual === this.cola) this.cola = anterior;
                this.cantidad--;
                return { dato: actual.dato, indice };
            }
            anterior = actual;
            actual = actual.siguiente;
            indice++;
        }
        return null;
    }

    /* O(n): suma el costo de todas las atenciones. */
    costoTotal() {
        let total = 0;
        let actual = this.cabeza;
        while (actual !== null) {
            total += actual.dato.costo || 0;
            actual = actual.siguiente;
        }
        return total;
    }

    /* ---------- MiniReto 11: versiones recursivas (cada una usa un auxiliar que recibe un nodo) ---------- */

    /* Tiempo O(n), memoria O(n) por la pila de llamadas. */
    tamanioRecursivo() {
        const contar = (nodo) => (nodo === null ? 0 : 1 + contar(nodo.siguiente));
        return contar(this.cabeza);
    }

    /* Tiempo O(n), memoria O(n). */
    costoTotalRecursivo() {
        const sumar = (nodo) => (nodo === null ? 0 : (nodo.dato.costo || 0) + sumar(nodo.siguiente));
        return sumar(this.cabeza);
    }

    /* Tiempo O(n), memoria O(n). Se detiene en cuanto encuentra. */
    buscarRecursivo(condicion) {
        const buscarDesde = (nodo) => {
            if (nodo === null) return null;
            if (condicion(nodo.dato)) return nodo.dato;
            return buscarDesde(nodo.siguiente);
        };
        return buscarDesde(this.cabeza);
    }

    /* Imprime de la más reciente a la más antigua sin arreglos ni pilas explícitas:
       primero baja hasta el final y luego imprime al ir regresando. */
    imprimirAlReves(formato = (a) => `${a.fecha} | ${a.motivo}`) {
        const imprimirDesde = (nodo) => {
            if (nodo === null) return;
            imprimirDesde(nodo.siguiente);   /* primero los más recientes */
            console.log("  " + formato(nodo.dato));
        };
        imprimirDesde(this.cabeza);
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
