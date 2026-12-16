import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ImageOff, MessageCircle, Minus, Plus, Search, ShoppingBag, X } from "lucide-react";
import { MenuProductHero } from "@/components/ui/menu-product-hero";
import { catalog, menuCategories, type CatalogProduct, type MenuCategory } from "./catalog";
import { deliveryOptions, formatPrice, orderLineName, orderSubtotal, whatsAppOrderUrl, type Fulfillment, type OrderLine } from "./order";

const categoryEntries = Object.entries(menuCategories) as [MenuCategory, string][];
const showcaseProducts: Partial<Record<MenuCategory, number>> = { pollo: 17, snacks: 60 };

function initialCategory(): MenuCategory {
  const name = new URLSearchParams(window.location.search).get("producto");
  if (name && Object.hasOwn(menuCategories, name)) return name as MenuCategory;
  if (name === "papas" || name === "arroz" || name === "fideo") return "porciones";
  if (name && ["conito-queso-nacho", "cheetos-queso", "mabels-wafer", "vizzio"].includes(name)) return "snacks";
  return "pollo";
}

function searchable(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("es-BO").replace(/[^a-z0-9]+/g, " ").trim();
}

function Menu() {
  const [category, setCategory] = useState(initialCategory);
  const [selectedId, setSelectedId] = useState(() => {
    const product = new URLSearchParams(window.location.search).get("producto");
    if (product === "spiedo") return 36;
    if (product === "broaster" || !product) return 17;
    return null;
  });
  const [search, setSearch] = useState("");
  const [lines, setLines] = useState<OrderLine[]>([]);
  const [fulfillment, setFulfillment] = useState<Fulfillment>("Delivery");
  const [note, setNote] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  const terms = searchable(search).split(" ");
  const searching = terms.some(Boolean);
  const categoryProducts = catalog.filter((product) => product.category === category);
  const products = searching ? catalog.filter((product) => {
    const searchableName = searchable(`${product.name} ${menuCategories[product.category]}`);
    return terms.every((term) => searchableName.includes(term));
  }) : categoryProducts;
  const featured = categoryProducts.find((product) => product.id === selectedId)
    ?? categoryProducts.find((product) => product.id === showcaseProducts[category] && product.available)
    ?? categoryProducts.find((product) => product.available && product.photo)
    ?? categoryProducts[0];
  const count = lines.reduce((total, line) => total + line.quantity, 0);
  const subtotal = orderSubtotal(lines);

  function chooseCategory(next: MenuCategory) {
    setSearch("");
    setCategory(next);
    setSelectedId(null);
    const url = new URL(window.location.href);
    url.searchParams.set("producto", next);
    window.history.replaceState(window.history.state, "", url);
  }

  function changeQuantity(product: CatalogProduct, adjustment: 1 | -1, preparation?: OrderLine["preparation"]) {
    if (!product.available) return;
    setLines((current) => {
      const existing = current.find((line) => line.product.id === product.id && line.preparation === preparation);
      if (!existing) return adjustment > 0 ? [...current, { product, quantity: 1, preparation }] : current;
      const quantity = existing.quantity + adjustment;
      if (quantity === 0) return current.filter((line) => line !== existing);
      return current.map((line) => line === existing ? { ...line, quantity } : line);
    });
  }

  return (
    <section className="menu-catalog">
      <div className="shell menu-catalog-shell">
        <div className="menu-catalog-head">
          <h1 className="eyebrow">Nuestro menú</h1>
          <label className="menu-search">
            <Search size={20} aria-hidden="true" />
            <input type="search" aria-label="Buscar productos" placeholder="Buscar productos" value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
        </div>

        <nav className="menu-categories" aria-label="Categorías del menú">
          {categoryEntries.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={!searching && category === id} onClick={() => chooseCategory(id)}>{label}</button>
          ))}
        </nav>

        {!searching && (
          <MenuProductHero product={featured} products={categoryProducts}
            fulfillment={fulfillment} onFulfillment={setFulfillment}
            onSelect={setSelectedId} onAdd={(product, preparation) => changeQuantity(product, 1, preparation)} />
        )}

        <div className="menu-section-heading" id="productos">
          <h2>{searching ? "Resultados de búsqueda" : "Productos"}</h2>
          {products.some((product) => ["pollo", "hamburguesas", "porciones"].includes(product.category)) && (
            <p>Las imágenes de los platos son referenciales.</p>
          )}
        </div>

        {products.length === 0 && <p>No encontramos productos con ese nombre.</p>}
        <ul className="menu-products">
          {products.map((product) => {
            const quantity = lines.find((line) => line.product.id === product.id && !line.preparation)?.quantity ?? 0;
            return (
              <li key={product.id} className="menu-product" data-category={product.category}>
                <div className="menu-product-media">
                  {product.photo ? <img src={product.photo} alt="" data-thumbnail={product.photoIsThumbnail || undefined} loading="lazy" decoding="async" /> : <ImageOff size={24} aria-hidden="true" />}
                </div>
                <div className="menu-product-details">
                  <h3>{product.name}</h3>
                  <p>{formatPrice(product.priceInCents)}</p>
                </div>
                <button type="button" className="menu-add" disabled={!product.available}
                  aria-label={product.available ? `Agregar ${product.name} al pedido` : `${product.name} agotado`}
                  onClick={() => changeQuantity(product, 1)}>
                  {product.available && <Plus size={18} aria-hidden="true" />}
                  {product.available ? (quantity ? `Agregar (${quantity})` : "Agregar") : "Agotado"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="sr-only" aria-live="polite">{count ? `Productos en el pedido: ${count}. Subtotal: ${formatPrice(subtotal)}.` : "Pedido vacío."}</p>
      {count > 0 && (
        <div className="menu-order-bar">
          <button className="button button-red" type="button" onClick={() => dialog.current?.showModal()}>
            <ShoppingBag size={20} aria-hidden="true" /> <span>Ver pedido ({count})</span><strong>{formatPrice(subtotal)}</strong>
          </button>
        </div>
      )}

      <dialog className="menu-order-dialog" ref={dialog} aria-labelledby="order-title">
        <div className="menu-order-content">
          <div className="menu-order-head">
            <h2 id="order-title">Tu pedido</h2>
            <button type="button" autoFocus className="menu-icon-button" aria-label="Cerrar pedido" onClick={() => dialog.current?.close()}><X size={22} aria-hidden="true" /></button>
          </div>
          {lines.length === 0 ? (
            <p>Agrega productos del menú para armar tu pedido.</p>
          ) : (
            <>
              <ul className="menu-order-lines">
                {lines.map((line) => {
                  const { product, quantity, preparation } = line;
                  const name = orderLineName(line);
                  return (
                    <li key={`${product.id}-${preparation ?? ""}`}>
                      <div><strong>{name}</strong><p>{formatPrice(product.priceInCents * quantity)}</p></div>
                      <div className="menu-quantity" role="group" aria-label={`Cantidad de ${name}`}>
                        <button type="button" className="menu-icon-button" aria-label={`Quitar una unidad de ${name}`} onClick={() => changeQuantity(product, -1, preparation)}><Minus size={18} aria-hidden="true" /></button>
                        <span>{quantity}</span>
                        <button type="button" className="menu-icon-button" aria-label={`Agregar una unidad de ${name}`} onClick={() => changeQuantity(product, 1, preparation)}><Plus size={18} aria-hidden="true" /></button>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="menu-subtotal"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
              <fieldset className="menu-fulfillment">
                <legend>¿Cómo lo quieres?</legend>
                {deliveryOptions.map((option) => (
                  <label key={option}><input type="radio" name="entrega" checked={fulfillment === option} onChange={() => setFulfillment(option)} /> {option}</label>
                ))}
              </fieldset>
              {fulfillment === "Delivery" && <p className="menu-order-hint">El costo de envío se confirma por WhatsApp.</p>}
              <label className="menu-order-note">
                <span>Nota para el pedido <small>(opcional)</small></span>
                <textarea rows={2} maxLength={400} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Indica la presa, una preferencia o una referencia para la entrega." />
              </label>
              <a className="button button-red" href={whatsAppOrderUrl(lines, fulfillment, note)} target="_blank" rel="noopener">
                <MessageCircle size={20} aria-hidden="true" /> Abrir pedido en WhatsApp
              </a>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}

const root = document.getElementById("menu-root");
if (root) createRoot(root).render(<Menu />);
