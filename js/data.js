/**
 * Archivo de configuración de datos para "Casa y Bar".
 */

export const menuData = {
    // ==========================================
    // 1. INFORMACIÓN GENERAL DEL RESTAURANTE
    // ==========================================
    infoBase: {
        precioMenuCompleto: "$10.990",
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
    // ==========================================
    
    entradas: [
        "Sopa del día",
        "Ensalada mixta"
    ],

    fondos: {
        bases: [
            "Arroz",
            "Puré de papas",
            "Verduras salteadas",
            "Papas fritas",
            "Pasta"
        ],
        
        proteinas: [
            "Pollo al horno finas hierbas",
            "Lomo de cerdo a la mostaza"
        ],
        
        especiales: [
            {
                id: "esp-01",
                nombre: "Pastel de Choclo Casero",
                descripcion: "Clásico pastel de choclo con pino de vacuno, trozo de pollo, aceituna y huevo duro.",
                ingredientes: [
                    "Choclo pastelero",
                    "Pino de carne",
                    "Pollo",
                    "Huevo",
                    "Aceitunas"
                ],
                imagenUrl: "" // Sin foto aún: se muestra un ícono
            },
            {
                id: "esp-02",
                nombre: "Cazuela de Ave",
                descripcion: "Tradicional cazuela chilena con pollo tierno, zapallo, papa y porotos verdes.",
                ingredientes: [
                    "Pollo",
                    "Papa",
                    "Zapallo",
                    "Choclo",
                    "Porotos verdes"
                ],
                imagenUrl: ""
            }
        ],
        
        vegetariano: [
            "Fetuchini al pesto"
        ]
    },

    postres: [
        "Flan casero",
        "Fruta de la estación"
    ],

    jugos: [
        "Jugo natural de frutilla",
        "Jugo natural de piña"
    ]
};