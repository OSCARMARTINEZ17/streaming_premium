// =====================================================================
//  PRECIOS — ESTE ES EL ÚNICO ARCHIVO QUE TIENES QUE EDITAR
// =====================================================================
//
//  Cómo actualizar precios cuando el proveedor los cambie:
//    1. Busca el producto o el combo (Ctrl + F, ej: "n: 38" o "HBO Max 1 Año").
//    2. Cambia "costo" por lo que TE SALE a ti con el proveedor.
//    3. Guarda. La página calcula sola el precio de venta: costo + GANANCIA.
//
//  - "precio": úsalo solo si quieres un precio fijo (ej: planes de 1 año).
//    Si un producto tiene "precio", se ignora la ganancia automática.
//  - "destacado: true" le pone la etiqueta "Más vendido".
//  - "nota": texto pequeño debajo del nombre (ej: "No funciona en iPhone").
//  - Combos: "apps" usa los nombres cortos de PLATAFORMAS (abajo).
//    El "Ahorras $X" se calcula solo, comparando con las pantallas sueltas.
//  - Para quitar un producto, borra su línea. Para agregar, copia una línea.
// =====================================================================

const GANANCIA = 10000;

// Plataformas que se usan en combos. "pantalla" dice qué producto de
// PANTALLA INDIVIDUAL se usa para calcular el "Ahorras $X".
const PLATAFORMAS = {
  netflix: { nombre: "Netflix", color: "#e50914", pantalla: "Netflix Original Solo Colombia" },
  disneyPremium: { nombre: "Disney Premium", color: "#1a3fd0", pantalla: "Disney+ con Deportes" },
  disneyEstandar: { nombre: "Disney Estándar", color: "#3c6df0", pantalla: "Disney+ sin Deportes" },
  hbo: { nombre: "HBO Max", color: "#7b2ff7", pantalla: "HBO Max" },
  amazon: { nombre: "Amazon Prime Video", color: "#00a8e1", pantalla: "Amazon Prime Video" },
  paramount: { nombre: "Paramount+", color: "#0064ff", pantalla: "Paramount Plus" },
  vix: { nombre: "Vix Premium", color: "#ff5a00", pantalla: "Vix Premium" },
  crunchyroll: { nombre: "Crunchyroll", color: "#f47521", pantalla: "Crunchyroll" },
  apple: { nombre: "Apple TV+", color: "#8e8e93", pantalla: "Apple TV+" },
  plex: { nombre: "Plex Premium", color: "#e5a00d", pantalla: "Plex Premium" },
};

