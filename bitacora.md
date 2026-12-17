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

## MiniReto 6 – Urgencias primero

`src/Recepcion.js` tiene dos colas FIFO: `urgencias` y `generales`. `llamarSiguiente()` atiende primero las urgencias y, solo si no hay, las generales.

### Datos de la mañana

| Mascota | Llega | Tipo | Duración |
|---|---|---|---|
| Lola | 08:00 | General | 20 min |
| Max | 08:05 | General | 15 min |
| Toby | 08:10 | Urgencia | 25 min |
| Mía | 08:15 | General | 10 min |
| Rocky | 08:30 | Urgencia | 20 min |
| Nala | 08:40 | General | 15 min |

### Cálculo manual (antes de programar)

Regla: solo se puede atender a quien ya llegó.

1. **08:00** – Solo ha llegado Lola → se atiende de 08:00 a 08:20. Espera 0.
2. **08:20** – En sala: Max (G), Toby (U), Mía (G). Urgencia primero → **Toby** 08:20–08:45. Espera 10.
3. **08:45** – En sala: Max, Mía, Rocky (U, llegó 08:30), Nala (G, 08:40) → **Rocky** 08:45–09:05. Espera 15.
4. **09:05** – Sin urgencias. Generales en orden de llegada → **Max** 09:05–09:20. Espera 60.
5. **09:20** – **Mía** 09:20–09:30. Espera 65.
6. **09:30** – **Nala** 09:30–09:45. Espera 50.

- Promedio urgencias: (10 + 15) / 2 = **12,5 min**
- Promedio generales: (0 + 60 + 65 + 50) / 4 = **43,75 min**

### Comparación con el programa

`node src/simulacion.js` dio el mismo orden (Lola, Toby, Rocky, Max, Mía, Nala), las mismas horas y los mismos promedios (12,50 y 43,75). **Coinciden**, por lo que no hubo error que documentar.

Observación: aunque Lola es "general", se atiende primero porque a las 08:00 es la única que ha llegado; la prioridad solo actúa entre mascotas que ya están en la sala.
