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

## Mini reto 2 – v0.2: simulación de una mañana en Patitas

En `src/simulacion.js` las mascotas llegan a la sala de espera (cola), se atienden en orden de llegada y cada atención terminada se registra en su historial **a través del `Editor`**.

**Error simulado:** la atención de Max se registró en el historial de Lola. El sistema comparó la última atención de Lola con la mascota realmente atendida, detectó el error, usó `editor.deshacer()` (sacó la acción de la pila y eliminó el último nodo del historial de Lola) y registró la atención en Max.

**Validación de seguridad:** al llamar al siguiente con la sala vacía, `llamarSiguiente()` muestra un aviso y devuelve `null` en lugar de fallar.

### Estructuras del motor

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
|---|---|---|---|
| Nodo | — (bloque base) | Guarda un dato y la referencia al siguiente | Crear: O(1) |
| Lista enlazada (`ListaEnlazada`) | Secuencial | Historial clínico de cada mascota en orden cronológico | `agregarAlFinal` O(1), `agregarAlInicio` O(1), `eliminarUltimo` O(n), recorrer O(n) |
| Cola (`Cola`) | FIFO | Sala de espera: el primero que llega es el primero en ser atendido | `encolar` O(1), `desencolar` O(1), `verFrente` O(1) |
| Pila (`Pila`) | LIFO | Acciones del `Editor`: la última acción es la primera que se deshace | `apilar` O(1), `desapilar` O(1), `verTope` O(1) |
| Editor (`Editor`) | LIFO (usa una pila) | Registra atenciones en el historial y permite deshacer errores | `registrarAtencion` O(1), `deshacer` O(n) por `eliminarUltimo` |

**Conclusión:** cada estructura resuelve un problema distinto: la cola respeta el orden de llegada, la pila permite corregir el último cambio y la lista conserva el historial en secuencia.
