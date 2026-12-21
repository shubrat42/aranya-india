import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Minus, Plus, RotateCcw, ShieldCheck, Star, Truck } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../lib/store.jsx';
import {
  defaultSelections,
  getNextProduct,
  getProduct,
  getRelated,
  inr,
  priceFor,
} from '../data/products.js';
import { INSPIRATIONS } from '../data/content.js';

function MissingProduct() {
  return (
    <section className="not-found page-pad">
      <span className="mono-label">Piece not found</span>
      <h1>This piece has left the workshop.</h1>
      <p>It may have been renamed or retired. Explore the full collection to find its successor.</p>
      <div className="not-found__actions">
        <Link to="/shop" className="btn btn--dark">Explore the collection <span aria-hidden="true">→</span></Link>
        <Link to="/" className="btn btn--outline">Back to home</Link>
      </div>
    </section>
  );
}

function ProductDetailView({ product }) {
  const { addItem, openCart } = useCart();
  const [selections, setSelections] = useState(() => defaultSelections(product));
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [openInfo, setOpenInfo] = useState(0);
  const [pin, setPin] = useState('');
  const [pinResult, setPinResult] = useState(null);

  const unitPrice = priceFor(product, selections);
  const mrp = product.mrp ? unitPrice + (product.mrp - product.price) : null;
  const savings = mrp ? mrp - unitPrice : 0;

  const related = useMemo(() => getRelated(product, 4), [product]);
  const nextProduct = useMemo(() => getNextProduct(product), [product]);
  const story = useMemo(
    () => INSPIRATIONS.find((item) => item.slug === product.roomStory) || INSPIRATIONS[0],
    [product.roomStory],
  );
  const lookProducts = useMemo(
    () => story.products.map((slug) => getProduct(slug)).filter((item) => item && item.id !== product.id).slice(0, 3),
    [story, product.id],
  );

  const pickOption = (name, label) => setSelections((previous) => ({ ...previous, [name]: label }));

  const addToBag = (checkout = false) => {
    addItem(product, selections, qty, unitPrice);
    openCart({ checkout });
  };

  const checkPin = (event) => {
    event.preventDefault();
    const value = pin.trim();
    if (!/^[1-9]\d{5}$/.test(value)) {
      setPinResult({ ok: false, text: 'Please enter a valid 6-digit Indian PIN code.' });
      return;
    }
    const fastZones = ['11', '12', '20', '22', '30', '38', '40', '41', '50', '56', '60', '70'];
    const window = fastZones.includes(value.slice(0, 2)) ? '5–7' : '7–10';
    setPinResult({ ok: true, text: `Deliverable to ${value}. Estimated delivery in ${window} working days, with free assembly.` });
  };

  const deliveryEstimate = new Date(Date.now() + 8 * 86400000).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
  });

  const infoTabs = [
    {
      title: 'Description',
      content: (
        <div className="info-body">
          <p>{product.short}</p>
          <p>
            Every {product.name.replace(/^[A-Za-z]+ /, '')} is made to order in our Jaipur workshop and checked by hand
            before it leaves. Natural variations in grain, weave and tone are part of what makes your piece one of a
            kind.
          </p>
        </div>
      ),
    },
    {
      title: 'Dimensions',
      content: (
        <table className="spec-table">
          <tbody>
            {product.dimensions.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{value}</td>
              </tr>
            ))}
            <tr>
              <th scope="row">SKU</th>
              <td>{product.sku}</td>
            </tr>
          </tbody>
        </table>
      ),
    },
    {
      title: 'Materials & care',
      content: (
        <div className="info-body">
          <span className="mono-label">Materials</span>
          <ul className="info-list">
            {product.materials.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <span className="mono-label">Care</span>
          <ul className="info-list">
            {product.care.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      title: 'Delivery & returns',
      content: (
        <div className="info-body">
          <p>{product.delivery}</p>
          <p>
            In-stock pieces can be returned within 30 days in original condition. Made-to-order and customised pieces
            are made only for you and can be replaced only if they arrive damaged or defective.
          </p>
        </div>
      ),
    },
  ];

  return (
    <>
      <section className="pdp-head">
        <div className="pdp-head__inner">
          <nav className="breadcrumb mono-label" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/shop">Shop</Link>
            <span>/</span>
            <Link to={`/shop?category=${product.category}`}>{product.category}</Link>
            <span>/</span>
            <span aria-current="page">{product.name}</span>
          </nav>

          <div className="pdp-head__meta">
            <span className="mono-label">{product.collection} collection</span>
            <span className="mono-label">SKU {product.sku}</span>
          </div>
          <h1 className="pdp-head__title">{product.name}</h1>
          <p className="pdp-head__tagline">{product.tagline}</p>
        </div>
      </section>

      <section className="section section--pdp">
        <div className="pdp-grid">
          <div className="pdp-gallery">
            <div className="pdp-gallery__main">
              {product.images.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={`${product.name} — view ${index + 1}`}
                  className={index === activeImage ? 'is-active' : ''}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              ))}
              {product.badge && <span className={`badge ${product.badge === 'New' ? 'badge--new' : ''}`}>{product.badge}</span>}
              <span className="pdp-gallery__count mono-label">
                {String(activeImage + 1).padStart(2, '0')} / {String(product.images.length).padStart(2, '0')}
              </span>
            </div>
            <div className="pdp-gallery__thumbs" role="group" aria-label="Product images">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  className={index === activeImage ? 'is-active' : ''}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show image ${index + 1} of ${product.images.length}`}
                  aria-pressed={index === activeImage}
                >
                  <img src={image} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            <p className="mono-label pdp-gallery__caption">
              Shown in {selections[product.options[0].name]} · Hand-finished in Jaipur
            </p>
          </div>

          <div className="pdp-panel">
            <div className="pdp-panel__top">
              <span className="mono-label">{product.category}</span>
              <span className="pdp-rating">
                <Star size={13} fill="currentColor" strokeWidth={1} aria-hidden="true" />
                {product.rating} <span>({product.reviews} reviews)</span>
              </span>
            </div>

            <h2 className="pdp-panel__name">{product.name}</h2>
            <div className="pdp-price">
              <span className="pdp-price__now">{inr(unitPrice)}</span>
              {mrp && (
                <>
                  <span className="pdp-price__mrp">{inr(mrp)}</span>
                  <span className="pdp-price__save">Save {inr(savings)}</span>
                </>
              )}
            </div>
            <p className="pdp-panel__short">{product.short}</p>

            <div className="pdp-options">
              {product.options.map((option) => {
                const activeValue = selections[option.name];
                const active = option.values.find((value) => value.label === activeValue) || option.values[0];
                return (
                  <div className="option" key={option.name}>
                    <div className="option__head">
                      <span className="mono-label">{option.name}</span>
                      <span className="option__value">
                        {activeValue}
                        {active.price ? ` · ${active.price > 0 ? '+' : '−'} ${inr(Math.abs(active.price))}` : ''}
                      </span>
                    </div>
                    {option.type === 'swatch' ? (
                      <div className="swatches" role="group" aria-label={option.name}>
                        {option.values.map((value) => (
                          <button
                            key={value.label}
                            type="button"
                            className={`swatch ${activeValue === value.label ? 'is-active' : ''}`}
                            onClick={() => pickOption(option.name, value.label)}
                            aria-pressed={activeValue === value.label}
                            aria-label={value.label}
                            title={value.label}
                          >
                            <span style={{ backgroundColor: value.hex }} />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="pills" role="group" aria-label={option.name}>
                        {option.values.map((value) => (
                          <button
                            key={value.label}
                            type="button"
                            className={`pill ${activeValue === value.label ? 'is-active' : ''}`}
                            onClick={() => pickOption(option.name, value.label)}
                            aria-pressed={activeValue === value.label}
                          >
                            {value.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pdp-buy">
              <div className="qty qty--lg" aria-label="Quantity">
                <button type="button" onClick={() => setQty((value) => Math.max(1, value - 1))} disabled={qty <= 1} aria-label="Decrease quantity">
                  <Minus size={14} aria-hidden="true" />
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty((value) => Math.min(10, value + 1))} disabled={qty >= 10} aria-label="Increase quantity">
                  <Plus size={14} aria-hidden="true" />
                </button>
              </div>
              <button type="button" className="btn btn--dark pdp-buy__add" onClick={() => addToBag(false)}>
                Add to bag — {inr(unitPrice * qty)} <span aria-hidden="true">→</span>
              </button>
            </div>
            <button type="button" className="btn btn--outline btn--block" onClick={() => addToBag(true)}>
              Buy now <span aria-hidden="true">↗</span>
            </button>

            <form className="pdp-pin" onSubmit={checkPin} noValidate>
              <label htmlFor="pdp-pin" className="mono-label">Check delivery</label>
              <div className="pdp-pin__row">
                <input
                  id="pdp-pin"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter 6-digit PIN code"
                  value={pin}
                  onChange={(event) => {
                    setPin(event.target.value.replace(/\D/g, ''));
                    if (pinResult) setPinResult(null);
                  }}
                  aria-invalid={pinResult ? !pinResult.ok : false}
                />
                <button type="submit" className="btn btn--outline btn--small">Check</button>
              </div>
              {pinResult && (
                <p className={`pdp-pin__result ${pinResult.ok ? 'is-ok' : 'is-error'}`} role="status">
                  {pinResult.ok && <Check size={14} aria-hidden="true" />}
                  {pinResult.text}
                </p>
              )}
            </form>

            <ul className="pdp-trust">
              <li><Truck size={17} strokeWidth={1.5} aria-hidden="true" /><span>Free white-glove delivery above ₹50,000 · Est. {deliveryEstimate}</span></li>
              <li><ShieldCheck size={17} strokeWidth={1.5} aria-hidden="true" /><span>10-year structural warranty on frame and joinery</span></li>
              <li><RotateCcw size={17} strokeWidth={1.5} aria-hidden="true" /><span>30-day returns on in-stock pieces</span></li>
            </ul>

            <div className="pdp-info">
              {infoTabs.map((tab, index) => {
                const isOpen = openInfo === index;
                return (
                  <div className={`pdp-info__item ${isOpen ? 'is-open' : ''}`} key={tab.title}>
                    <button
                      type="button"
                      className="pdp-info__head"
                      onClick={() => setOpenInfo(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <span>{tab.title}</span>
                      <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                    </button>
                    <div className="pdp-info__panel" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                      <div className="pdp-info__inner">{tab.content}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section pdp-story">
        <div className="split">
          <div className="rail">
            <span className="rail__plus">+</span>
            <span className="mono-label">/ The story</span>
          </div>
          <div>
            <Reveal>
              <h2 className="display-md">{product.storyTitle}</h2>
            </Reveal>
            <div className="pdp-story__cols">
              {product.story.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={index * 100}>
                  <p className={index === 0 ? 'lead' : ''}>{paragraph}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="pdp-story__sig" delay={120}>
              <span className="mono-label">Designed in Jaipur</span>
              <span className="mono-label">Built by hand</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pdp-images" aria-label={`${product.name} in detail`}>
        <span className="pdp-images__cross pdp-images__cross--one" aria-hidden="true">+</span>
        <span className="pdp-images__cross pdp-images__cross--two" aria-hidden="true">+</span>
        <Reveal as="figure" className="pdp-figure">
          <img src={product.images[1]} alt={`${product.name} styled in a room`} loading="lazy" />
          <figcaption className="mono-label">In the home — {story.title}, {story.location}</figcaption>
        </Reveal>
        <Reveal as="figure" className="pdp-figure" delay={100}>
          <img src={product.images[2]} alt={`${product.name} in a styled interior`} loading="lazy" />
          <figcaption className="mono-label">Styled with quiet woods & warm light</figcaption>
        </Reveal>
      </section>

      <section className="section section--mist pdp-home" aria-label="Interior inspiration">
        <div className="section-top">
          <div>
            <span className="mono-label">+ / In the home</span>
            <Reveal>
              <h2 className="display-xl">
                See it live
                <br />
                in a real home.
              </h2>
            </Reveal>
          </div>
          <Reveal className="section-top__aside" delay={100}>
            <p>{story.meta}</p>
            <Link to={`/inspiration#${story.slug}`} className="arrow-link">
              View the full home story <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>

        <div className="pdp-home__grid">
          <div className="pdp-home__gallery">
            <Reveal className="pdp-home__img pdp-home__img--wide">
              <img src={story.images[1]} alt={`${story.title} interior`} loading="lazy" />
            </Reveal>
            <Reveal className="pdp-home__img pdp-home__img--tall" delay={100}>
              <img src={story.images[2]} alt={`${story.title} detail`} loading="lazy" />
            </Reveal>
          </div>
          <div className="pdp-home__side">
            <Reveal>
              <span className="mono-label">{story.location}</span>
              <h3>{story.title}</h3>
              <p className="pdp-home__lead">{story.lead}</p>
              <blockquote>
                “{story.quote}”
                <cite>— {story.quoteBy}</cite>
              </blockquote>
            </Reveal>
            <div className="pdp-home__look">
              <span className="mono-label">Shop this space</span>
              {lookProducts.map((item, index) => (
                <Reveal key={item.id} delay={index * 70}>
                  <Link to={`/shop/${item.slug}`} className="look-row">
                    <img src={item.images[0]} alt="" loading="lazy" />
                    <div>
                      <h4>{item.name}</h4>
                      <span>{inr(item.price)}</span>
                    </div>
                    <span className="look-row__arrow" aria-hidden="true">↗</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section pdp-specs">
        <div className="split">
          <div className="rail">
            <span className="rail__plus">+</span>
            <span className="mono-label">/ The details</span>
          </div>
          <div>
            <Reveal>
              <h2 className="display-lg">Good to know.</h2>
            </Reveal>
            <div className="pdp-specs__grid">
              <Reveal>
                <dl className="spec-table spec-table--large">
                  {product.dimensions.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
              <Reveal delay={100}>
                <dl className="spec-table spec-table--large">
                  <div><dt>Collection</dt><dd>{product.collection}</dd></div>
                  <div><dt>Category</dt><dd>{product.category}</dd></div>
                  <div><dt>Materials</dt><dd>{product.materials.join(', ')}</dd></div>
                  <div><dt>Assembly</dt><dd>Included, by our own team</dd></div>
                  <div><dt>Warranty</dt><dd>10 years on frame · 2 years on upholstery</dd></div>
                  <div><dt>SKU</dt><dd>{product.sku}</dd></div>
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight related">
        <div className="section-top">
          <div>
            <span className="mono-label">+ / Complete the room</span>
            <Reveal>
              <h2 className="display-lg">You may also like.</h2>
            </Reveal>
          </div>
          <Reveal className="section-top__aside" delay={100}>
            <Link to="/shop" className="arrow-link">
              View all furniture <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>
        <div className="product-grid product-grid--4">
          {related.map((item, index) => (
            <ProductCard key={item.id} product={item} index={index} />
          ))}
        </div>
      </section>

      <Link to={`/shop/${nextProduct.slug}`} className="pdp-next" aria-label={`Next piece: ${nextProduct.name}`}>
        <div className="pdp-next__inner">
          <div>
            <span className="mono-label mono-label--light">Next piece — {nextProduct.category}</span>
            <h2>{nextProduct.name}</h2>
          </div>
          <div className="pdp-next__right">
            <img src={nextProduct.images[0]} alt="" loading="lazy" />
            <span className="pdp-next__arrow" aria-hidden="true">→</span>
          </div>
        </div>
      </Link>
    </>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProduct(slug);
  if (!product) return <MissingProduct />;
  return <ProductDetailView key={product.slug} product={product} />;
}
