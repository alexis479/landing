export const menuCategories = {
  pollo: "Pollo",
  hamburguesas: "Hamburguesas",
  porciones: "Porciones",
  snacks: "Snacks",
  sodas: "Sodas",
  jugos: "Jugos",
  agua: "Agua",
  otros: "Otros",
} as const;

export type MenuCategory = keyof typeof menuCategories;

type CatalogRow = [category: MenuCategory, name: string, price: number, state?: "agotado" | "sin foto"];

// El orden de las filas corresponde a las fotos del catálogo que compartió el negocio.
const catalogRows: CatalogRow[] = [
  ["sodas", "Soda Pop", 4],
  ["snacks", "Gomitas Fini", 8],
  ["hamburguesas", "Hamburguesa sin papa", 17],
  ["snacks", "Chicle globo", 2.5],
  ["porciones", "Porción mixta", 12],
  ["pollo", "Económico · pierna o centro", 16],
  ["porciones", "Porción de arroz", 10],
  ["sodas", "Refresco en vaso", 3, "agotado"],
  ["snacks", "Pipocas Sweet & Salty 100 g", 10],
  ["sodas", "Mini Sprite", 3, "agotado"],
  ["sodas", "Coca-Cola Mini", 3],
  ["hamburguesas", "Hamburguesa con papa", 20],
  ["pollo", "Económico · ala o pecho", 19],
  ["snacks", "Pipocas caramelizadas", 9],
  ["porciones", "Presa de pollo de Bs 11", 11],
  ["porciones", "Porción de fideo", 10],
  ["pollo", "Cuarto · pierna o centro", 26],
  ["hamburguesas", "Hamburguesa doble con papa", 32],
  ["snacks", "Chicle Grosso", 1],

  ["porciones", "Porción de papa", 12],
  ["sodas", "Coca-Cola Popular 600 ml", 8],
  ["sodas", "Fanta Popular 600 ml", 8],
  ["hamburguesas", "Hamburguesa doble sin papa", 28],
  ["snacks", "Chocolate Golazo", 3],
  ["pollo", "Cuarto · pecho o ala", 29],
  ["snacks", "Chocolate Momento 20 g", 4],
  ["sodas", "Sprite Popular 600 ml", 8],
  ["porciones", "Presa de pollo de Bs 9", 9],
  ["hamburguesas", "Carne extra 120 g", 10],
  ["pollo", "Medio mixto", 65],
  ["pollo", "Medio brasa", 65],
  ["pollo", "Medio broaster", 65],
  ["pollo", "Entero broaster", 125],
  ["sodas", "Pepsi 1 L", 9],
  ["sodas", "Mendocina 1 L", 9],
  ["pollo", "Entero spiedo", 125],
  ["sodas", "Mendocina 3 L", 15],
  ["snacks", "Chocolate sapito", 2, "agotado"],

  ["porciones", "Sobra", 1, "sin foto"],
  ["sodas", "7UP 1 L", 8, "agotado"],
  ["snacks", "Alfajor triple", 4],
  ["porciones", "Bolsita de ají", 1, "sin foto"],
  ["snacks", "ChokoSoda", 5],
  ["pollo", "Entero mixto", 125],
  ["sodas", "Coca-Cola pequeña 300 ml", 5],
  ["snacks", "Bon Bon Bum", 2],
  ["snacks", "Halls menta", 6],
  ["snacks", "Club Social", 5],
  ["sodas", "Fanta pequeña 300 ml", 5],
  ["snacks", "Galleta Oreo", 5],
  ["snacks", "Yogueta", 2],
  ["sodas", "Sprite pequeña 300 ml", 5],
  ["jugos", "Del Valle pequeño 300 ml", 5, "agotado"],
  ["agua", "Aquarius pequeña 300 ml", 5],
  ["jugos", "Tropi Frut 1 L", 13, "agotado"],
  ["jugos", "Tropi Frut Popular 620 ml", 8],
  ["snacks", "Galleta Cremecita", 3],

  ["jugos", "Tropi Frut 2 L", 17],
  ["jugos", "Tropi Frut 3 L", 25],
  ["snacks", "Conito queso nacho", 4],
  ["snacks", "Cheetos queso", 3],
  ["snacks", "Mabel’s Wafer", 7],
  ["snacks", "Vizzio", 28],
  ["sodas", "Sprite 2 L", 17],
  ["sodas", "Simba 2 L", 15],
  ["snacks", "Bon o Bon", 3],
  ["snacks", "Ojitos Mogul", 4],
  ["sodas", "Fanta 2 L", 17],
  ["sodas", "Cabaña 2 L", 17],
  ["sodas", "Coca-Cola 1,5 L", 13],
  ["sodas", "Coca-Cola 2 L", 17],
  ["sodas", "Coca-Cola 3 L", 25],
  ["otros", "Malta 350 ml", 8, "agotado"],
  ["otros", "Termo 710 ml", 65],
  ["otros", "Tomatodo térmico 900 ml", 58],
  ["agua", "Aquarius 2 L", 17],

  ["agua", "Agua Vital 990 ml", 8],
  ["agua", "Agua Vital 3 L", 12],
  ["agua", "Agua Vital con gas 2 L", 9],
  ["sodas", "Fanta 3 L", 25],
  ["sodas", "7UP 3 L", 18, "agotado"],
  ["otros", "Powerade", 13],
  ["sodas", "Pepsi 3 L", 18, "agotado"],
  ["agua", "Aquarius 3 L", 25],
  ["jugos", "Jugo Del Valle 3 L", 25],
  ["jugos", "Frutal Néctar 1 L", 13],
  ["otros", "Suerox 630 ml", 23],
  ["sodas", "Paceña Peque 235 ml", 7],
  ["sodas", "Coca-Cola retornable 2,5 L", 13],
  ["sodas", "Paceña palito 269 ml", 8],
  ["sodas", "Coca-Cola personal 500 ml", 8],
  ["jugos", "Aloe Vera", 11],
];

const enhancedPhotos = new Set([
  1, 3, 4, 5, 6, 7, 10, 11, 12, 13, 15, 16, 17, 18, 20, 21, 22, 23, 25, 27, 28, 29,
  2, 9, 14, 19, 24, 26, 30, 31, 32, 33, 34, 35, 36, 37, 38, 41, 42, 43, 44, 45, 46, 47, 48, 49,
  50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 74, 75, 76, 77, 78, 79, 80, 82, 83, 84, 85,
  86, 87, 88, 89, 90, 91, 92,
]);

// Versionamos los recortes para que el CDN no conserve las miniaturas anteriores.
const catalogAssetVersion = "20261216-cutouts-v3";

export const catalog = catalogRows.map(([category, name, price, state], index) => {
  const id = index + 1;
  const enhanced = enhancedPhotos.has(id);

  return {
    id,
    category,
    name,
    priceInCents: Math.round(price * 100),
    photo: enhanced ? `/assets/catalog-hd/${id}.webp?v=${catalogAssetVersion}` : state ? null : `/assets/catalog/${id}.webp`,
    photoIsThumbnail: !state && !enhanced,
    available: state !== "agotado",
  };
});

export type CatalogProduct = (typeof catalog)[number];