const CATALOGO = {
  "pantalla-individual": [
    {
      titulo: "",
      productos: [
        { nombre: "Netflix Original Solo Colombia", costo: 15000, color: "#e50914", destacado: true },
        { nombre: "Vix Premium", costo: 5000, color: "#ff5a00" },
        { nombre: "Disney+ con Deportes", costo: 12000, color: "#1a3fd0", nota: "También llamado Disney Premium" },
        { nombre: "Disney+ sin Deportes", costo: 8000, color: "#3c6df0", nota: "También llamado Disney Estándar" },
        { nombre: "Disney+ sin Deportes con Anuncios", costo: 5000, color: "#3c6df0" },
        { nombre: "HBO Max", costo: 5000, color: "#7b2ff7" },
        { nombre: "Universal Plus", costo: 7000, color: "#1e88e5" },
        { nombre: "Viki Rakuten Plus", costo: 7000, color: "#1ec8e6" },
        { nombre: "Paramount Plus", costo: 6000, color: "#0064ff" },
        { nombre: "Crunchyroll", costo: 5000, color: "#f47521" },
        { nombre: "Crunchyroll 1 Año", costo: 50000, precio: 80000, color: "#f47521" },
        { nombre: "HBO Max 1 Año", costo: 60000, precio: 90000, color: "#7b2ff7" },
        { nombre: "Vix Premium 1 Año", costo: 40000, precio: 80000, color: "#ff5a00" },
        { nombre: "Spotify 1 Año", costo: 90000, precio: 120000, color: "#1db954" },
        { nombre: "YouTube Premium 1 Mes", costo: 8000, color: "#ff0000" },
        { nombre: "YouTube Premium 3 Meses", costo: 22000, precio: 32000, color: "#ff0000" },
        { nombre: "IPTV MaxPlayer", costo: 9000, color: "#00bfa5" },
        { nombre: "Jellyfin", costo: 7000, color: "#aa5cc3" },
        { nombre: "Plex Premium", costo: 8000, color: "#e5a00d" },
        { nombre: "Amazon Prime Video", costo: 6000, color: "#00a8e1" },
        { nombre: "Spotify 1 Mes", costo: 8000, color: "#1db954" },
        { nombre: "Spotify 3 Meses", costo: 20000, precio: 30000, color: "#1db954" },
        { nombre: "CapCut Pro", costo: 14000, color: "#25f4ee" },
        { nombre: "Apple TV+", costo: 6000, color: "#8e8e93", nota: "Solo para PC, Smart TV y Android (no funciona en iPhone)" },
        { nombre: "MUBI", costo: 4000, color: "#4a4a4a" },
        { nombre: "Office 365 1 Año", costo: 48000, precio: 80000, color: "#eb3c00" },
        { nombre: "Win Play", costo: 15000, color: "#ffcc00" },
        { nombre: "Canva Pro 1 Mes", costo: 5000, color: "#7d2ae8" },
        { nombre: "Gemini IA Pro 1 Mes", costo: 10000, color: "#4285f4", nota: "Incluye espacio en Google Drive con tu correo" },
        { nombre: "Gemini IA Pro 18 Meses", costo: 50000, precio: 100000, color: "#4285f4", nota: "Incluye espacio en Google Drive con tu correo" },
        { nombre: "ChatGPT Go", costo: 10000, color: "#10a37f" },
        { nombre: "ChatGPT Plus", costo: 20000, color: "#10a37f" },
        { nombre: "Deezer 1 Mes", costo: 5000, color: "#a238ff" },
        { nombre: "Deezer 3 Meses", costo: 10000, precio: 20000, color: "#a238ff" },
        { nombre: "Canva Pro 6 Meses", costo: 22000, precio: 40000, color: "#7d2ae8" },
        { nombre: "Canva Pro 1 Año", costo: 35000, precio: 70000, color: "#7d2ae8" },
      ],
    },
  ],

  "cuenta-completa": [
    {
      titulo: "",
      productos: [
        { nombre: "Disney+ sin Deportes con Anuncios", costo: 15000, color: "#3c6df0", destacado: true },
        { nombre: "Disney+ sin Deportes", costo: 22000, color: "#3c6df0" },
        { nombre: "HBO Max Platino", costo: 15000, color: "#7b2ff7" },
        { nombre: "Vix Premium", costo: 10000, color: "#ff5a00" },
        { nombre: "Paramount Plus", costo: 28000, color: "#0064ff" },
        { nombre: "Crunchyroll", costo: 15000, color: "#f47521" },
        { nombre: "Universal Plus", costo: 22000, color: "#1e88e5" },
        { nombre: "Jellyfin", costo: 15000, color: "#aa5cc3" },
        { nombre: "Amazon Prime Video", costo: 16000, color: "#00a8e1" },
        { nombre: "IPTV Smarters Pro", costo: 15000, color: "#00bfa5" },
        { nombre: "Apple TV+", costo: 15000, color: "#8e8e93" },
        { nombre: "MUBI", costo: 12000, color: "#4a4a4a" },
      ],
    },
  ],

  "combos-x2": [
    {
      titulo: "COMBOS CON NETFLIX",
      productos: [
        { n: 1, apps: ["netflix", "disneyPremium"], costo: 24000, destacado: true },
        { n: 2, apps: ["netflix", "disneyEstandar"], costo: 20000 },
        { n: 3, apps: ["netflix", "hbo"], costo: 18000 },
        { n: 4, apps: ["netflix", "paramount"], costo: 19000 },
        { n: 5, apps: ["netflix", "amazon"], costo: 19000 },
        { n: 6, apps: ["netflix", "vix"], costo: 18000 },
        { n: 7, apps: ["netflix", "plex"], costo: 18000 },
        { n: 8, apps: ["netflix", "crunchyroll"], costo: 18000 },
        { n: 9, apps: ["netflix", "apple"], costo: 19000 },
      ],
    },
    {
      titulo: "COMBOS CON DISNEY PREMIUM",
      productos: [
        { n: 10, apps: ["disneyPremium", "disneyEstandar"], costo: 17000 },
        { n: 11, apps: ["disneyPremium", "amazon"], costo: 15000 },
        { n: 12, apps: ["disneyPremium", "hbo"], costo: 14000 },
        { n: 13, apps: ["disneyPremium", "paramount"], costo: 15000 },
        { n: 14, apps: ["disneyPremium", "vix"], costo: 14000 },
        { n: 15, apps: ["disneyPremium", "crunchyroll"], costo: 14000 },
        { n: 16, apps: ["disneyPremium", "apple"], costo: 15000 },
      ],
    },
    {
      titulo: "COMBOS CON DISNEY ESTÁNDAR",
      productos: [
        { n: 17, apps: ["disneyEstandar", "amazon"], costo: 11000 },
        { n: 18, apps: ["disneyEstandar", "hbo"], costo: 10000 },
        { n: 19, apps: ["disneyEstandar", "paramount"], costo: 11000 },
        { n: 20, apps: ["disneyEstandar", "vix"], costo: 9000 },
        { n: 21, apps: ["disneyEstandar", "crunchyroll"], costo: 10000 },
        { n: 22, apps: ["disneyEstandar", "apple"], costo: 10000 },
      ],
    },
    {
      titulo: "COMBOS CON AMAZON",
      productos: [
        { n: 23, apps: ["amazon", "hbo"], costo: 9000 },
        { n: 24, apps: ["amazon", "paramount"], costo: 10000 },
        { n: 25, apps: ["amazon", "vix"], costo: 8000 },
        { n: 26, apps: ["amazon", "apple"], costo: 9000 },
        { n: 27, apps: ["amazon", "crunchyroll"], costo: 9000 },
      ],
    },
    {
      titulo: "COMBOS CON HBO MAX",
      productos: [
        { n: 28, apps: ["hbo", "paramount"], costo: 8000 },
        { n: 29, apps: ["hbo", "vix"], costo: 7000 },
        { n: 30, apps: ["hbo", "apple"], costo: 9000 },
        { n: 31, apps: ["hbo", "crunchyroll"], costo: 7000 },
      ],
    },
    {
      titulo: "COMBOS CON PARAMOUNT",
      productos: [
        { n: 32, apps: ["paramount", "vix"], costo: 8000 },
        { n: 33, apps: ["paramount", "crunchyroll"], costo: 9000 },
        { n: 34, apps: ["paramount", "apple"], costo: 10000 },
      ],
    },
    {
      titulo: "COMBOS EXTRAS",
      productos: [
        { n: 35, apps: ["vix", "crunchyroll"], costo: 7000 },
        { n: 36, apps: ["vix", "apple"], costo: 9000 },
        { n: 37, apps: ["crunchyroll", "apple"], costo: 9000 },
      ],
    },
  ],

  "combos-x3-netflix": [
    {
      titulo: "NETFLIX + DISNEY PREMIUM",
      productos: [
        { n: 38, apps: ["netflix", "disneyPremium", "hbo"], costo: 27000, destacado: true },
        { n: 39, apps: ["netflix", "disneyPremium", "paramount"], costo: 28000 },
        { n: 40, apps: ["netflix", "disneyPremium", "amazon"], costo: 28000 },
        { n: 41, apps: ["netflix", "disneyPremium", "crunchyroll"], costo: 26000 },
        { n: 42, apps: ["netflix", "disneyPremium", "apple"], costo: 27000 },
        { n: 43, apps: ["netflix", "disneyPremium", "vix"], costo: 26000 },
      ],
    },
    {
      titulo: "NETFLIX + DISNEY ESTÁNDAR",
      productos: [
        { n: 44, apps: ["netflix", "disneyEstandar", "hbo"], costo: 22000 },
        { n: 45, apps: ["netflix", "disneyEstandar", "paramount"], costo: 21000 },
        { n: 46, apps: ["netflix", "disneyEstandar", "amazon"], costo: 23000 },
        { n: 47, apps: ["netflix", "disneyEstandar", "crunchyroll"], costo: 21000 },
        { n: 48, apps: ["netflix", "disneyEstandar", "apple"], costo: 22000 },
        { n: 49, apps: ["netflix", "disneyEstandar", "vix"], costo: 21000 },
      ],
    },
    {
      titulo: "NETFLIX + HBO MAX",
      productos: [
        { n: 50, apps: ["netflix", "hbo", "paramount"], costo: 22000 },
        { n: 51, apps: ["netflix", "hbo", "amazon"], costo: 22000 },
        { n: 52, apps: ["netflix", "hbo", "crunchyroll"], costo: 20000 },
        { n: 53, apps: ["netflix", "hbo", "apple"], costo: 21000 },
        { n: 54, apps: ["netflix", "hbo", "vix"], costo: 20000 },
      ],
    },
    {
      titulo: "COMBOS EXTRAS",
      productos: [
        { n: 55, apps: ["netflix", "paramount", "amazon"], costo: 23000 },
        { n: 56, apps: ["netflix", "paramount", "crunchyroll"], costo: 22000 },
        { n: 57, apps: ["netflix", "paramount", "apple"], costo: 23000 },
        { n: 58, apps: ["netflix", "paramount", "vix"], costo: 21000 },
        { n: 59, apps: ["netflix", "amazon", "crunchyroll"], costo: 22000 },
        { n: 60, apps: ["netflix", "amazon", "apple"], costo: 23000 },
        { n: 61, apps: ["netflix", "amazon", "vix"], costo: 21000 },
        { n: 62, apps: ["netflix", "crunchyroll", "apple"], costo: 22000 },
        { n: 63, apps: ["netflix", "crunchyroll", "vix"], costo: 21000 },
        { n: 64, apps: ["netflix", "apple", "vix"], costo: 20000 },
      ],
    },
  ],

  "combos-x3": [
    {
      titulo: "COMBOS CON DISNEY PREMIUM",
      productos: [
        { n: 65, apps: ["disneyPremium", "hbo", "paramount"], costo: 18000, destacado: true },
        { n: 66, apps: ["disneyPremium", "hbo", "amazon"], costo: 18000 },
        { n: 67, apps: ["disneyPremium", "hbo", "crunchyroll"], costo: 17000 },
        { n: 68, apps: ["disneyPremium", "hbo", "apple"], costo: 16000 },
        { n: 69, apps: ["disneyPremium", "hbo", "vix"], costo: 15000 },
        { n: 70, apps: ["disneyPremium", "paramount", "amazon"], costo: 20000 },
        { n: 71, apps: ["disneyPremium", "paramount", "crunchyroll"], costo: 19000 },
        { n: 72, apps: ["disneyPremium", "paramount", "apple"], costo: 18000 },
        { n: 73, apps: ["disneyPremium", "paramount", "vix"], costo: 17000 },
        { n: 74, apps: ["disneyPremium", "amazon", "crunchyroll"], costo: 18000 },
        { n: 75, apps: ["disneyPremium", "amazon", "apple"], costo: 17000 },
        { n: 76, apps: ["disneyPremium", "amazon", "vix"], costo: 16000 },
        { n: 77, apps: ["disneyPremium", "crunchyroll", "apple"], costo: 17000 },
        { n: 78, apps: ["disneyPremium", "crunchyroll", "vix"], costo: 15000 },
        { n: 79, apps: ["disneyPremium", "apple", "vix"], costo: 15000 },
      ],
    },
    {
      titulo: "COMBOS CON DISNEY ESTÁNDAR",
      productos: [
        { n: 80, apps: ["disneyEstandar", "hbo", "paramount"], costo: 14000 },
        { n: 81, apps: ["disneyEstandar", "hbo", "amazon"], costo: 14000 },
        { n: 82, apps: ["disneyEstandar", "hbo", "crunchyroll"], costo: 13000 },
        { n: 83, apps: ["disneyEstandar", "hbo", "apple"], costo: 12000 },
        { n: 84, apps: ["disneyEstandar", "hbo", "vix"], costo: 11000 },
        { n: 85, apps: ["disneyEstandar", "paramount", "amazon"], costo: 16000 },
        { n: 86, apps: ["disneyEstandar", "paramount", "crunchyroll"], costo: 15000 },
        { n: 87, apps: ["disneyEstandar", "paramount", "apple"], costo: 14000 },
        { n: 88, apps: ["disneyEstandar", "paramount", "vix"], costo: 13000 },
        { n: 89, apps: ["disneyEstandar", "amazon", "crunchyroll"], costo: 14000 },
        { n: 90, apps: ["disneyEstandar", "amazon", "apple"], costo: 13000 },
        { n: 91, apps: ["disneyEstandar", "amazon", "vix"], costo: 12000 },
        { n: 92, apps: ["disneyEstandar", "crunchyroll", "apple"], costo: 13000 },
        { n: 93, apps: ["disneyEstandar", "crunchyroll", "vix"], costo: 11000 },
        { n: 94, apps: ["disneyEstandar", "apple", "vix"], costo: 11000 },
      ],
    },
    {
      titulo: "COMBOS CON HBO MAX",
      productos: [
        { n: 95, apps: ["hbo", "paramount", "amazon"], costo: 12000 },
        { n: 96, apps: ["hbo", "paramount", "crunchyroll"], costo: 11000 },
        { n: 97, apps: ["hbo", "paramount", "apple"], costo: 11000 },
        { n: 98, apps: ["hbo", "paramount", "vix"], costo: 10000 },
        { n: 99, apps: ["hbo", "amazon", "crunchyroll"], costo: 12000 },
        { n: 100, apps: ["hbo", "amazon", "apple"], costo: 12000 },
        { n: 101, apps: ["hbo", "amazon", "vix"], costo: 11000 },
        { n: 102, apps: ["hbo", "crunchyroll", "apple"], costo: 10000 },
        { n: 103, apps: ["hbo", "crunchyroll", "vix"], costo: 10000 },
        { n: 104, apps: ["hbo", "apple", "vix"], costo: 11000 },
      ],
    },
    {
      titulo: "COMBOS CON PARAMOUNT Y EXTRAS",
      productos: [
        { n: 105, apps: ["paramount", "amazon", "crunchyroll"], costo: 13000 },
        { n: 106, apps: ["paramount", "amazon", "apple"], costo: 13000 },
        { n: 107, apps: ["paramount", "amazon", "vix"], costo: 11000 },
        { n: 108, apps: ["paramount", "crunchyroll", "apple"], costo: 13000 },
        { n: 109, apps: ["paramount", "crunchyroll", "vix"], costo: 11000 },
        { n: 110, apps: ["paramount", "apple", "vix"], costo: 10000 },
        { n: 111, apps: ["amazon", "crunchyroll", "apple"], costo: 11000 },
        { n: 112, apps: ["amazon", "crunchyroll", "vix"], costo: 10000 },
        { n: 113, apps: ["amazon", "apple", "vix"], costo: 11000 },
        { n: 114, apps: ["crunchyroll", "apple", "vix"], costo: 10000 },
      ],
    },
  ],

  "combos-x4-netflix": [
    {
      titulo: "COMBOS CON NETFLIX + DISNEY PREMIUM",
      productos: [
        { n: 115, apps: ["netflix", "disneyPremium", "hbo", "amazon"], costo: 31000, destacado: true },
        { n: 116, apps: ["netflix", "disneyPremium", "hbo", "paramount"], costo: 31000 },
        { n: 117, apps: ["netflix", "disneyPremium", "hbo", "apple"], costo: 30000 },
        { n: 118, apps: ["netflix", "disneyPremium", "hbo", "vix"], costo: 29000 },
        { n: 119, apps: ["netflix", "disneyPremium", "hbo", "crunchyroll"], costo: 31000 },
        { n: 120, apps: ["netflix", "disneyPremium", "amazon", "paramount"], costo: 32000 },
        { n: 121, apps: ["netflix", "disneyPremium", "amazon", "apple"], costo: 32000 },
        { n: 122, apps: ["netflix", "disneyPremium", "amazon", "vix"], costo: 30000 },
        { n: 123, apps: ["netflix", "disneyPremium", "amazon", "crunchyroll"], costo: 32000 },
      ],
    },
    {
      titulo: "COMBOS CON NETFLIX + DISNEY ESTÁNDAR",
      productos: [
        { n: 124, apps: ["netflix", "disneyEstandar", "hbo", "amazon"], costo: 27000 },
        { n: 125, apps: ["netflix", "disneyEstandar", "hbo", "paramount"], costo: 27000 },
        { n: 126, apps: ["netflix", "disneyEstandar", "hbo", "apple"], costo: 26000 },
        { n: 127, apps: ["netflix", "disneyEstandar", "hbo", "vix"], costo: 25000 },
        { n: 128, apps: ["netflix", "disneyEstandar", "hbo", "crunchyroll"], costo: 27000 },
        { n: 129, apps: ["netflix", "disneyEstandar", "amazon", "paramount"], costo: 28000 },
        { n: 130, apps: ["netflix", "disneyEstandar", "amazon", "apple"], costo: 28000 },
        { n: 131, apps: ["netflix", "disneyEstandar", "amazon", "vix"], costo: 26000 },
        { n: 132, apps: ["netflix", "disneyEstandar", "amazon", "crunchyroll"], costo: 28000 },
      ],
    },
    {
      titulo: "COMBOS CON NETFLIX + HBO MAX",
      productos: [
        { n: 133, apps: ["netflix", "hbo", "amazon", "paramount"], costo: 26000 },
        { n: 134, apps: ["netflix", "hbo", "amazon", "apple"], costo: 26000 },
        { n: 135, apps: ["netflix", "hbo", "amazon", "vix"], costo: 24000 },
        { n: 136, apps: ["netflix", "hbo", "amazon", "crunchyroll"], costo: 24000 },
        { n: 137, apps: ["netflix", "hbo", "crunchyroll", "apple"], costo: 23000 },
        { n: 138, apps: ["netflix", "hbo", "apple", "vix"], costo: 23000 },
      ],
    },
    {
      titulo: "COMBOS EXTRAS",
      productos: [
        { n: 139, apps: ["netflix", "paramount", "amazon", "apple"], costo: 26000 },
        { n: 140, apps: ["netflix", "paramount", "amazon", "vix"], costo: 24000 },
        { n: 141, apps: ["netflix", "paramount", "amazon", "crunchyroll"], costo: 25000 },
        { n: 142, apps: ["netflix", "crunchyroll", "apple", "vix"], costo: 24000 },
      ],
    },
  ],

  "combos-x4": [
    {
      titulo: "COMBOS CON DISNEY PREMIUM",
      productos: [
        { n: 143, apps: ["disneyPremium", "hbo", "amazon", "paramount"], costo: 23000, destacado: true },
        { n: 144, apps: ["disneyPremium", "hbo", "amazon", "apple"], costo: 23000 },
        { n: 145, apps: ["disneyPremium", "hbo", "amazon", "vix"], costo: 21000 },
        { n: 146, apps: ["disneyPremium", "hbo", "amazon", "crunchyroll"], costo: 23000 },
        { n: 147, apps: ["disneyPremium", "paramount", "amazon", "apple"], costo: 23000 },
        { n: 148, apps: ["disneyPremium", "paramount", "amazon", "vix"], costo: 22000 },
        { n: 149, apps: ["disneyPremium", "crunchyroll", "apple", "vix"], costo: 21000 },
      ],
    },
    {
      titulo: "COMBOS CON DISNEY ESTÁNDAR",
      productos: [
        { n: 150, apps: ["disneyEstandar", "hbo", "amazon", "paramount"], costo: 17000 },
        { n: 151, apps: ["disneyEstandar", "hbo", "amazon", "apple"], costo: 17000 },
        { n: 152, apps: ["disneyEstandar", "hbo", "amazon", "vix"], costo: 15000 },
        { n: 153, apps: ["disneyEstandar", "hbo", "amazon", "crunchyroll"], costo: 17000 },
        { n: 154, apps: ["disneyEstandar", "paramount", "amazon", "apple"], costo: 17000 },
        { n: 155, apps: ["disneyEstandar", "paramount", "amazon", "vix"], costo: 15000 },
        { n: 156, apps: ["disneyEstandar", "crunchyroll", "apple", "vix"], costo: 15000 },
      ],
    },
    {
      titulo: "COMBOS CON HBO MAX",
      productos: [
        { n: 157, apps: ["hbo", "paramount", "amazon", "apple"], costo: 15000 },
        { n: 158, apps: ["hbo", "paramount", "amazon", "vix"], costo: 14000 },
        { n: 159, apps: ["hbo", "paramount", "crunchyroll", "apple"], costo: 14000 },
        { n: 160, apps: ["hbo", "crunchyroll", "apple", "vix"], costo: 13000 },
      ],
    },
    {
      titulo: "COMBOS EXTRAS",
      productos: [
        { n: 161, apps: ["paramount", "amazon", "crunchyroll", "apple"], costo: 15000 },
        { n: 162, apps: ["paramount", "amazon", "apple", "vix"], costo: 14000 },
        { n: 163, apps: ["amazon", "crunchyroll", "apple", "vix"], costo: 13000 },
      ],
    },
  ],

  "combos-x5": [
    {
      titulo: "COMBOS CON NETFLIX + DISNEY PREMIUM",
      productos: [
        { n: 164, apps: ["netflix", "disneyPremium", "hbo", "amazon", "paramount"], costo: 35000, destacado: true },
        { n: 165, apps: ["netflix", "disneyPremium", "hbo", "amazon", "apple"], costo: 33000 },
        { n: 166, apps: ["netflix", "disneyPremium", "hbo", "amazon", "vix"], costo: 34000 },
        { n: 167, apps: ["netflix", "disneyPremium", "hbo", "amazon", "crunchyroll"], costo: 35000 },
        { n: 168, apps: ["netflix", "disneyPremium", "hbo", "paramount", "apple"], costo: 35000 },
        { n: 169, apps: ["netflix", "disneyPremium", "hbo", "paramount", "vix"], costo: 34000 },
        { n: 170, apps: ["netflix", "disneyPremium", "hbo", "paramount", "crunchyroll"], costo: 35000 },
        { n: 171, apps: ["netflix", "disneyPremium", "amazon", "paramount", "apple"], costo: 35000 },
      ],
    },
    {
      titulo: "COMBOS CON NETFLIX + DISNEY ESTÁNDAR",
      productos: [
        { n: 172, apps: ["netflix", "disneyEstandar", "hbo", "amazon", "paramount"], costo: 31000 },
        { n: 173, apps: ["netflix", "disneyEstandar", "hbo", "amazon", "apple"], costo: 30000 },
        { n: 174, apps: ["netflix", "disneyEstandar", "hbo", "amazon", "vix"], costo: 30000 },
        { n: 175, apps: ["netflix", "disneyEstandar", "hbo", "amazon", "crunchyroll"], costo: 31000 },
      ],
    },
  ],

  "combos-x6": [
    {
      titulo: "COMBOS CON NETFLIX + DISNEY PREMIUM",
      productos: [
        { n: 176, apps: ["netflix", "disneyPremium", "hbo", "amazon", "paramount", "crunchyroll"], costo: 38000 },
      ],
    },
  ],
};
