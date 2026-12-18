/* Demostración final de Patitas v1.0 — ejecutar con: node demo.js */
const { catalogo } = require("./src/dominio/catalogo");
const cat = require("./src/dominio/funcionesCatalogo");
const { simulacionCompleta, imprimirReporte } = require("./src/simulacion");

const titulo = (n, texto) => console.log(`\n${"=".repeat(60)}\n ${n}. ${texto}\n${"=".repeat(60)}`);

/* 1 */
titulo(1, "Catálogo de servicios y su jerarquía");
cat.listarCatalogo(catalogo);
console.log(`\nServicios: ${cat.contarServicios(catalogo)} | Niveles: ${cat.profundidad(catalogo)}`);

/* 2 */
titulo(2, "Simulación de la mañana con urgencias");
const { reporte, recepcion, registro, editor } = simulacionCompleta();
console.log("\nValidación: llamar al siguiente con la sala vacía →");
recepcion.llamarSiguiente();
imprimirReporte(reporte);

/* 3 */
titulo(3, "Corrección con deshacer y rehacer");
const mostrarLola = (paso) =>
    console.log(`${paso.padEnd(40)} Lola: [${registro.historial("Lola").aArreglo().map((a) => a.motivo).join(", ")}]`);
mostrarLola("Estado inicial");
editor.eliminar("Lola", (a) => a.motivo === "Limpieza dental");
mostrarLola("Se elimina 'Limpieza dental' por error");
editor.deshacer();
mostrarLola("deshacer → vuelve a su posición");
editor.rehacer();
mostrarLola("rehacer → se elimina otra vez");
editor.deshacer();
mostrarLola("deshacer → queda corregido");
const { deshacer, rehacer } = editor.estado();
console.log(`\nPila deshacer (${deshacer.length} acciones), tope: ${deshacer[deshacer.length - 1]}`);
console.log(`Pila rehacer (${rehacer.length}): ${rehacer.join(", ")}`);

/* 4 */
titulo(4, "Historiales finales");
registro.imprimirHistoriales(reporte.map((r) => r.mascota));
console.log("\nHistorial de Lola del más reciente al más antiguo (recursivo):");
registro.historial("Lola").imprimirAlReves();

/* 5 */
titulo(5, "Búsqueda de un servicio, su ruta y precio de paquete");
const nombre = "Gata";
const servicio = cat.buscarServicio(catalogo, nombre);
console.log(`Servicio "${nombre}": ${servicio ? cat.formatoPrecio(servicio.precio) : "no existe"}`);
console.log(`Ruta: ${cat.rutaDeServicio(catalogo, nombre).join(" > ")}`);
for (const c of catalogo.subcategorias) {
    console.log(`Paquete ${c.nombre.padEnd(14)} suma ${cat.formatoPrecio(cat.sumaServicios(c)).padEnd(11)} → con 10 %: ${cat.formatoPrecio(cat.precioPaquete(c))}`);
}
console.log(`\nServicios entre $50.000 y $100.000: ${cat.serviciosEnRango(catalogo, 50000, 100000).map((s) => s.nombre).join(", ")}`);
