import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { ChevronDown, ImageOff, Plus } from "lucide-react";
import { menuCategories, type CatalogProduct } from "@/src/catalog";
import { formatPrice } from "@/src/order";

export function MenuProductHero({
  product, products, quantity, onSelect, onAdd,
}: {
  product: CatalogProduct;
  products: CatalogProduct[];
  quantity: number;
  onSelect: (id: number) => void;
  onAdd: (product: CatalogProduct) => void;
}) {
  const reduceMotion = useReducedMotion();
  const category = menuCategories[product.category];
  const featurePhoto = product.id === 32 ? "/assets/menu-broaster.webp"
    : product.id === 36 ? "/assets/menu-spiedo.webp"
    : product.photo;

  return (
    <div className="catalog-showcase" data-category={product.category}>
      <div className="catalog-intro">
        <h2>{category}</h2>
        {product.category === "pollo" && (
          <p>Servido con papas, arroz y fideo.</p>
        )}
        <a href="#productos" className="text-link">Ver productos</a>
      </div>

      <figure className="catalog-media">
        <div className="catalog-stage">
          <span className="catalog-word" data-long={category.length > 8 || undefined} aria-hidden="true">{category}</span>
          {featurePhoto ? (
            <LazyMotion features={domAnimation}>
              <m.img className="catalog-photo" data-thumbnail={product.photoIsThumbnail || undefined} key={product.id} src={featurePhoto} alt={product.name} decoding="async"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : .24 }} />
            </LazyMotion>
          ) : <ImageOff className="catalog-photo-placeholder" size={42} aria-hidden="true" />}
        </div>
        {featurePhoto && <figcaption>Imagen referencial</figcaption>}
      </figure>

      <aside className="catalog-buy" aria-label="Elegir producto">
        <label htmlFor="catalog-choice">Producto</label>
        <div className="catalog-choice">
          <select id="catalog-choice" value={product.id} onChange={(event) => onSelect(Number(event.target.value))}>
            {products.map((option) => (
              <option key={option.id} value={option.id}>{option.name}</option>
            ))}
          </select>
          <ChevronDown size={18} aria-hidden="true" />
        </div>
        <p className="catalog-feature-price" aria-live="polite">{formatPrice(product.priceInCents)}</p>
        <button className="button button-red catalog-feature-add" type="button" disabled={!product.available}
          aria-label={product.available ? `Agregar ${product.name} al pedido` : `${product.name} agotado`}
          onClick={() => onAdd(product)}>
          {product.available && <Plus size={19} aria-hidden="true" />}
          {product.available ? (quantity ? `Agregar al pedido (${quantity})` : "Agregar al pedido") : "Agotado"}
        </button>
      </aside>
    </div>
  );
}
