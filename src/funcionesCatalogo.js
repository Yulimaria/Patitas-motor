/* Funciones recursivas sobre el catálogo.
   Patrón: caso base (categoría sin subcategorías), reducción (llamar sobre cada subcategoría)
   y combinación (juntar el resultado propio con el de las subcategorías). */

const formatoPrecio = (n) => "$" + n.toLocaleString("es-CO");

/* Cuenta los servicios de la categoría y de todas sus subcategorías. */
function contarServicios(categoria) {
    let total = categoria.servicios.length;               /* caso base: sus propios servicios */
    for (const sub of categoria.subcategorias) {
        total += contarServicios(sub);                     /* reducción + combinación (suma) */
    }
    return total;
}

/* Imprime el catálogo con sangría según el nivel. */
function listarCatalogo(categoria, nivel = 0) {
    const sangria = "  ".repeat(nivel);
    console.log(`${sangria}📁 ${categoria.nombre}`);
    for (const s of categoria.servicios) {
        console.log(`${sangria}  • ${s.nombre} – ${formatoPrecio(s.precio)}`);
    }
    for (const sub of categoria.subcategorias) {
        listarCatalogo(sub, nivel + 1);                    /* reducción: un nivel más profundo */
    }
}

/* Cuántos niveles de categorías tiene el catálogo (la raíz cuenta como 1). */
function profundidad(categoria) {
    let maxHijos = 0;                                      /* caso base: sin subcategorías → 1 */
    for (const sub of categoria.subcategorias) {
        maxHijos = Math.max(maxHijos, profundidad(sub));   /* reducción */
    }
    return 1 + maxHijos;                                   /* combinación: 1 + la rama más profunda */
}

module.exports = { contarServicios, listarCatalogo, profundidad, formatoPrecio };
