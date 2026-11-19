"use client";

import { useRef, useState } from "react";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Images, MessageCircle, X } from "lucide-react";

export type MenuProduct = {
  id: string;
  title: string;
  accent?: string;
  word: string;
  description: string;
  photo: string;
  tone: "dorado" | "rojo" | "fresco";
  price?: number;
  preparation?: string;
  orderItem?: string;
  inquiry?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  optionLabel?: string;
  products: [MenuProduct, ...MenuProduct[]];
};

const quarterPortion = { label: "¼ pollo", message: "un cuarto de pollo" };
const portions = [
  { label: "Económico", message: "una porción económica de pollo" },
  quarterPortion,
  { label: "½ pollo", message: "medio pollo" },
  { label: "Entero", message: "un pollo entero" },
];
const fulfillment = [
  { label: "Delivery", message: "con delivery" },
  { label: "Para recoger", message: "para recoger" },
];
const galleryViews = ["Vista completa", "Detalle"];
const favoritesKey = "pollos-q-delicia:favoritos-menu";
const priceFormatter = new Intl.NumberFormat("es-BO", { maximumFractionDigits: 2 });

function formatPrice(price: number) {
  return "Bs. " + priceFormatter.format(price);
}

function readFavorites(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(favoritesKey) ?? "[]");
    return Array.isArray(saved) ? saved.filter((value): value is string => typeof value === "string") : [];
  } catch {
    return [];
  }
}

