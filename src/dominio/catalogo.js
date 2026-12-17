/* Catálogo de servicios de Patitas: una jerarquía de categorías.
   Cada categoría tiene servicios propios y subcategorías (que son categorías). */
const catalogo = {
    nombre: "Patitas",
    servicios: [
        { nombre: "Valoración de ingreso", precio: 30000 },
    ],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 50000 },
                { nombre: "Consulta a domicilio", precio: 80000 },
            ],
            subcategorias: [],
        },
        {
            nombre: "Vacunación",
            servicios: [
                { nombre: "Antirrábica", precio: 70000 },
                { nombre: "Triple felina", precio: 65000 },
                { nombre: "Múltiple canina", precio: 75000 },
            ],
            subcategorias: [],
        },
        {
            nombre: "Cirugías",
            servicios: [
                { nombre: "Extracción de cuerpo extraño", precio: 450000 },
            ],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 250000 },
                        { nombre: "Perra", precio: 320000 },
                        { nombre: "Gato", precio: 180000 },
                        { nombre: "Perro", precio: 220000 },
                    ],
                    subcategorias: [],
                },
                {
                    nombre: "Ortopedia",
                    servicios: [
                        { nombre: "Fractura simple", precio: 600000 },
                    ],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Especializada",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Dermatología",
                    servicios: [{ nombre: "Consulta dermatológica", precio: 90000 }],
                    subcategorias: [],
                },
                {
                    nombre: "Cardiología",
                    servicios: [{ nombre: "Ecocardiograma", precio: 150000 }],
                    subcategorias: [],
                },
                {
                    /* Agregada en el MiniReto 9: las funciones se actualizan sin cambiar código */
                    nombre: "Oftalmología",
                    servicios: [{ nombre: "Examen oftalmológico", precio: 110000 }],
                    subcategorias: [],
                },
            ],
        },
    ],
};

module.exports = { catalogo };
