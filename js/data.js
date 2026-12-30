/**
 * Archivo de configuración de datos para "Casa y Bar".
 */

export const menuData = {
    // ==========================================
    // 1. INFORMACIÓN GENERAL DEL RESTAURANTE
    // ==========================================
    infoBase: {
        precioMenu: 10990, // Solo el número: el sitio agrega "$" y el punto
        whatsapp: "+56963045539",
        horario: {
            dias: [1, 2, 3, 4, 5], // 0 = domingo, 1 = lunes … 6 = sábado
            abre: "12:30", // Siempre HH:MM en 24 horas, con cero inicial (09:00)
            cierra: "16:00",
            // Feriados nacionales que caen de lunes a viernes. Renovar la lista cada año.
            fechasCerradas: [
                "2027-01-01", // Año Nuevo
                "2027-03-26", // Viernes Santo
                "2027-05-21", // Glorias Navales
                "2027-06-21", // Pueblos Indígenas
                "2027-06-28", // San Pedro y San Pablo
                "2027-07-16", // Virgen del Carmen
                "2027-09-17", // Feriado adicional de Fiestas Patrias
                "2027-10-11", // Encuentro de Dos Mundos
                "2027-11-01", // Todos los Santos
                "2027-12-08"  // Inmaculada Concepción
            ]
        },
        direccion: {
            lugar: "Cantagallo",
            calle: "Av. Las Condes 12251, Local 75",
            comuna: "Las Condes"
        }
    },

    // ==========================================
    // 2. CATEGORÍAS DEL MENÚ
    // ¿Se agotó algo? Cambiar "disponible: true" por "disponible: false".
    // Cada paso necesita al menos una opción disponible para completar el pedido.
    // ==========================================
    
    entradas: [
        { nombre: "Sopa del día", disponible: true },
        { nombre: "Ensalada mixta", disponible: true }
    ],

    fondos: {
        bases: [
            { nombre: "Arroz", disponible: true },
            { nombre: "Puré de papas", disponible: true },
            { nombre: "Verduras salteadas", disponible: true },
            { nombre: "Papas fritas", disponible: true },
            { nombre: "Pasta", disponible: true }
        ],
        
        proteinas: [
            { nombre: "Pollo al horno finas hierbas", disponible: true },
            { nombre: "Lomo de cerdo a la mostaza", disponible: true }
        ],
        
        especiales: [
            {
                id: "esp-01",
                disponible: true,
                nombre: "Pastel de Choclo Casero",
                descripcion: "Clásico pastel de choclo con pino de vacuno, trozo de pollo, aceituna y huevo duro.",
                ingredientes: [
                    "Choclo pastelero",
                    "Pino de carne",
                    "Pollo",
                    "Huevo",
                    "Aceitunas"
                ],
                imagenUrl: "/images/pastel-de-choclo.webp" // Foto referencial. Con "" se muestra un ícono
            },
            {
                id: "esp-02",
                disponible: true,
                nombre: "Cazuela de Ave",
                descripcion: "Tradicional cazuela chilena con pollo tierno, zapallo, papa y porotos verdes.",
                ingredientes: [
                    "Pollo",
                    "Papa",
                    "Zapallo",
                    "Choclo",
                    "Porotos verdes"
                ],
                imagenUrl: "/images/cazuela-de-ave.webp" // Foto referencial
            }
        ],
        
        vegetariano: [
            { nombre: "Fetuchini al pesto", disponible: true }
        ]
    },

    postres: [
        { nombre: "Flan casero", disponible: true },
        { nombre: "Fruta de la estación", disponible: true }
    ],

    jugos: [
        { nombre: "Jugo natural de frutilla", disponible: true },
        { nombre: "Jugo natural de piña", disponible: true }
    ]
};
