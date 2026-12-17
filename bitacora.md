**Experimento: pérdida de un enlace en una lista enlazada**

Inicialmente, los tres nodos estaban conectados en orden cronológico: Nodo 1 → Nodo 2 → Nodo 3 → null.

Después asigné `null` a la propiedad `siguiente` del primer nodo.

Como resultado, el recorrido comenzó en el primer nodo, imprimió la atención de vacunación y terminó porque encontró `null`.

Los nodos 2 y 3 continuaron existiendo, pero dejaron de ser accesibles desde la cabeza de la lista.

**Conclusión:** las referencias son fundamentales en una lista enlazada porque permiten conectar y recorrer los nodos.

Lista enlazada de Lola
cabeza

Nodo 1                    Nodo2                   Nodo 3

Vacunación                control de peso        Limpieza dental

siguiente                 siguiente              siguiente
Nodo 2                    Nodo3                  null

---

## MiniReto 4 – Patitas v0.1: historiales completos

Los historiales digitalizados están en `src/dominio/datos.js` y se cargan en el `RegistroClinico` (un mapa nombre → lista enlazada). Prueba: `node pruebas/registro.js`.

### Reporte (recorriendo cada lista)

| Mascota | Atenciones | Costo total | Última atención |
|---|---|---|---|
| Lola (gata) | 3 | $275.000 | 20/05 Limpieza dental |
| Toby (perro) | 3 | $265.000 | 05/04 Vacunación anual |
| Mía (gata) | 2 | $280.000 | 25/02 Control posquirúrgico |
| **Total** | **8** | **$820.000** | |

El control posquirúrgico de Mía cuesta $0 y la suma lo trata como un número más; la lista no necesita un caso especial.

### Lista enlazada vs arreglo

| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar atención al final | O(1) con `cola` | O(1) amortizado (`push`) |
| Agregar al inicio | O(1) | O(n) (`unshift` mueve todo) |
| Ver la atención número k | O(k): hay que recorrer | O(1): acceso por índice |
| Recorrer para el reporte | O(n) | O(n) |
| Eliminar del medio | O(n) para encontrarla, O(1) para desenlazar | O(n) porque desplaza los elementos |

Ambas dan el mismo costo total de Toby ($265.000). Para un historial, que casi siempre crece al final y se recorre completo, la lista enlazada es suficiente; el arreglo gana solo cuando se necesita saltar a una posición concreta.

---

## MiniReto 6 – Urgencias primero

`src/Recepcion.js` tiene dos colas FIFO: `urgencias` y `generales`. `llamarSiguiente()` atiende primero las urgencias y, solo si no hay, las generales.

### Datos de la mañana (sábado)

Cada atención dura 20 minutos y hay un solo consultorio. Política: urgencias antes que generales; dentro de cada tipo, orden de llegada.

| Hora | Mascota | Tipo | Motivo |
|---|---|---|---|
| 8:00 | Toby | General | Control de vacunas |
| 8:05 | Max | General | Revisión de piel |
| 8:10 | Luna | Urgencia | Intoxicación |
| 8:20 | Simón | General | Corte de uñas |
| 8:25 | Kira | Urgencia | Herida en pata |
| 8:40 | Nala | General | Desparasitación |
| 9:00 | Rocky | Urgencia | Dificultad para respirar |

### Cálculo manual (antes de programar)

Regla: solo se puede atender a quien ya llegó.

