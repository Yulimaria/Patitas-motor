const { catalogo } = require("../src/dominio/catalogo");
const { contarServicios, listarCatalogo, profundidad } = require("../src/dominio/funcionesCatalogo");

console.log("===== CATÁLOGO =====");
listarCatalogo(catalogo);
console.log(`\nServicios totales: ${contarServicios(catalogo)}`);
console.log(`Profundidad: ${profundidad(catalogo)} niveles`);

const especializada = catalogo.subcategorias.find((c) => c.nombre === "Especializada");
console.log(`Servicios en Especializada: ${contarServicios(especializada)}`);

/* Traza de la pila de llamadas de contarServicios sobre "Cirugías" */
console.log("\n===== TRAZA: contarServicios(Cirugías) =====");
function contarConTraza(categoria, pila = []) {
    pila.push(categoria.nombre);
    console.log(`${"  ".repeat(pila.length - 1)}→ entra ${categoria.nombre}  | pila: [${pila.join(" > ")}]  | propios: ${categoria.servicios.length}`);
    let total = categoria.servicios.length;
    for (const sub of categoria.subcategorias) total += contarConTraza(sub, pila);
    console.log(`${"  ".repeat(pila.length - 1)}← sale ${categoria.nombre} devuelve ${total}`);
    pila.pop();
    return total;
}
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
const total = contarConTraza(cirugias);
console.log(`Resultado: ${total} (función oficial: ${contarServicios(cirugias)})`);
