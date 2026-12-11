// =====================================================================
//  CONFIGURACIÓN DE LA RED
//  Aquí se cambian los textos, las metas y los colores.
//  Después de cambiar algo, vuelve a subir este archivo a GitHub.
// =====================================================================
window.CONFIG = {

  // La liga que te da Google al publicar el "Apps Script" (ver GUIA.md, paso 4).
  // Mientras esté vacía, la página funciona en MODO DE PRUEBA con datos inventados
  // y no se guarda nada de verdad.
  URL_SERVIDOR: "https://script.google.com/macros/s/AKfycbxA75cy9aHrA-TpmJtCG49ib8kvrGwDUiz8h358HowcVP76tO37fZk4x_38roNmGQ0/exec",

  // Nombre de la red, tal como lo verá la gente.
  NOMBRE_RED: "Hermosillenses de Bien con Célida",

  // Frase corta que aparece debajo del nombre en la invitación.
  LEMA: "Una red de amigos y familias que queremos lo mejor para Hermosillo.",

  // Metas
  META_PAREJA: 500,        // personas que debe sumar cada pareja
  META_TOTAL: 25000,       // meta de toda la red

  // Fechas (año-mes-día)
  FECHA_INICIO: "2026-12-10",
  FECHA_LIMITE: "2027-04-30",

  // Color principal: guinda de Morena. Formato #RRGGBB.
  COLOR: "#9f2241",

  // Mensaje que se manda por WhatsApp. {liga} se cambia solo por la liga de la pareja.
  MENSAJE_WHATSAPP:
    "¡Hola! Te invito a sumarte a *Hermosillenses de Bien con Célida*, una red de amigos y familias " +
    "que queremos lo mejor para Hermosillo. Solo toma un minuto 🙌\n\n{liga}",

  // Quién es responsable de los datos (aparece junto al aviso de privacidad).
  RESPONSABLE_DATOS: "el equipo de Hermosillenses de Bien con Célida",

  // Colonias que se sugieren mientras la persona escribe. Si una no está,
  // la persona puede escribirla completa. Se pueden agregar más.
  COLONIAS: [
    "Centro", "Centro Norte", "Centenario", "San Benito", "Pitic", "Lomas Pitic", "Modelo",
    "Olivares", "Balderrama", "Las Quintas", "Valle Grande", "Valle Verde", "Valle Hermoso",
    "Bugambilias", "Villa Satélite", "Café Combate", "Solidaridad", "Altares", "Los Arcos",
    "Palo Verde", "El Choyal", "Jesús García", "Las Minitas", "Insurgentes", "Proyecto Río Sonora",
    "Real del Carmen", "Puerta Real", "Santa Fe", "Casa Blanca", "Raquet Club", "Country Club",
    "Prados del Centenario", "Lomas de Madrid", "Nuevo Hermosillo", "Villa Sonora",
    "Fuentes del Mezquital", "Villa Bonita", "San Ángel", "La Manga", "Miguel Hidalgo",
    "Emiliano Zapata", "4 de Marzo", "López Portillo", "El Sahuaro", "Los Naranjos", "El Llano",
    "Ley 57", "Pueblitos", "Villa de Seris", "Constitución", "Cinco de Mayo", "Las Pilas",
    "Hacienda de la Flor", "Quinta Emilia", "Los Álamos", "La Huerta", "Montecarlo",
    "Misión del Sol", "Villas del Pedregal", "Villa Hermosa", "Santa Isabel", "Los Viñedos",
    "Sonacer", "Primero Hermosillo", "Las Granjas", "Jacinto López", "Ojo de Agua",
    "Héroe de Nacozari", "Adolfo López Mateos", "Lomas de Linda Vista", "Cuauhtémoc",
    "La Metalera", "Mirasoles", "Bachoco", "Los Olivos", "El Torreón", "Akiwiki"
  ]
};