| # | Consultorio libre | En sala en ese momento | Se atiende | Inicio–fin | Espera |
|---|---|---|---|---|---|
| 1 | 8:00 | Toby | **Toby** (única que ha llegado) | 8:00–8:20 | 0 |
| 2 | 8:20 | Max (G), Luna (U), Simón (G) | **Luna** (urgencia) | 8:20–8:40 | 10 |
| 3 | 8:40 | Max, Simón, Kira (U), Nala (G) | **Kira** (urgencia) | 8:40–9:00 | 15 |
| 4 | 9:00 | Max, Simón, Nala, Rocky (U, llega justo a las 9:00) | **Rocky** (urgencia) | 9:00–9:20 | 0 |
| 5 | 9:20 | Max, Simón, Nala | **Max** (general más antigua) | 9:20–9:40 | 75 |
| 6 | 9:40 | Simón, Nala | **Simón** | 9:40–10:00 | 80 |
| 7 | 10:00 | Nala | **Nala** | 10:00–10:20 | 80 |

- Promedio urgencias: (10 + 15 + 0) / 3 = **8,33 min**
- Promedio generales: (0 + 75 + 80 + 80) / 4 = **58,75 min**

### Comparación con el programa

`node src/simulacion.js` dio el mismo orden (Toby, Luna, Kira, Rocky, Max, Simón, Nala), las mismas horas y los mismos promedios (8,33 y 58,75). **Coinciden**, por lo que no hubo error que documentar.

Observaciones:
- Toby es "general", pero se atiende primero porque a las 8:00 es el único que ha llegado: la prioridad solo actúa entre mascotas que ya están en la sala.
- Rocky llega a las 9:00, el mismo minuto en que el consultorio queda libre. El programa primero registra las llegadas de ese minuto y luego llama al siguiente, así que Rocky entra sin esperar. Si se llamara antes de registrar la llegada, habría entrado Max: el orden de esos dos pasos importa.
- La política tiene un costo: las consultas generales esperan en promedio 58,75 min, siete veces más que las urgencias.

---

## MiniReto 7 – Deshacer y rehacer

### Pila: ¿nodos o arreglo?
La construí **con nodos** (`src/Pila.js`). Con nodos, `apilar` y `desapilar` solo mueven el `tope`, así que son O(1) siempre; un arreglo es O(1) *amortizado*, porque a veces debe copiarse al crecer. Además reutiliza la clase `Nodo` del motor. `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio` son O(1).

### Editor
`src/Editor.js` envuelve al `RegistroClinico` con `agregar`, `eliminar`, `deshacer` y `rehacer`. Cada acción se guarda como un objeto con `descripcion`, `aplicar()` y `revertir()`:
- **agregar** → revertir = eliminar esa misma atención.
- **eliminar** → guarda la posición; revertir = insertarla de nuevo en esa posición.

Al deshacer, la acción pasa a la pila de rehacer. **Toda acción nueva vacía la pila de rehacer.**

### Prueba de la secuencia (`node pruebas/editor.js`)
Pilas escritas de la base al tope.

| # | Paso | Historial de Lola | Pila deshacer | Pila rehacer |
|---|---|---|---|---|
| 1 | agregar A | A | [+A] | [] |
| 2 | agregar B | A, B | [+A, +B] | [] |
| 3 | eliminar A | B | [+A, +B, −A] | [] |
| 4 | deshacer | A, B | [+A, +B] | [−A] |
| 5 | deshacer | A | [+A] | [−A, +B] |
| 6 | rehacer | A, B | [+A, +B] | [−A] |
| 7 | agregar C | A, B, C | [+A, +B, +C] | [] ← se vació |
| 8 | rehacer | A, B, C | [+A, +B, +C] | [] |

El programa verificó el historial en cada paso (todo **OK**). El último `rehacer` no hace nada porque `agregar C` vació la pila de rehacer: la acción "eliminar A" se perdió, y es lo correcto, porque rehacerla después de C cambiaría una historia que ya no existe.

---

## MiniReto 8 – Patitas v0.2

`src/simulacion.js` ahora usa la recepción con urgencias y registra cada atención terminada **a través del `Editor`** (nunca directo en el registro).

**Error de la recepcionista:** la "Revisión de piel" de Max se registró en Simón. Al terminar la atención el sistema revisa la última atención de esa mascota y, como Simón no era el atendido, lo detecta, hace `editor.deshacer()` y registra la atención en Max. El historial final de Simón solo tiene su "Corte de uñas".

