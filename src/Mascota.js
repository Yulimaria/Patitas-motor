const { ListaEnlazada } = require("./ListaEnlazada");

/* Cada mascota tiene su historial clínico como lista enlazada. */
class Mascota {
    constructor(nombre, especie, tutor) {
        this.nombre = nombre;
        this.especie = especie;
        this.tutor = tutor;
        this.historial = new ListaEnlazada();
    }
}

module.exports = { Mascota };
