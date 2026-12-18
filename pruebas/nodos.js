const { Nodo } = require("../src/estructuras/Nodo"); /* importamos la clase nodo y el arreglo Blue desde el archivo Nodo.js */

const atencion1 = {
    motivo: "vacunacion",
    fecha: "2026-02-02",
    veterinario: "dra.Rios",
    costo: 85000
};
const atencion2 = {
    motivo: "control de peso",
    fecha: "2026-03-15",
    veterinario: "Dr. Gomez",
    costo: 40000

};
/* aca creeamos las propiedades del objeto*/

const atencion3 = {
    motivo: "Limpieza dental",
    fecha: "2026-05-20",
    veterinario: "Dra. Ríos",
    costo: 150000
};

/* creamos los nodos con la información de las atenciones */
/* Creamos los tres nodos */
const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

/* De esta manera, cada nodo recibe un objeto del arreglo. */

/*Aca enlazo los nodos para formar la lista enlazada */

/* el último nodo apunta a null, indicando el final de la lista. */
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;
nodo3.siguiente = null;
const cabeza = nodo1; /* la cabeza de la lista enlazada es el primer nodo. */

while (cabeza !== null){
    console.log(cabeza.dato);
    break
}

let actual = cabeza;
let total = 0;

while(actual !== null){
    total = total + actual.dato.costo;

    actual = actual.siguiente;
}

console.log("total de gastos:", total);