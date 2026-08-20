/**
 * Archivo de configuración de datos para "Casa y Bar".
 */

export const menuData = {
    // ==========================================
    // 1. INFORMACIÓN GENERAL DEL RESTAURANTE
    // ==========================================
    infoBase: {
        precioMenuCompleto: "$10.990",
        incluye: [
            "Entrada",
            "Plato de Fondo",
            "Postre",
            "Jugo natural"
        ],
        horario: "12:30 PM a 4:00 PM",
        direccion: "Cantagallo - Av. Las Condes 12251, Local 75",
        whatsapp: "+56963045539"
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
                imagenUrl: "/images/especiales/pastel-choclo.jpg"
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
                imagenUrl: "/images/especiales/cazuela.jpg"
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