export function MenuProductHero({
  categories,
  initialProduct,
}: {
  categories: [MenuCategory, ...MenuCategory[]];
  initialProduct: string | null;
}) {
  const [productId, setProductId] = useState(() => (
    categories.find((category) => category.id === initialProduct)?.products[0].id
    ?? initialProduct
    ?? categories[0].products[0].id
  ));
  const [portion, setPortion] = useState(quarterPortion);
  const [method, setMethod] = useState(fulfillment[0]);
  const [favorites, setFavorites] = useState(readFavorites);
  const [view, setView] = useState(0);
  const gallery = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();

  const category = categories.find((item) => item.products.some((product) => product.id === productId)) ?? categories[0];
  const product = category.products.find((item) => item.id === productId) ?? category.products[0];
  const name = product.accent ? product.title + " " + product.accent : product.title;
  const favorite = favorites.includes(product.id);
  const price = product.price === undefined ? undefined : formatPrice(product.price);
  const item = product.preparation ? portion.message + " " + product.preparation : product.orderItem;
  const orderItem = price ? item + " (" + price + ")" : item;
  const confirmation = price ? "¿Me confirman la disponibilidad?" : "¿Me confirman el precio y la disponibilidad?";
  const message = item
    ? "Hola, quisiera pedir " + orderItem + " " + method.message + ". " + confirmation
    : "Hola, " + product.inquiry + " Sería " + method.message + ".";
  const orderUrl = "https://wa.me/59172632801?text=" + encodeURIComponent(message);

  function chooseProduct(id: string) {
    if (id === product.id) return;
    setProductId(id);
    const url = new URL(window.location.href);
    url.searchParams.set("producto", id);
    window.history.replaceState(window.history.state, "", url);
  }

  function toggleFavorite() {
    const next = favorite ? favorites.filter((id) => id !== product.id) : [...favorites, product.id];
    setFavorites(next);
    try {
      localStorage.setItem(favoritesKey, JSON.stringify(next));
    } catch {
      // The selection remains usable for this visit when storage is unavailable.
    }
  }

  function openGallery(index: number) {
    setView(index);
    gallery.current?.showModal();
  }

  function stepGallery(direction: number) {
    setView((current) => (current + direction + galleryViews.length) % galleryViews.length);
  }

  return (
    <LazyMotion features={domAnimation}>
      <section className="catalog" data-tone={product.tone} data-category={category.id} aria-label="Menú de Pollos Q’ Delicia">
        <div className="catalog-shell">
          <div className="catalog-top">
            <p className="eyebrow">Nuestro menú</p>
            <nav className="catalog-categories" aria-label="Categorías del menú">
              {categories.map((option) => (
                <button key={option.id} type="button" aria-pressed={option.id === category.id} onClick={() => { if (option.id !== category.id) chooseProduct(option.products[0].id); }}>
                  {option.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="catalog-layout">
            <div className="catalog-intro">
              <h1 data-long={product.title.length > 10 || undefined} aria-live="polite">
                {product.title}
                {product.accent && <> <em>{product.accent}</em></>}
              </h1>
              <p>{product.description}</p>
              {price && <p className="catalog-price">{price}</p>}
              {product.preparation && (
                <div className="catalog-sides">
                  <p>Servido con</p>
                  <ul aria-label="Acompañamientos incluidos">
                    <li>Papas</li>
                    <li>Arroz</li>
                    <li>Fideo</li>
                  </ul>
                </div>
              )}
            </div>

            <figure className="catalog-media">
              <button type="button" className="catalog-stage" onClick={() => openGallery(0)} aria-label={"Ver fotos de " + name}>
                <AnimatePresence initial={false}>
                  <m.span
                    aria-hidden="true" className="catalog-word" data-long={product.word.length > 10 || undefined} key={product.id + "-word"}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.3 }}
                  >
                    {product.word}
                  </m.span>
                  <m.img
                    className="catalog-photo" key={product.id} src={product.photo} alt="" draggable={false}
                    initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: 3 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -22, rotate: -2 }}
                    transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
                  />
                </AnimatePresence>
              </button>
              <figcaption className="catalog-caption">Imagen referencial</figcaption>
            </figure>

            <div className="catalog-thumbs" role="group" aria-label="Fotos del producto">
              {galleryViews.map((label, index) => (
                <button className="catalog-thumb" type="button" key={label} onClick={() => openGallery(index)} aria-label={label}>
                  <img src={product.photo} alt="" className={index ? "catalog-closeup" : undefined} />
                </button>
              ))}
              <button className="catalog-gallery-trigger" type="button" onClick={() => openGallery(0)}>
                <Images size={18} aria-hidden="true" /> Fotos
              </button>
            </div>

            <aside className="catalog-order" aria-labelledby="pedido-title">
              <div className="catalog-order-head">
                <h2 id="pedido-title">{item ? "Arma tu pedido" : "Consulta el menú"}</h2>
                <button type="button" className="catalog-icon-button catalog-heart" aria-pressed={favorite} aria-label={favorite ? "Quitar de favoritos" : "Guardar como favorito"} onClick={toggleFavorite}>
                  <Heart size={20} aria-hidden="true" />
                </button>
              </div>

              {category.products.length > 1 && (
                <fieldset>
                  <legend>{category.optionLabel ?? "Elige una opción"}</legend>
                  <div className="catalog-options" data-priced={category.products.some((option) => option.price !== undefined) || undefined}>
                    {category.products.map((option) => (
                      <label key={option.id} className="catalog-option">
                        <input type="radio" name="producto" checked={option.id === product.id} onChange={() => chooseProduct(option.id)} />
                        <span>
                          {option.price === undefined ? option.word : (
                            <><span>{option.title}</span><strong>{formatPrice(option.price)}</strong></>
                          )}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              {product.preparation && (
                <fieldset>
                  <legend>Tamaño</legend>
                  <div className="catalog-options catalog-size-options">
                    {portions.map((option) => (
                      <label key={option.label} className="catalog-option">
                        <input type="radio" name="tamano" checked={option === portion} onChange={() => setPortion(option)} />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              <fieldset>
                <legend>¿Cómo lo quieres?</legend>
                <div className="catalog-options">
                  {fulfillment.map((option) => (
                    <label key={option.label} className="catalog-option">
                      <input type="radio" name="entrega" checked={option === method} onChange={() => setMethod(option)} />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <a className="button button-red catalog-cta" href={orderUrl} target="_blank" rel="noopener">
                <MessageCircle size={19} aria-hidden="true" />
                {item ? "Pedir por WhatsApp" : "Consultar por WhatsApp"}
              </a>
              <p className="catalog-order-note">
                {price ? "Confirma la disponibilidad por WhatsApp." : "Confirma el precio y la disponibilidad por WhatsApp."}
              </p>
            </aside>
          </div>
        </div>
      </section>

      <dialog
        ref={gallery} className="catalog-gallery" aria-labelledby="gallery-title"
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            stepGallery(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className="catalog-gallery-content">
          <div className="catalog-gallery-header">
            <h2 id="gallery-title">{name}</h2>
            <button type="button" className="catalog-icon-button" onClick={() => gallery.current?.close()} aria-label="Cerrar galería"><X size={22} aria-hidden="true" /></button>
          </div>
          <div className="catalog-gallery-photo">
            <img src={product.photo} alt={name + " · " + galleryViews[view]} className={view ? "catalog-closeup" : undefined} />
          </div>
          <div className="catalog-gallery-controls">
            <button type="button" className="catalog-icon-button" onClick={() => stepGallery(-1)} aria-label="Foto anterior"><ChevronLeft size={22} aria-hidden="true" /></button>
            <p aria-live="polite">{galleryViews[view]} · {view + 1}/{galleryViews.length}</p>
            <button type="button" className="catalog-icon-button" onClick={() => stepGallery(1)} aria-label="Siguiente foto"><ChevronRight size={22} aria-hidden="true" /></button>
          </div>
        </div>
      </dialog>
    </LazyMotion>
  );
}
