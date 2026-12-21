import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { useCart } from '../lib/store.jsx';
import { defaultSelections, inr, priceFor } from '../data/products.js';

export default function ProductCard({ product, index = 0, className = '' }) {
  const { addItem, openCart } = useCart();
  const selections = defaultSelections(product);
  const unitPrice = priceFor(product, selections);

  const quickAdd = (event) => {
    event.preventDefault();
    event.stopPropagation();
    addItem(product, selections, 1, unitPrice);
    openCart();
  };

  return (
    <Reveal as="article" className={`product-card ${className}`} delay={(index % 3) * 90}>
      <div className="product-card__media">
        <Link to={`/shop/${product.slug}`} aria-label={`View ${product.name}`} className="product-card__images">
          <img src={product.images[0]} alt={product.name} loading="lazy" decoding="async" />
          <img
            className="product-card__alt"
            src={product.images[1]}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
        </Link>
        {product.badge && (
          <span className={`badge ${product.badge === 'New' ? 'badge--new' : ''}`}>{product.badge}</span>
        )}
        <button type="button" className="product-card__quick" onClick={quickAdd} aria-label={`Add ${product.name} to bag`}>
          <Plus size={15} strokeWidth={1.8} aria-hidden="true" />
          <span>Add to bag</span>
        </button>
      </div>
      <div className="product-card__info">
        <div className="product-card__row">
          <span className="mono-label">{product.category}</span>
          <span className="product-card__price">{inr(unitPrice)}</span>
        </div>
        <h3 className="product-card__name">
          <Link to={`/shop/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-card__tag">{product.tagline}</p>
        <div className="product-card__swatches" aria-hidden="true">
          {product.swatches.map((color) => (
            <span key={color} style={{ backgroundColor: color }} />
          ))}
          <span className="product-card__options">{product.options.length} options</span>
        </div>
      </div>
    </Reveal>
  );
}
