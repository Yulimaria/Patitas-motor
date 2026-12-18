const { catalogo } = require("../src/dominio/catalogo");
const f = require("../src/dominio/funcionesCatalogo");

const casos = [
    ["primer nivel", "Valoración de ingreso"],
    ["nivel más profundo", "Gata"],
    ["no existe", "Acupuntura"],
];

console.log("===== buscarServicio y rutaDeServicio =====");
for (const [tipo, nombre] of casos) {
    const s = f.buscarServicio(catalogo, nombre);
    const ruta = f.rutaDeServicio(catalogo, nombre);
    console.log(`[${tipo}] "${nombre}" → ${s ? f.formatoPrecio(s.precio) : "null"} | ruta: ${ruta ? JSON.stringify(ruta) : "null"}`);
}

console.log("\n===== precioPaquete =====");
const cat = (n) => (n === "Patitas" ? catalogo : (function b(c) {
    if (c.nombre === n) return c;
    for (const s of c.subcategorias) { const r = b(s); if (r) return r; }
    return null;
})(catalogo));
for (const [tipo, nombre] of [["raíz (todo)", "Patitas"], ["primer nivel", "Cirugías"], ["más profunda", "Esterilización"], ["sin servicios propios", "Especializada"]]) {
    const c = cat(nombre);
    console.log(`[${tipo}] ${nombre}: suma ${f.formatoPrecio(f.sumaServicios(c))} → paquete ${f.formatoPrecio(f.precioPaquete(c))}`);
}

console.log("\n===== serviciosEnRango =====");
for (const [tipo, min, max] of [["incluye primer nivel", 30000, 50000], ["incluye nivel profundo", 200000, 260000], ["ninguno", 1000000, 2000000]]) {
    const r = f.serviciosEnRango(catalogo, min, max).map((s) => `${s.nombre} (${f.formatoPrecio(s.precio)})`);
    console.log(`[${tipo}] ${f.formatoPrecio(min)}–${f.formatoPrecio(max)}: ${r.length ? r.join(", ") : "[]"}`);
}

console.log("\n===== Error común: descuento en cada llamada =====");
function paqueteMal(c) {
    let total = c.servicios.reduce((s, x) => s + x.precio, 0);
    for (const sub of c.subcategorias) total += paqueteMal(sub);
    return Math.round(total * 0.9); /* ❌ descuenta en cada nivel */
}
const cir = cat("Cirugías");
console.log(`Cirugías correcto: ${f.formatoPrecio(f.precioPaquete(cir))} | incorrecto: ${f.formatoPrecio(paqueteMal(cir))}`);
console.log(`Patitas  correcto: ${f.formatoPrecio(f.precioPaquete(catalogo))} | incorrecto: ${f.formatoPrecio(paqueteMal(catalogo))}`);
