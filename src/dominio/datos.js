/* Mañana del sábado (MiniReto 6): cada atención dura 20 minutos y hay un solo consultorio. */
const llegadasManiana = [
    { mascota: "Toby",  llegada: "08:00", motivo: "Control de vacunas",      duracion: 20, costo: 45000,  urgente: false },
    { mascota: "Max",   llegada: "08:05", motivo: "Revisión de piel",        duracion: 20, costo: 60000,  urgente: false },
    { mascota: "Luna",  llegada: "08:10", motivo: "Intoxicación",            duracion: 20, costo: 150000, urgente: true  },
    { mascota: "Simón", llegada: "08:20", motivo: "Corte de uñas",           duracion: 20, costo: 20000,  urgente: false },
    { mascota: "Kira",  llegada: "08:25", motivo: "Herida en pata",          duracion: 20, costo: 90000,  urgente: true  },
    { mascota: "Nala",  llegada: "08:40", motivo: "Desparasitación",         duracion: 20, costo: 35000,  urgente: false },
    { mascota: "Rocky", llegada: "09:00", motivo: "Dificultad para respirar", duracion: 20, costo: 180000, urgente: true  },
];

const mascotas = [
    { nombre: "Lola",  especie: "Gata",  tutor: "Ana" },
    { nombre: "Mía",   especie: "Gata",  tutor: "Pedro" },
    { nombre: "Toby",  especie: "Perro", tutor: "Lucía" },
    { nombre: "Max",   especie: "Perro", tutor: "Carlos" },
    { nombre: "Luna",  especie: "Gata",  tutor: "Valentina" },
    { nombre: "Simón", especie: "Gato",  tutor: "Andrés" },
    { nombre: "Kira",  especie: "Perra", tutor: "Daniela" },
    { nombre: "Nala",  especie: "Gata",  tutor: "Julián" },
    { nombre: "Rocky", especie: "Perro", tutor: "Sofía" },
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
