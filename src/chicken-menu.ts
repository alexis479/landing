import type { CatalogProduct } from "./catalog";

export const chickenPreparations = ["Broaster", "Spiedo"] as const;
export type ChickenPreparation = (typeof chickenPreparations)[number];

export const chickenSizes = [
  { label: "Económico", ids: [6, 13] },
  { label: "¼ pollo", ids: [17, 25] },
  { label: "½ pollo", ids: [32, 31, 30], byPreparation: { Broaster: 32, Spiedo: 31 } },
  { label: "Entero", ids: [33, 36, 44], byPreparation: { Broaster: 33, Spiedo: 36 } },
];

export function chickenSize(product: CatalogProduct) {
  return chickenSizes.find((size) => size.ids.includes(product.id));
}

export function listedPreparation(id: number): ChickenPreparation | "Mixto" | undefined {
  if (id === 32 || id === 33) return "Broaster";
  if (id === 31 || id === 36) return "Spiedo";
  if (id === 30 || id === 44) return "Mixto";
  return undefined;
}
