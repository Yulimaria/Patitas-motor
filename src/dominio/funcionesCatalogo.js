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

/* ---------- MiniReto 10 ---------- */

/* Devuelve el servicio con ese nombre o null. Se detiene en cuanto lo encuentra. */
function buscarServicio(categoria, nombre) {
    for (const s of categoria.servicios) {
        if (s.nombre === nombre) return s;                 /* caso base: encontrado */
    }
    for (const sub of categoria.subcategorias) {
        const encontrado = buscarServicio(sub, nombre);    /* reducción */
        if (encontrado !== null) return encontrado;        /* corta apenas lo encuentra */
    }
    return null;                                           /* caso base: no está en esta rama */
}

/* Devuelve la ruta completa hasta el servicio, o null si no existe. */
function rutaDeServicio(categoria, nombre) {
    for (const s of categoria.servicios) {
        if (s.nombre === nombre) return [categoria.nombre, s.nombre];
    }
    for (const sub of categoria.subcategorias) {
        const ruta = rutaDeServicio(sub, nombre);
        if (ruta !== null) return [categoria.nombre, ...ruta]; /* combinación: antepone esta categoría */
    }
    return null;
}

/* Suma recursiva SIN descuento. */
function sumaServicios(categoria) {
    let total = categoria.servicios.reduce((s, x) => s + x.precio, 0);
    for (const sub of categoria.subcategorias) total += sumaServicios(sub);
    return total;
}

/* Precio de paquete: suma todo y aplica el 10 % UNA sola vez, al final. */
function precioPaquete(categoria, descuento = 0.10) {
    return Math.round(sumaServicios(categoria) * (1 - descuento));
}

/* Todos los servicios con precio entre min y max (incluidos), en cualquier nivel. */
function serviciosEnRango(categoria, min, max) {
    const resultado = categoria.servicios.filter((s) => s.precio >= min && s.precio <= max);
    for (const sub of categoria.subcategorias) {
        resultado.push(...serviciosEnRango(sub, min, max));
    }
    return resultado;
}

module.exports = {
    contarServicios, listarCatalogo, profundidad, formatoPrecio,
    buscarServicio, rutaDeServicio, sumaServicios, precioPaquete, serviciosEnRango,
};
