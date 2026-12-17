# Patitas-motor v1.0

Motor de estructuras de datos en JavaScript para **Patitas**, una veterinaria. Maneja la sala de espera con urgencias, el historial clínico de cada mascota, la corrección de registros con deshacer y rehacer, y un catálogo de servicios jerárquico con búsquedas y precios de paquete.

No usa librerías externas: solo Node.js.

## Funcionalidades
- **Recepción con prioridad:** dos colas (urgencias y generales); las urgencias se atienden primero, pero solo entre las mascotas que ya llegaron.
- **Simulación de la mañana:** recorre el tiempo minuto a minuto, registra las llegadas, llama al siguiente cuando el consultorio queda libre y calcula las esperas y su promedio por tipo.
- **Historial clínico:** cada mascota tiene una lista enlazada de atenciones, con versiones iterativas y recursivas.
- **Editor con deshacer y rehacer:** toda modificación del historial queda registrada y se puede revertir.
- **Catálogo anidado:** contar servicios, listar con sangría, profundidad, buscar, ruta completa, precio de paquete (10 % una sola vez) y servicios por rango de precio.
- **Validaciones:** llamar al siguiente con la sala vacía, deshacer o rehacer sin acciones, o buscar algo inexistente no detiene el programa.

## Estructuras implementadas y su uso en Patitas

| Estructura | Principio | Uso en Patitas |
|---|---|---|
| `Nodo` | Pieza base | Guarda un dato y la referencia al siguiente; base de la lista, la cola y la pila |
| `ListaEnlazada` | Secuencial | Historial clínico de cada mascota en orden cronológico |
| `Cola` | FIFO | Sala de espera: el primero que llega es el primero en ser atendido |
| `Pila` | LIFO | Pilas de deshacer y rehacer del editor |
| `Recepcion` | Dos colas FIFO con prioridad | Urgencias antes que consultas generales |
| `RegistroClinico` | Mapa de listas | Todas las mascotas y sus historiales |
| `Editor` | Dos pilas LIFO | Corrige registros con deshacer y rehacer |
| Catálogo | Árbol (recursión) | Categorías y subcategorías de servicios |

## Estructura del proyecto

```
demo.js                     Demostración completa (5 secciones)
src/
  estructuras/
    Nodo.js
    ListaEnlazada.js
    Cola.js
    Pila.js
  dominio/
    RegistroClinico.js
    Recepcion.js
    Editor.js
    catalogo.js             Datos del catálogo
    funcionesCatalogo.js    Funciones recursivas del catálogo
    datos.js                Mascotas, historial previo y llegadas de la mañana
  simulacion.js             Simulación de la mañana con urgencias
pruebas/
  todo.js                   Pruebas finales (OK / FALLA)
  registro.js  editor.js  catalogo.js  busquedas.js  recursion.js  nodos.js
bitacora.md                 Bitácora de los 12 MiniRetos
```

## Cómo ejecutar

Requisito: [Node.js](https://nodejs.org/) 18 o superior.

```bash
git clone https://github.com/Yulimaria/Patitas-motor.git
cd Patitas-motor
node demo.js            # o: npm start
```

Otros comandos:

```bash
node pruebas/todo.js    # pruebas finales (o: npm test)
node src/simulacion.js  # solo la simulación de la mañana
node pruebas/registro.js   # historiales, reporte y lista vs arreglo
node pruebas/editor.js  # secuencia de deshacer/rehacer
node pruebas/recursion.js  # recursivo vs iterativo y prueba de 100.000 atenciones
```

La demostración muestra, en orden: 1) el catálogo y su jerarquía, 2) la simulación de la mañana con urgencias, 3) la corrección con deshacer y rehacer, 4) los historiales finales y 5) la búsqueda de un servicio con su ruta y precio de paquete.

## Operaciones y complejidad

| Estructura | Operación | Tiempo | Memoria extra |
|---|---|---|---|
| ListaEnlazada | `agregarAlFinal`, `agregarAlInicio`, `tamanio` | O(1) | O(1) |
| ListaEnlazada | `buscar`, `eliminar`, `insertarEn`, `costoTotal` | O(n) | O(1) |
| ListaEnlazada | `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves` | O(n) | O(n) |
| Cola | `encolar`, `desencolar`, `verFrente`, `estaVacia`, `tamanio` | O(1) | O(1) |
| Pila | `apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio` | O(1) | O(1) |
| Recepcion | `registrarLlegada`, `llamarSiguiente` | O(1) | O(1) |
| RegistroClinico | `obtener`, `agregarAtencion` | O(1) | O(1) |
| Editor | `agregar` | O(1) | O(1) |
| Editor | `eliminar`, `deshacer`, `rehacer` | O(n) peor caso (buscan en el historial) | O(1) |
| Catálogo | `contarServicios`, `listarCatalogo`, `profundidad`, `precioPaquete`, `serviciosEnRango` | O(s + c) | O(p) |
| Catálogo | `buscarServicio`, `rutaDeServicio` | O(s + c) peor caso, se detiene al encontrar | O(p) |

*n = atenciones del historial; s = servicios; c = categorías; p = profundidad del catálogo (pila de llamadas).*
