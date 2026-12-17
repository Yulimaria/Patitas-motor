/* Pruebas finales: al menos un caso normal y uno borde por estructura. node pruebas/todo.js */
const { Nodo } = require("../src/estructuras/Nodo");
const { ListaEnlazada } = require("../src/estructuras/ListaEnlazada");
const { Cola } = require("../src/estructuras/Cola");
const { Pila } = require("../src/estructuras/Pila");
const { RegistroClinico } = require("../src/dominio/RegistroClinico");
const { Recepcion } = require("../src/dominio/Recepcion");
const { Editor } = require("../src/dominio/Editor");
const { catalogo } = require("../src/dominio/catalogo");
const cat = require("../src/dominio/funcionesCatalogo");
const { simularManiana } = require("../src/simulacion");

let ok = 0, fallas = 0;
function prueba(nombre, condicion) {
    let resultado;
    try { resultado = condicion(); } catch (e) { resultado = false; }
    if (resultado) ok++; else fallas++;
    console.log(`${resultado ? "OK   " : "FALLA"} ${nombre}`);
}
/* Silencia los avisos de consola de los casos borde */
const silencio = (fn) => { const log = console.log; console.log = () => {}; try { return fn(); } finally { console.log = log; } };

console.log("— Nodo");
prueba("normal: guarda el dato y siguiente es null", () => { const n = new Nodo(5); return n.dato === 5 && n.siguiente === null; });
prueba("borde: puede guardar null como dato", () => new Nodo(null).dato === null);

console.log("— ListaEnlazada");
const l = new ListaEnlazada();
[{ m: "A", costo: 10 }, { m: "B", costo: 20 }, { m: "C", costo: 30 }].forEach((d) => l.agregarAlFinal(d));
prueba("normal: agregar al final conserva el orden", () => l.aArreglo().map((d) => d.m).join("") === "ABC");
prueba("normal: costo total iterativo = recursivo", () => l.costoTotal() === 60 && l.costoTotalRecursivo() === 60);
prueba("normal: eliminar del medio", () => l.eliminar((d) => d.m === "B").indice === 1 && l.aArreglo().map((d) => d.m).join("") === "AC");
prueba("normal: eliminar la cola actualiza la cola", () => { l.eliminar((d) => d.m === "C"); return l.cola.dato.m === "A" && l.tamanio() === 1; });
prueba("borde: eliminar algo que no existe devuelve null", () => l.eliminar((d) => d.m === "Z") === null);
prueba("borde: lista vacía tiene tamaño 0 y buscar da null", () => { const v = new ListaEnlazada(); return v.tamanio() === 0 && v.tamanioRecursivo() === 0 && v.buscar(() => true) === null && v.cabeza === null; });
prueba("borde: eliminar el único nodo deja cabeza y cola en null", () => { l.eliminar(() => true); return l.cabeza === null && l.cola === null; });

console.log("— Cola");
const c = new Cola(); c.encolar(1); c.encolar(2); c.encolar(3);
prueba("normal: FIFO", () => c.desencolar() === 1 && c.verFrente() === 2 && c.tamanio() === 2);
prueba("borde: desencolar vacía devuelve null", () => { const v = new Cola(); return v.desencolar() === null && v.verFrente() === null && v.estaVacia(); });
prueba("borde: tras vaciarla se puede volver a usar", () => { c.desencolar(); c.desencolar(); c.encolar(9); return c.verFrente() === 9 && c.tamanio() === 1; });

console.log("— Pila");
const p = new Pila(); p.apilar("a"); p.apilar("b");
prueba("normal: LIFO", () => p.verTope() === "b" && p.desapilar() === "b" && p.tamanio() === 1);
prueba("borde: desapilar vacía devuelve null", () => { const v = new Pila(); return v.desapilar() === null && v.verTope() === null && v.estaVacia(); });

console.log("— RegistroClinico");
const r = new RegistroClinico(); r.registrarMascota("Lola", "Gata", "Ana");
prueba("normal: agrega atención al historial", () => { r.agregarAtencion("Lola", { motivo: "X", costo: 1 }); return r.historial("Lola").tamanio() === 1; });
prueba("borde: mascota no registrada lanza error controlado", () => { try { r.historial("Nadie"); return false; } catch (e) { return e.message.includes("no está registrada"); } });

console.log("— Recepcion");
const rec = new Recepcion();
rec.registrarLlegada({ mascota: "G1", urgente: false }); rec.registrarLlegada({ mascota: "U1", urgente: true }); rec.registrarLlegada({ mascota: "G2", urgente: false });
prueba("normal: urgencias primero y luego generales en orden", () => ["U1", "G1", "G2"].every((n) => rec.llamarSiguiente().mascota === n));
prueba("borde: sala vacía devuelve null sin fallar", () => silencio(() => rec.llamarSiguiente()) === null);
prueba("normal: simulación respeta 'solo se atiende a quien ya llegó'", () => {
    const { reporte } = simularManiana([
        { mascota: "G", llegada: "08:00", duracion: 10, urgente: false },
        { mascota: "U", llegada: "08:05", duracion: 10, urgente: true },
    ], { mostrar: false });
    return reporte[0].mascota === "G" && reporte[1].mascota === "U" && reporte[1].espera === 5;
});

console.log("— Editor");
const reg = new RegistroClinico(); reg.registrarMascota("Lola", "Gata", "Ana");
const ed = new Editor(reg);
const h = () => reg.historial("Lola").aArreglo().map((a) => a.motivo).join("");
ed.agregar("Lola", { motivo: "A", costo: 1 }); ed.agregar("Lola", { motivo: "B", costo: 1 });
prueba("normal: eliminar y deshacer restaura la posición", () => { ed.eliminar("Lola", (a) => a.motivo === "A"); ed.deshacer(); return h() === "AB"; });
prueba("normal: rehacer vuelve a aplicar", () => { ed.rehacer(); return h() === "B"; });
prueba("borde: acción nueva vacía rehacer", () => { ed.deshacer(); ed.agregar("Lola", { motivo: "C", costo: 1 }); return silencio(() => ed.rehacer()) === null && h() === "ABC"; });
prueba("borde: deshacer sin acciones no falla", () => { const e2 = new Editor(reg); return silencio(() => e2.deshacer()) === null; });

console.log("— Catálogo");
prueba("normal: contar y profundidad", () => cat.contarServicios(catalogo) === 15 && cat.profundidad(catalogo) === 3);
prueba("normal: ruta del servicio más profundo", () => cat.rutaDeServicio(catalogo, "Gata").join(">") === "Patitas>Cirugías>Esterilización>Gata");
prueba("normal: paquete aplica 10 % una sola vez", () => cat.precioPaquete(catalogo.subcategorias.find((x) => x.nombre === "Cirugías")) === 1818000);
prueba("borde: servicio inexistente da null", () => cat.buscarServicio(catalogo, "Acupuntura") === null && cat.rutaDeServicio(catalogo, "Acupuntura") === null);
prueba("borde: categoría sin subcategorías tiene profundidad 1", () => cat.profundidad({ nombre: "X", servicios: [], subcategorias: [] }) === 1);
prueba("borde: rango sin resultados devuelve []", () => cat.serviciosEnRango(catalogo, 5000000, 6000000).length === 0);

console.log(`\nResultado: ${ok} OK, ${fallas} FALLA`);
process.exitCode = fallas > 0 ? 1 : 0;
