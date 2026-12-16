import { useRef, useState } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { Heart, ImageOff, MessageCircle, Plus, X } from "lucide-react";
import { menuCategories, type CatalogProduct } from "@/src/catalog";
import { chickenPreparations, chickenSize, chickenSizes, listedPreparation, type ChickenPreparation } from "@/src/chicken-menu";
import { deliveryOptions, formatPrice, whatsAppOrderUrl, type Fulfillment } from "@/src/order";

const favoritesKey = "pollos-q-delicia:favoritos-menu";

function readFavorites(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(favoritesKey) ?? "[]");
    return Array.isArray(saved) ? saved.filter((value): value is string => typeof value === "string") : [];
  } catch {
    return [];
  }
}

export function MenuProductHero({
  product, products, fulfillment, onFulfillment, onSelect, onAdd,
}: {
  product: CatalogProduct;
  products: CatalogProduct[];
  fulfillment: Fulfillment;
  onFulfillment: (value: Fulfillment) => void;
  onSelect: (id: number) => void;
  onAdd: (product: CatalogProduct, preparation?: ChickenPreparation) => void;
}) {
  const reduceMotion = useReducedMotion();
  const gallery = useRef<HTMLDialogElement>(null);
  const [preferredPreparation, setPreferredPreparation] = useState<ChickenPreparation>("Broaster");
  const [favorites, setFavorites] = useState(readFavorites);
  const category = menuCategories[product.category];
  const size = chickenSize(product);
  const preparation = size ? listedPreparation(product.id) ?? preferredPreparation : undefined;
  const requestedPreparation = size && !size.byPreparation ? preferredPreparation : undefined;
  const variants = size ? products.filter((option) => size.ids.includes(option.id)) : products;
  const name = String(product.id);
  const favorite = favorites.includes(name);
  const photo = preparation === "Broaster" ? "/assets/menu-broaster.webp"
    : preparation === "Spiedo" ? "/assets/menu-spiedo.webp"
    : product.photo;
  const roundCrop = size && preparation === "Mixto";
  const backdrop = preparation ?? category;
  const directOrderUrl = whatsAppOrderUrl([{ product, quantity: 1, preparation: requestedPreparation }], fulfillment, "");

  function selectPreparation(next: ChickenPreparation) {
    setPreferredPreparation(next);
    if (size?.byPreparation) onSelect(size.byPreparation[next]);
  }

  function selectSize(next: (typeof chickenSizes)[number]) {
    if (next === size) return;
    if (!next.byPreparation) {
      if (preparation && preparation !== "Mixto") setPreferredPreparation(preparation);
      onSelect(next.ids[0]);
      return;
    }
    const nextProduct = preparation === "Mixto" ? next.ids[2] : next.byPreparation[preparation ?? preferredPreparation];
    onSelect(nextProduct);
  }

  function toggleFavorite() {
    const next = favorite ? favorites.filter((id) => id !== name) : [...favorites, name];
    setFavorites(next);
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(next));
    } catch {
      // Los favoritos pueden seguir usándose mientras la página esté abierta.
    }
  }

  return (
    <div className="catalog-showcase" data-category={product.category} data-preparation={preparation}>
      <div className="catalog-intro">
        <h2 data-long={category.length > 8 || undefined}>{category}{preparation && <em>{preparation === "Spiedo" ? "al spiedo" : preparation.toLowerCase()}</em>}</h2>
        {size && <p>Servido con papas, arroz y fideo.</p>}
        <a href="#productos" className="text-link">Ver todos los productos</a>
      </div>

      <div className="catalog-visuals">
        <figure className="catalog-media">
          <div className="catalog-stage">
            <span className="catalog-word" data-long={backdrop.length > 8 || undefined} aria-hidden="true">{backdrop}</span>
            {photo ? (
              <button className="catalog-photo-button" type="button" aria-label={`Ampliar imagen de ${product.name}`} onClick={() => gallery.current?.showModal()}>
                <LazyMotion features={domAnimation}>
                  <m.img className="catalog-photo" data-round={roundCrop || undefined} data-thumbnail={product.photoIsThumbnail || undefined}
                    key={photo} src={photo} alt="" decoding="async"
                    initial={reduceMotion ? false : { opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduceMotion ? 0 : .22 }} />
                </LazyMotion>
              </button>
            ) : <ImageOff className="catalog-photo-placeholder" size={42} aria-hidden="true" />}
          </div>
          {photo && <figcaption>Imagen referencial</figcaption>}
        </figure>

        <div className="catalog-variants" role="group" aria-label={size ? `Opciones de ${size.label}` : `Opciones de ${category}`}>
          {variants.map((option) => (
            <button type="button" key={option.id} aria-pressed={option.id === product.id} onClick={() => onSelect(option.id)}>
              {option.photo && <img src={option.photo} alt="" width="44" height="44" loading="lazy" />}
              <span>{option.name}<strong>{formatPrice(option.priceInCents)}</strong></span>
            </button>
          ))}
        </div>
      </div>

      <aside className="catalog-buy" aria-labelledby="catalog-buy-title">
        <div className="catalog-buy-heading">
          <h3 id="catalog-buy-title">Arma tu pedido</h3>
          <button className="menu-icon-button catalog-favorite" type="button" aria-pressed={favorite}
            aria-label={favorite ? "Quitar de favoritos" : "Guardar como favorito"} onClick={toggleFavorite}>
            <Heart size={20} aria-hidden="true" />
          </button>
        </div>

        {size && (
          <>
            <fieldset className="catalog-options">
              <legend>Preparación</legend>
              {chickenPreparations.map((option) => (
                <button type="button" aria-pressed={preparation === option} key={option} onClick={() => selectPreparation(option)}>{option}</button>
              ))}
            </fieldset>
            <fieldset className="catalog-options">
              <legend>Tamaño</legend>
              {chickenSizes.map((option) => (
                <button type="button" aria-pressed={size === option} key={option.label} onClick={() => selectSize(option)}>{option.label}</button>
              ))}
            </fieldset>
          </>
        )}

        <div className="catalog-current-product" aria-live="polite">
          <p>{product.name}</p><strong>{formatPrice(product.priceInCents)}</strong>
        </div>

        <fieldset className="catalog-options">
          <legend>¿Cómo lo quieres?</legend>
          {deliveryOptions.map((option) => (
            <button type="button" aria-pressed={fulfillment === option} key={option} onClick={() => onFulfillment(option)}>{option}</button>
          ))}
        </fieldset>

        {product.available ? (
          <>
            <a className="button button-red" href={directOrderUrl} target="_blank" rel="noopener">
              <MessageCircle size={19} aria-hidden="true" /> Pedir por WhatsApp
            </a>
            <button className="button button-light catalog-add" type="button" onClick={() => onAdd(product, requestedPreparation)}>
              <Plus size={18} aria-hidden="true" /> Agregar al pedido
            </button>
          </>
        ) : <p className="catalog-unavailable">Agotado</p>}
      </aside>

      {photo && (
        <dialog ref={gallery} className="menu-order-dialog catalog-gallery" aria-labelledby="catalog-gallery-title">
          <div className="menu-order-content">
            <div className="menu-order-head">
              <h2 id="catalog-gallery-title">{product.name}</h2>
              <button className="menu-icon-button" type="button" aria-label="Cerrar imagen" autoFocus onClick={() => gallery.current?.close()}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <img src={photo} alt={product.name} loading="lazy" />
          </div>
        </dialog>
      )}
    </div>
  );
}