**Validación de seguridad:** `recepcion.llamarSiguiente()` con la sala vacía muestra "La sala de espera está vacía" y devuelve `null`; el programa sigue.

### Estructuras del motor

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
|---|---|---|---|
| `Nodo` | — (pieza base) | Guarda un dato y la referencia al siguiente | crear O(1) |
| `ListaEnlazada` | Secuencial | Historial clínico de cada mascota | `agregarAlFinal` O(1), `agregarAlInicio` O(1), `buscar` O(n), `eliminar` O(n), `insertarEn` O(n), `costoTotal` O(n) |
| `Cola` | FIFO | Colas de la sala de espera | `encolar` O(1), `desencolar` O(1), `verFrente` O(1) |
| `Recepcion` | FIFO con prioridad (2 colas) | Urgencias antes que generales | `registrarLlegada` O(1), `llamarSiguiente` O(1) |
| `Pila` | LIFO | Pilas de deshacer y rehacer | `apilar` O(1), `desapilar` O(1), `verTope` O(1) |
| `Editor` | LIFO (2 pilas) | Corrige registros del historial | `agregar` O(1), `eliminar` O(n), `deshacer`/`rehacer` O(n) en el peor caso (buscan en la lista) |
| `RegistroClinico` | Mapa de listas | Todas las mascotas y sus historiales | `obtener` O(1), `agregarAtencion` O(1) |

---

## MiniReto 9 – El catálogo anidado

El catálogo (`src/catalogo.js`) es un árbol: cada categoría tiene `servicios` y `subcategorias`, que a su vez son categorías. Las funciones están en `src/funcionesCatalogo.js`.

### Diseño antes de programar

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| `contarServicios(cat)` | Categoría sin subcategorías → devuelve `servicios.length` | Llamar `contarServicios` sobre cada subcategoría | Sumar los propios + lo que devuelve cada subcategoría |
| `listarCatalogo(cat, nivel)` | Categoría sin subcategorías → imprime su nombre y sus servicios y termina | Llamar `listarCatalogo(sub, nivel + 1)` | No devuelve valor: el orden de impresión (primero la categoría, luego sus hijas con más sangría) arma el listado |
| `profundidad(cat)` | Categoría sin subcategorías → 1 | Llamar `profundidad` sobre cada subcategoría | 1 + el máximo de las subcategorías |

### Agregar "Oftalmología" sin cambiar código

| Medida | Antes | Después |
|---|---|---|
| `contarServicios(Patitas)` | 14 | **15** |
| `contarServicios(Especializada)` | 2 | **3** |
| `listarCatalogo` | sin Oftalmología | muestra 📁 Oftalmología y su servicio |
| `profundidad(Patitas)` | 3 | 3 (Oftalmología está en el nivel 2, igual que Dermatología) |

Solo se modificó el dato; ninguna función cambió.

### Traza de `contarServicios(Cirugías)` (`node pruebas/catalogo.js`)

| Paso | Pila de llamadas (base → tope) | Qué pasa |
|---|---|---|
| 1 | Cirugías | Cuenta 1 servicio propio |
| 2 | Cirugías > Esterilización | Sin subcategorías (caso base) → devuelve 4 |
| 3 | Cirugías | Acumula 1 + 4 = 5 |
| 4 | Cirugías > Ortopedia | Caso base → devuelve 1 |
| 5 | Cirugías | Acumula 5 + 1 = 6 y devuelve **6** |

La pila nunca pasa de 2 llamadas porque la rama Cirugías tiene 2 niveles.

---

## MiniReto 10 – Rutas y paquetes

Funciones nuevas en `src/funcionesCatalogo.js`; pruebas en `node pruebas/busquedas.js`.

