import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { CATEGORIES, COLLECTIONS, PRODUCTS } from '../data/products.js';
import { BRAND } from '../data/content.js';

const SORTS = [
  ['featured', 'Sort: Featured'],
  ['price-asc', 'Price: Low to high'],
  ['price-desc', 'Price: High to low'],
  ['newest', 'Newest first'],
];

const BADGE_SCORE = { Bestseller: 4, "Editor's pick": 3, New: 2, 'Gift pick': 1 };

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawCategory = searchParams.get('category') || 'All';
  const rawCollection = searchParams.get('collection') || 'All';
  const rawSort = searchParams.get('sort') || 'featured';
  const category = CATEGORIES.includes(rawCategory) ? rawCategory : 'All';
  const collection = COLLECTIONS.includes(rawCollection) ? rawCollection : 'All';
  const sort = SORTS.some(([value]) => value === rawSort) ? rawSort : 'featured';
  const query = searchParams.get('q') || '';

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    const defaults = { category: 'All', collection: 'All', sort: 'featured', q: '' };
    if (!value || value === defaults[key]) next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const clearAll = () => setSearchParams(new URLSearchParams(), { replace: true });

  const countFor = (cat) => PRODUCTS.filter((product) => cat === 'All' || product.category === cat).length;

  const hasFilters = category !== 'All' || collection !== 'All' || query.trim() !== '';

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category;
      const matchesCollection = collection === 'All' || product.collection === collection;
      const haystack = `${product.name} ${product.category} ${product.collection} ${product.tagline} ${product.materials.join(' ')}`.toLowerCase();
      const matchesQuery = !needle || haystack.includes(needle);
      return matchesCategory && matchesCollection && matchesQuery;
    });

    const sorted = [...list];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sort === 'newest') sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id);
    else {
      sorted.sort((a, b) => (BADGE_SCORE[b.badge] || 0) - (BADGE_SCORE[a.badge] || 0) || a.id - b.id);
    }
    return sorted;
  }, [category, collection, query, sort]);

  const activeLabel = [
    category !== 'All' ? category : null,
    collection !== 'All' ? collection : null,
    query.trim() ? `“${query.trim()}”` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <>
      <section className="shop-hero">
        <div className="shop-hero__inner">
          <div className="shop-hero__top">
            <span className="mono-label">Shop — {PRODUCTS.length} pieces</span>
            <span className="mono-label">Made in Jaipur · Delivered across India</span>
          </div>
          <Reveal>
            <h1>The Collection</h1>
          </Reveal>
          <div className="shop-hero__row">
            <Reveal>
              <p>
                Sofas to sink into, tables that gather everyone, beds that make mornings slower. Every piece is made
                in our Jaipur workshop and finished by hand. Choose a category or a room to begin.
              </p>
            </Reveal>
            <Reveal className="shop-hero__quick" delay={120}>
              {['Living', 'Dining', 'Bedroom', 'Light & Object'].map((name) => (
                <button
                  key={name}
                  type="button"
                  className={`quick-link ${collection === name ? 'is-active' : ''}`}
                  onClick={() => updateParam('collection', collection === name ? 'All' : name)}
                >
                  {name} <span aria-hidden="true">↗</span>
                </button>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <div className="shop-catalog">
      <section className="shop-controls" aria-label="Filter and sort furniture">
        <div className="shop-controls__inner">
          <div className="filter-row">
            <span className="mono-label filter-row__label">Category</span>
            <div className="chips" role="group" aria-label="Filter by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${category === cat ? 'is-active' : ''}`}
                  aria-pressed={category === cat}
                  onClick={() => updateParam('category', cat)}
                >
                  {cat === 'Decor' ? 'Decor & Accessories' : cat}
                  <span>{countFor(cat)}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="filter-row filter-row--lower">
            <div className="chips chips--collections" role="group" aria-label="Filter by collection">
              <span className="mono-label filter-row__label">Collection</span>
              {COLLECTIONS.map((name) => (
                <button
                  key={name}
                  type="button"
                  className={`chip chip--plain ${collection === name ? 'is-active' : ''}`}
                  aria-pressed={collection === name}
                  onClick={() => updateParam('collection', name)}
                >
                  {name === 'All' ? 'All collections' : name}
                </button>
              ))}
            </div>
            <div className="shop-tools">
              <label className="search-box">
                <Search size={15} strokeWidth={1.6} aria-hidden="true" />
                <span className="sr-only">Search furniture</span>
                <input
                  type="search"
                  value={query}
                  placeholder="Search pieces, materials…"
                  onChange={(event) => updateParam('q', event.target.value)}
                />
                {query && (
                  <button type="button" onClick={() => updateParam('q', '')} aria-label="Clear search">
                    <X size={14} aria-hidden="true" />
                  </button>
                )}
              </label>
              <label className="sort-box">
                <span className="sr-only">Sort products</span>
                <select value={sort} onChange={(event) => updateParam('sort', event.target.value)}>
                  {SORTS.map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>
      </section>

      <section className="section shop-listing" aria-live="polite">
        <div className="shop-listing__meta">
          <span className="mono-label">
            Showing {filtered.length} of {PRODUCTS.length} pieces{activeLabel ? ` — ${activeLabel}` : ''}
          </span>
          {hasFilters && (
            <button type="button" className="text-link text-link--small" onClick={clearAll}>
              Clear all filters <span aria-hidden="true">×</span>
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="product-grid product-grid--3 shop-grid">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="shop-empty">
            <span className="cart-empty__mark" aria-hidden="true">( 0 )</span>
            <h2>Nothing matches that combination.</h2>
            <p>Try a different room or category, or clear the filters to see all {PRODUCTS.length} pieces.</p>
            <button type="button" className="btn btn--dark" onClick={clearAll}>
              Show all furniture <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </section>
      </div>

      <section className="shop-custom" aria-label="Made to measure furniture">
        <div className="shop-custom__media">
          <img src="/images/craft-workshop.webp" alt="An Aranya craftsman shaping a solid wood chair frame in the Jaipur workshop" loading="lazy" />
          <span className="mono-label mono-label--light shop-custom__tag">Made to measure — Jaipur</span>
        </div>
        <div className="shop-custom__content">
          <Reveal>
            <span className="mono-label mono-label--light">A little different?</span>
            <h2>
              If it doesn’t fit
              <br />
              your room, we’ll
              <br />
              make it fit.
            </h2>
            <p>
              Most of our sofas, beds, dining tables and cabinets can be adjusted in size, depth, fabric or finish.
              Tell us about the corner that has never quite worked, and our design team will find a way.
            </p>
            <div className="shop-custom__actions">
              <Link to="/contact#enquiry" className="btn btn--light">
                Ask about custom sizes <span aria-hidden="true">↗</span>
              </Link>
              <a href={`tel:${BRAND.phoneHref}`} className="text-link text-link--light">
                Call the studio · {BRAND.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="shop-promises">
        <div className="shop-promises__inner">
          <div><span className="mono-label">01 — Delivery</span><p>Complimentary white-glove delivery above ₹50,000, across 12 cities.</p></div>
          <div><span className="mono-label">02 — Warranty</span><p>10-year structural warranty on every frame, bed and table.</p></div>
          <div><span className="mono-label">03 — Returns</span><p>30-day easy returns on in-stock pieces, no questions asked.</p></div>
          <div><span className="mono-label">04 — Assembly</span><p>Fitted, levelled and styled in your room. Packaging taken away.</p></div>
        </div>
      </div>
    </>
  );
}
