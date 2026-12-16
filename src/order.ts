import type { CatalogProduct } from "./catalog";

export type OrderLine = { product: CatalogProduct; quantity: number };
export type Fulfillment = "Delivery" | "Para recoger";

const priceFormatter = new Intl.NumberFormat("es-BO", { maximumFractionDigits: 2 });

export function formatPrice(cents: number) {
  return `Bs ${priceFormatter.format(cents / 100)}`;
}

export function orderSubtotal(lines: OrderLine[]) {
  return lines.reduce((total, { product, quantity }) => total + product.priceInCents * quantity, 0);
}

export function whatsAppOrderUrl(lines: OrderLine[], fulfillment: Fulfillment, note: string) {
  const items = lines.map(({ product, quantity }) => (
    `• ${quantity} × ${product.name} — ${formatPrice(product.priceInCents * quantity)}`
  ));
  const message = [
    "Hola, Pollos Q’ Delicia. Quisiera hacer este pedido:",
    "",
    ...items,
    "",
    `Subtotal: ${formatPrice(orderSubtotal(lines))}`,
    `Entrega: ${fulfillment}`,
    ...(note.trim() ? [`Nota: ${note.trim()}`] : []),
    "",
    fulfillment === "Delivery"
      ? "¿Me confirman la disponibilidad y el costo de envío?"
      : "¿Me confirman la disponibilidad y el tiempo para recogerlo?",
  ].join("\n");

  return `https://wa.me/59172632801?text=${encodeURIComponent(message)}`;
}