- `buscarServicio`: en cuanto una subcategoría devuelve algo distinto de `null`, hace `return` y no revisa las demás ramas.
- `rutaDeServicio`: al encontrar el servicio devuelve `[categoría, servicio]` y, al volver de cada llamada, antepone el nombre de la categoría.
- `precioPaquete`: separa la suma recursiva (`sumaServicios`) del descuento, que se aplica una sola vez.
- `serviciosEnRango`: filtra los servicios propios y junta los de cada subcategoría.

### Pruebas

| Caso | `buscarServicio` | `rutaDeServicio` |
|---|---|---|
| Primer nivel: "Valoración de ingreso" | $30.000 | ["Patitas", "Valoración de ingreso"] |
| Más profundo: "Gata" | $250.000 | ["Patitas", "Cirugías", "Esterilización", "Gata"] |
| No existe: "Acupuntura" | null | null |

| Caso | `precioPaquete` | `serviciosEnRango` |
|---|---|---|
| Primer nivel | Cirugías: $2.020.000 → **$1.818.000** | 30.000–50.000 → Valoración de ingreso, Consulta general |
| Más profundo | Esterilización: $970.000 → **$873.000** | 200.000–260.000 → Gata, Perro |
| Sin resultados / vacío | Especializada (sin servicios propios): $350.000 → $315.000 | 1.000.000–2.000.000 → [] |

### Error más común: aplicar el descuento en cada llamada

Si `precioPaquete` multiplicara por 0,9 en cada nivel, en Cirugías pasaría esto:

- Esterilización: 970.000 × 0,9 = 873.000
- Ortopedia: 600.000 × 0,9 = 540.000
- Cirugías: (450.000 + 873.000 + 540.000) × 0,9 = 1.863.000 × 0,9 = **1.676.700**

El valor correcto es 2.020.000 × 0,9 = **1.818.000**. La diferencia (141.300) aparece porque los servicios de las subcategorías reciben el descuento dos veces (0,9 × 0,9 = 0,81, es decir, 19 %). Cuanto más profundo está un servicio, más descuento acumula: en todo el catálogo el error da $2.066.580 en vez de $2.466.000. El descuento es una regla del paquete completo, no de cada nivel; por eso se calcula la suma recursiva primero y se descuenta una sola vez al final.

---

## MiniReto 11 – El historial recursivo

Se agregaron a `ListaEnlazada` los métodos `tamanioRecursivo()`, `costoTotalRecursivo()`, `buscarRecursivo(condicion)` e `imprimirAlReves()`. Cada uno usa una función auxiliar que recibe un nodo: caso base `nodo === null`, reducción `nodo.siguiente`.

### ¿Por qué `imprimirAlReves` no necesita arreglos ni pilas?
El auxiliar **primero** se llama con `nodo.siguiente` y **después** imprime su nodo. Cada llamada queda "esperando" en la pila de llamadas de JavaScript hasta que se llega a `null`. Entonces las llamadas terminan en orden inverso (LIFO): la última en entrar (la atención más reciente) es la primera en imprimir. La pila de llamadas hace el trabajo de una pila explícita.

### Recursivo vs iterativo (`node pruebas/recursion.js`)
Con los historiales de Lola (3 atenciones), Toby (3) y Mía (2), las versiones recursiva e iterativa dieron el mismo tamaño, el mismo costo total y la misma búsqueda: **todas OK**.

### Prueba con 100.000 atenciones
`tamanio()` (iterativo) devolvió 100000 sin problema, pero `tamanioRecursivo()` falló con:

```
RangeError: Maximum call stack size exceeded
```

Cada llamada recursiva ocupa un marco en la pila de llamadas mientras espera a la siguiente, así que la memoria es **O(n)**. La pila de Node tiene un tamaño fijo y se llena con unos 10.000–15.000 marcos (el número exacto varía entre ejecuciones). La versión iterativa usa solo una variable `actual`: memoria **O(1)**.

### Complejidad

