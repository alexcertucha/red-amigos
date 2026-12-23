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
  NOMBRE_RED: "Hermosillo nos une",

  // Frase corta que aparece debajo del nombre en la invitación.
  LEMA: "Redes afectivas de Célida López, precandidata a la alcaldía de Hermosillo.",

  // Metas
  META_AMIGO: 1500,        // personas que debe sumar cada amigo
  META_TOTAL: 75000,       // meta de toda la red (50 amigos × 1,500)

  // Fechas (año-mes-día)
  FECHA_INICIO: "2026-12-10",
  FECHA_LIMITE: "2027-04-30",

  // Logo del partido (archivo que va junto a index.html). Déjalo vacío ("") para no mostrarlo.
  LOGO: "morena.png",

  // Foto de Célida que sale arriba en la invitación (archivo que va junto a index.html).
  // Mientras ese archivo no exista, la invitación se ve sin foto.
  FOTO_CANDIDATA: "celida.jpg",
  NOMBRE_CANDIDATA: "Célida López",

  // Color principal: guinda de Morena. Formato #RRGGBB.
  COLOR: "#9f2241",

  // Mensaje que se manda por WhatsApp. {liga} se cambia solo por la liga del amigo.
  MENSAJE_WHATSAPP:
    "¡Hola! Te invito a sumarte a *Hermosillo nos une*, redes afectivas de Célida López, " +
    "precandidata a la alcaldía de Hermosillo. Solo toma un minuto 🙌\n\n{liga}",

  // Mensaje para un amigo nuevo, con la liga de su página personal (se manda desde el tablero general).
  // {nombre} y {liga} se cambian solos.
  MENSAJE_AMIGO_NUEVO:
    "¡Hola, {nombre}! 👋 Te invito a ser parte del equipo de *Hermosillo nos une*, redes afectivas de " +
    "Célida López, precandidata a la alcaldía de Hermosillo.\n\n" +
    "Esta es tu página personal:\n{liga}\n\n" +
    "1. Ábrela y pon tu foto.\n" +
    "2. Toca «Invitar por WhatsApp» y mándales la invitación a tus conocidos.\n\n" +
    "📌 Guárdala y no la compartas: es solo para ti.",

  // Quién es responsable de los datos (aparece junto al aviso de privacidad).
  RESPONSABLE_DATOS: "el equipo de Hermosillo nos une",

  // Secciones electorales de Hermosillo, agrupadas por distrito
  // (copiadas de «secciones_por_distrito.xlsx»). La persona solo puede elegir una de estas.
  // Si se agrega una sección aquí, hay que agregarla también en Codigo.gs (hoja de Google).
  SECCIONES_POR_DISTRITO: {
    6: [  // 97 secciones
      353, 354, 355, 356, 362, 363, 364, 365, 366, 367, 368, 369, 370, 371, 373, 375,
      376, 377, 378, 379, 382, 383, 384, 385, 386, 387, 388, 389, 396, 397, 398, 399,
      400, 401, 402, 403, 404, 405, 406, 422, 423, 424, 425, 426, 427, 428, 429, 430,
      431, 432, 433, 434, 435, 436, 437, 444, 445, 446, 447, 448, 449, 450, 451, 452,
      453, 454, 455, 461, 462, 463, 464, 465, 466, 467, 468, 471, 472, 473, 474, 475,
      476, 477, 1356, 1357, 1358, 1359, 1360, 1361, 1505, 1506, 1507, 1700, 1701, 1702, 1703, 1704,
      1705
    ],
    8: [  // 91 secciones
      497, 498, 499, 500, 501, 502, 503, 504, 505, 506, 507, 508, 509, 510, 511, 512,
      513, 514, 515, 516, 517, 518, 519, 520, 521, 522, 523, 524, 525, 526, 527, 528,
      529, 530, 531, 534, 535, 536, 537, 538, 539, 540, 541, 542, 543, 544, 545, 546,
      547, 548, 549, 550, 551, 552, 553, 554, 555, 556, 557, 558, 559, 560, 563, 1396,
      1397, 1398, 1399, 1400, 1401, 1402, 1403, 1404, 1405, 1508, 1510, 1511, 1512, 1652, 1653, 1654,
      1655, 1656, 1657, 1658, 1659, 1717, 1718, 1719, 1720, 1721, 1722
    ],
    9: [  // 75 secciones
      561, 562, 565, 566, 567, 568, 570, 572, 573, 574, 575, 576, 577, 578, 579, 581,
      582, 584, 593, 606, 609, 610, 611, 612, 614, 615, 1406, 1407, 1529, 1530, 1531, 1532,
      1533, 1534, 1535, 1536, 1537, 1538, 1539, 1540, 1541, 1542, 1543, 1544, 1545, 1546, 1547, 1548,
      1549, 1550, 1551, 1552, 1553, 1554, 1555, 1556, 1660, 1661, 1662, 1663, 1664, 1665, 1666, 1723,
      1724, 1725, 1726, 1727, 1728, 1729, 1730, 1731, 1732, 1733, 1734
    ],
    10: [  // 83 secciones
      343, 345, 346, 358, 359, 360, 361, 372, 380, 381, 390, 392, 393, 394, 395, 407,
      408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 418, 419, 420, 421, 438, 439,
      440, 441, 442, 443, 456, 457, 458, 459, 460, 469, 470, 478, 479, 480, 481, 482,
      483, 484, 485, 486, 487, 488, 489, 490, 491, 492, 493, 494, 495, 496, 586, 587,
      588, 589, 592, 1578, 1579, 1610, 1611, 1612, 1613, 1614, 1615, 1616, 1617, 1618, 1778, 1779,
      1780, 1781, 1782
    ],
    11: [  // 88 secciones
      591, 597, 598, 599, 600, 602, 603, 604, 605, 608, 616, 618, 1442, 1443, 1444, 1451,
      1452, 1453, 1454, 1455, 1456, 1457, 1458, 1459, 1460, 1461, 1462, 1463, 1464, 1465, 1466, 1467,
      1468, 1469, 1470, 1471, 1472, 1473, 1474, 1475, 1476, 1477, 1478, 1479, 1480, 1481, 1482, 1483,
      1484, 1485, 1486, 1487, 1488, 1489, 1490, 1491, 1492, 1493, 1494, 1495, 1496, 1497, 1498, 1499,
      1500, 1501, 1502, 1503, 1504, 1509, 1513, 1514, 1647, 1648, 1649, 1650, 1651, 1706, 1707, 1708,
      1709, 1710, 1711, 1712, 1713, 1714, 1715, 1716
    ],
    12: [  // 60 secciones
      337, 339, 347, 348, 349, 350, 351, 357, 1333, 1334, 1335, 1336, 1337, 1338, 1339, 1340,
      1341, 1342, 1343, 1344, 1345, 1346, 1347, 1348, 1349, 1350, 1351, 1352, 1353, 1354, 1355, 1445,
      1446, 1447, 1448, 1449, 1450, 1598, 1599, 1600, 1601, 1602, 1603, 1604, 1605, 1606, 1607, 1608,
      1609, 1695, 1696, 1697, 1698, 1699, 1772, 1773, 1774, 1775, 1776, 1777
    ]
  }
};
