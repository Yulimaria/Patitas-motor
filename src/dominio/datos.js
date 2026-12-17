/* Llegadas de la mañana en Patitas (hora, duración en minutos, costo y prioridad). */
const llegadasManiana = [
    { mascota: "Lola",  llegada: "08:00", motivo: "Revisión general",          duracion: 20, costo: 60000,  urgente: false },
    { mascota: "Max",   llegada: "08:05", motivo: "Vacuna antirrábica",        duracion: 15, costo: 70000,  urgente: false },
    { mascota: "Toby",  llegada: "08:10", motivo: "Ingesta de objeto extraño", duracion: 25, costo: 120000, urgente: true  },
    { mascota: "Mía",   llegada: "08:15", motivo: "Corte de uñas",             duracion: 10, costo: 20000,  urgente: false },
    { mascota: "Rocky", llegada: "08:30", motivo: "Herida en la pata",         duracion: 20, costo: 90000,  urgente: true  },
    { mascota: "Nala",  llegada: "08:40", motivo: "Control de peso",           duracion: 15, costo: 40000,  urgente: false },
];

const mascotas = [
    { nombre: "Lola",  especie: "Gata",  tutor: "Ana" },
    { nombre: "Max",   especie: "Perro", tutor: "Carlos" },
    { nombre: "Toby",  especie: "Perro", tutor: "Lucía" },
    { nombre: "Mía",   especie: "Gata",  tutor: "Pedro" },
    { nombre: "Rocky", especie: "Perro", tutor: "Sofía" },
    { nombre: "Nala",  especie: "Gata",  tutor: "Julián" },
];

/* Atenciones anteriores (historial previo). */
const historialPrevio = {
    Lola: [
        { motivo: "Vacunación",      fecha: "2026-02-02", veterinario: "Dra. Ríos", costo: 85000 },
        { motivo: "Control de peso", fecha: "2026-03-15", veterinario: "Dr. Gómez", costo: 40000 },
        { motivo: "Limpieza dental", fecha: "2026-05-20", veterinario: "Dra. Ríos", costo: 150000 },
    ],
    Toby: [
        { motivo: "Desparasitación", fecha: "2026-04-10", veterinario: "Dr. Gómez", costo: 35000 },
        { motivo: "Vacuna múltiple", fecha: "2026-07-01", veterinario: "Dra. Ríos", costo: 75000 },
    ],
    Mía: [
        { motivo: "Esterilización",  fecha: "2026-06-12", veterinario: "Dra. Ríos", costo: 250000 },
    ],
};

module.exports = { llegadasManiana, mascotas, historialPrevio };