| Operación | Iterativa: tiempo | Iterativa: memoria | Recursiva: tiempo | Recursiva: memoria |
|---|---|---|---|---|
| tamaño | O(1) (contador `cantidad`) | O(1) | O(n) | O(n) |
| costo total | O(n) | O(1) | O(n) | O(n) |
| buscar | O(n) | O(1) | O(n) | O(n) |
| imprimir al revés | O(n) con una pila o arreglo auxiliar | O(n) | O(n) | O(n) (pila de llamadas) |

### Versión oficial en el motor

| Operación | Oficial | Por qué |
|---|---|---|
| `tamanio()` | Iterativa (contador) | O(1) en tiempo y memoria; la recursiva recorre toda la lista y desborda con listas grandes |
| `costoTotal()` | Iterativa | Mismo tiempo, pero memoria O(1) y no falla con 100.000 atenciones |
| `buscar()` | Iterativa | Igual razón: un historial largo no debe tumbar el sistema |
| `imprimirAlReves()` | Recursiva | Es la más clara y los historiales reales de una mascota son cortos (decenas de atenciones); si creciera mucho, se cambiaría por una versión con `Pila` |

Las versiones recursivas se mantienen en el código con fines didácticos y para comprobar resultados.

---

## MiniReto 12 – Patitas v1.0: cierre

Se organizó `src/` en `estructuras/` (Nodo, ListaEnlazada, Cola, Pila) y `dominio/` (RegistroClinico, Recepcion, Editor, catálogo), se creó `demo.js` con las 5 secciones y `pruebas/todo.js` con 29 pruebas (casos normales y borde): **29 OK, 0 FALLA**. El repositorio se verificó clonándolo desde cero y ejecutando la demostración y las pruebas.

### Resumen de lo construido

| MiniReto | Qué construí | Estructura elegida y por qué |
|---|---|---|
| 1. La consulta cero | Clase `Nodo` y recorrido de una cadena de nodos | Nodo: un dato y una referencia; es la pieza de todo lo demás |
| 2. Historial como lista | `ListaEnlazada` con cabeza y cola | Lista enlazada: insertar al final en O(1) gracias a `cola`, y el historial crece sin tamaño fijo |
| 3. Corregir el historial | Búsqueda, inserción y eliminación seguras | La misma lista: buscar y eliminar devuelven `null` si no encuentran, en lugar de fallar |
| 4. Patitas v0.1 | `RegistroClinico` y reporte | Un mapa de nombre → lista: acceso directo a la mascota y su historial en orden |
| 5. La sala de espera | `Cola` | Cola FIFO: el orden de llegada es justo y encolar/desencolar son O(1) |
| 6. Urgencias primero | `Recepcion` y simulación por tiempo (mañana del sábado: 8,33 min de espera en urgencias y 58,75 en generales) | Dos colas: una prioridad simple sin perder el orden de llegada dentro de cada tipo |
| 7. Deshacer y rehacer | `Pila` y `Editor` | Pila LIFO: lo último que se hizo es lo primero que se deshace |
| 8. Patitas v0.2 | Simulación completa con editor y validación de sala vacía | Integración: cola para atender, pila para corregir, lista para registrar |
| 9. Catálogo anidado | Recursión sobre la jerarquía | Árbol + recursión: el catálogo tiene profundidad variable, y la recursión se adapta sin cambiar código |
| 10. Rutas y paquetes | Búsqueda, ruta, paquete y rango | Recursión con corte temprano; suma separada del descuento |
| 11. Historial recursivo | Versiones recursivas de la lista | Oficiales las iterativas (memoria O(1), no desbordan); recursiva solo `imprimirAlReves` |
| 12. Patitas v1.0 | Demo, carpetas, pruebas, documentación | Producto final organizado y verificable |

**Aprendizaje principal:** cada problema pedía una estructura distinta. El orden de llegada pide una cola, corregir lo último pide una pila, un registro en secuencia pide una lista y una jerarquía pide recursión.
