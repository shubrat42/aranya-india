import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import CountUp from '../components/CountUp.jsx';
import ProductCard from '../components/ProductCard.jsx';
import {
  COLLECTION_META,
  PRODUCTS,
  getProduct,
} from '../data/products.js';
import {
  HERO_SLIDES,
  STATS,
  PROCESS_STEPS,
  JOURNAL,
  TESTIMONIALS,
  INSPIRATIONS,
} from '../data/content.js';

function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const total = HERO_SLIDES.length;

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setTimeout(() => setCurrent((index) => (index + 1) % total), 7000);
    return () => window.clearTimeout(timer);
  }, [current, paused, total]);

  const go = (direction) => setCurrent((index) => (index + direction + total) % total);

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') go(1);
    if (event.key === 'ArrowLeft') go(-1);
  };

  const slide = HERO_SLIDES[current];

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Aranya featured collections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
      onTouchStart={(event) => {
        touchX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchX.current === null) return;
        const delta = event.changedTouches[0].clientX - touchX.current;
        if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="hero__slides">
        {HERO_SLIDES.map((item, index) => (
          <div key={item.index} className={`hero__slide ${index === current ? 'is-active' : ''}`} aria-hidden={index !== current}>
            <img src={item.image} alt={item.alt} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} />
          </div>
        ))}
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__meta">
          <span className="mono-label mono-label--light">Aranya — {slide.eyebrow}</span>
          <span className="mono-label mono-label--light hero__meta-place">{slide.meta} · Est. 2012</span>
        </div>

        <div className="hero__main">
          <div className="hero__titleblock" key={current} aria-live="polite">
            <h1 className="hero__title">
              {slide.title.split('\n').map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <div className="hero__under">
              <p>{slide.description}</p>
              <Link to={slide.to} className="hero__cta">
                {slide.cta} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <div className="hero__side">
            <div className="hero__count">
              <span className="hero__count-current">0{current + 1}</span>
              <span className="hero__count-line" aria-hidden="true" />
              <span>0{total}</span>
            </div>
            <div className="hero__arrows">
              <button type="button" onClick={() => go(-1)} aria-label="Previous slide">
                <ArrowLeft size={19} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next slide">
                <ArrowRight size={19} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="hero__foot">
          <span className="mono-label mono-label--light hero__foot-note">Furniture & interiors, made in India</span>
          <div className="hero__progress" role="tablist" aria-label="Choose slide">
            {HERO_SLIDES.map((item, index) => (
              <button
                key={item.index}
                type="button"
                role="tab"
                aria-selected={index === current}
                aria-label={`Show slide ${index + 1}: ${item.eyebrow}`}
                className={index === current ? 'is-active' : ''}
                onClick={() => setCurrent(index)}
              >
                <span />
              </button>
            ))}
          </div>
          <span className="mono-label mono-label--light hero__foot-note">Scroll to explore ↓</span>
        </div>
      </div>
    </section>
  );
}

function Accordion({ items, defaultOpen = 0, light = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`accordion ${light ? 'accordion--light' : ''}`}>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className={`acc-item ${isOpen ? 'is-open' : ''}`} key={item.title}>
            <button
              type="button"
              className="acc-item__head"
              onClick={() => setOpen(isOpen ? -1 : index)}
              aria-expanded={isOpen}
            >
              <span className="acc-item__no">{item.number || `/ 0${index + 1}`}</span>
              <span className="acc-item__title">{item.title}</span>
              <span className="acc-item__icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
            </button>
            <div className="acc-item__panel" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
              <div className="acc-item__inner">
                <p>{item.text || item.a}</p>
                {item.bullets && (
                  <ul>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ArticleModal({ article, onClose }) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return createPortal(
    <div className="article-modal" role="dialog" aria-modal="true" aria-label={article.title}>
      <div className="article-modal__scrim" onClick={onClose} aria-hidden="true" />
      <div className="article-modal__panel">
        <div className="article-modal__bar">
          <span className="mono-label">The Journal — {article.category}</span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close article" autoFocus>
            <X size={20} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
        <div className="article-modal__scroll">
          <img src={article.image} alt="" className="article-modal__image" />
          <div className="article-modal__content">
            <span className="mono-label">{article.date} · {article.readTime}</span>
            <h2>{article.title}</h2>
            {article.body.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
            <div className="article-modal__foot">
              <Link to="/shop" className="btn btn--dark" onClick={onClose}>
                Shop the collection <span aria-hidden="true">↗</span>
              </Link>
              <button type="button" className="text-link" onClick={onClose}>Back to the journal</button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function Home() {
  const [article, setArticle] = useState(null);
  const [testimonial, setTestimonial] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTestimonial((index) => (index + 1) % TESTIMONIALS.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, []);

  const collections = useMemo(
    () =>
      ['Living', 'Dining', 'Bedroom', 'Light & Object'].map((name) => ({
        ...COLLECTION_META[name],
        name,
        count: PRODUCTS.filter((product) => product.collection === name).length,
      })),
    [],
  );

  const bestsellers = useMemo(
    () =>
      ['mehr-three-seater-sofa', 'chandni-lounge-chair', 'nandi-dining-table', 'dhoop-pendant-trio']
        .map((slug) => getProduct(slug))
        .filter(Boolean),
    [],
  );

  const quote = TESTIMONIALS[testimonial];

  return (
    <>
      <Hero />

      <section className="section intro" id="studio">
        <div className="split">
          <div className="rail">
            <span className="rail__plus">+</span>
            <span className="mono-label">/ 01 — The Studio</span>
          </div>
          <div className="intro__content">
            <Reveal>
              <h2 className="display-md intro__statement">
                Aranya is a furniture and interior design studio shaping honest homes for contemporary India.
              </h2>
            </Reveal>
            <div className="intro__cols">
              <Reveal>
                <p className="lead">
                  Founded in Jaipur in 2012, Aranya began with one lathe, six karigars and a simple belief: good
                  furniture should carry the hand of its maker and fit the way we really live.
                </p>
              </Reveal>
              <Reveal delay={120}>
                <p>
                  Today we design sofas, beds, tables and full interiors for homes across twelve cities. Every piece
                  is drawn in our studio, built in our workshop and finished with materials that age gracefully.
                </p>
                <Link to="/about" className="arrow-link">
                  About the studio <span aria-hidden="true">↗</span>
                </Link>
              </Reveal>
            </div>
            <div className="stats">
              {STATS.map((stat, index) => (
                <Reveal key={stat.label} className="stat" delay={index * 80}>
                  <span className="stat__value">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="stat__label">{stat.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight collections" id="collections">
        <div className="section-top">
          <div>
            <span className="mono-label">+ / 02 — Collections</span>
            <Reveal>
              <h2 className="display-xl">Collections</h2>
            </Reveal>
          </div>
          <Reveal className="section-top__aside" delay={100}>
            <p>Four rooms, one easy language. Start with a room, a feeling or a single piece you cannot forget.</p>
            <Link to="/shop" className="arrow-link">
              Shop all furniture <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>

        <div className="collections__grid">
          {collections.map((collection, index) => (
            <Reveal key={collection.name} className="collection-card" delay={index * 80}>
              <Link to={`/shop?collection=${encodeURIComponent(collection.name)}`}>
                <div className="collection-card__media">
                  <img src={collection.image} alt={`${collection.title} collection`} loading="lazy" decoding="async" />
                  <span className="collection-card__index mono-label">{collection.index}</span>
                  <span className="collection-card__arrow" aria-hidden="true">↗</span>
                </div>
                <div className="collection-card__row">
                  <h3>{collection.title}</h3>
                  <span className="mono-label">{collection.count} pieces</span>
                </div>
                <p>{collection.caption}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="feature-banner" aria-label="Made for the way you live">
        <div className="feature-banner__shade" aria-hidden="true" />
        <span className="feature-banner__plus feature-banner__plus--left" aria-hidden="true">+</span>
        <span className="feature-banner__plus feature-banner__plus--right" aria-hidden="true">+</span>
        <div className="feature-banner__content">
          <Reveal>
            <span className="mono-label mono-label--light">The Aranya ethos — Est. 2012, Jaipur</span>
            <h2>
              Made for the
              <br />
              way you live.
            </h2>
          </Reveal>
          <Reveal className="feature-banner__bottom" delay={140}>
            <p>
              Deep seats. Honest wood. Finishes that forgive everyday life. We design from the way our own families
              eat, rest and gather — then make it to last a generation.
            </p>
            <div className="feature-banner__actions">
              <Link to="/contact#enquiry" className="btn btn--light">
                Book a design consultation <span aria-hidden="true">↗</span>
              </Link>
              <Link to="/about" className="text-link text-link--light">
                Our design philosophy <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bestsellers" id="bestsellers">
        <div className="section-top">
          <div>
            <span className="mono-label">+ / 03 — Most loved</span>
            <Reveal>
              <h2 className="display-xl">Bestsellers</h2>
            </Reveal>
          </div>
          <Reveal className="section-top__aside" delay={100}>
            <p>Pieces our clients keep coming back for — and recommending to their neighbours.</p>
            <Link to="/shop" className="arrow-link">
              View all furniture <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>
        <div className="product-grid product-grid--4">
          {bestsellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        <div className="promise-strip">
          <span>Complimentary delivery above ₹50,000</span>
          <span>10-year frame warranty</span>
          <span>30-day returns</span>
          <span>Hand-finished in Jaipur</span>
        </div>
      </section>

      <section className="section interiors" id="inspiration">
        <div className="section-top">
          <div>
            <span className="mono-label">+ / 04 — Curated interiors</span>
            <Reveal>
              <h2 className="display-xl">
                Homes we&rsquo;ve
                <br />
                shaped.
              </h2>
            </Reveal>
          </div>
          <Reveal className="section-top__aside" delay={100}>
            <p>Real homes, real families, real weather. A look inside the spaces our furniture was made for.</p>
            <Link to="/inspiration" className="arrow-link">
              Explore all inspiration <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>

        <div className="interiors__grid">
          {INSPIRATIONS.slice(0, 3).map((story, index) => (
            <Reveal key={story.slug} className={`story-card story-card--${index + 1}`} delay={index * 80}>
              <Link to={`/inspiration#${story.slug}`}>
                <div className="story-card__media">
                  <img src={story.images[0]} alt={`${story.title}, ${story.location}`} loading="lazy" decoding="async" />
                  <span className="mono-label story-card__city">{story.location}</span>
                </div>
                <div className="story-card__row">
                  <h3>{story.title}</h3>
                  <span className="story-card__arrow" aria-hidden="true">↗</span>
                </div>
                <p>{story.lead}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="promo" aria-label="The Gather Edit">
        <div className="promo__media">
          <img src="/images/room-dining-green.webp" alt="Green dining chairs around a wooden table in a sunlit room" loading="lazy" decoding="async" />
          <span className="promo__tag mono-label">The Gather Edit · 2026</span>
        </div>
        <div className="promo__content">
          <Reveal>
            <span className="mono-label mono-label--light">A seasonal edit for the dining room</span>
            <h2>
              Long dinners.
              <br />
              Longer stories.
            </h2>
            <p className="promo__lead">
              Dining sets made for second helpings and guests who stay for one more chai. This season, every dining
              order above ₹1,20,000 arrives with complimentary styling and four handloom cushion covers.
            </p>
            <ul className="promo__list">
              <li>Six-seater tables in solid sheesham</li>
              <li>Complimentary in-home styling session</li>
              <li>Four handloom cushions, woven in Bhuj</li>
            </ul>
            <div className="promo__actions">
              <Link to="/shop?collection=Dining" className="btn btn--light">
                Shop dining sets <span aria-hidden="true">↗</span>
              </Link>
              <Link to="/contact#enquiry" className="text-link text-link--light">
                Talk to a designer <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="promo__meta">
              <span>Offer ends 31 January 2027</span>
              <span>Applied automatically at checkout</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section process" id="process">
        <div className="split">
          <div className="rail">
            <span className="rail__plus">+</span>
            <span className="mono-label">/ 05 — How we work</span>
          </div>
          <div>
            <Reveal>
              <h2 className="display-lg">
                From first sketch
                <br />
                to final cushion.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="process__intro">
                One team from first hello to housewarming. No hand-offs, no hidden costs, no mystery about where your
                furniture comes from.
              </p>
            </Reveal>
            <Accordion items={PROCESS_STEPS} defaultOpen={0} />
            <Reveal delay={100}>
              <Link to="/contact#enquiry" className="arrow-link">
                Start a project with us <span aria-hidden="true">↗</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section journal" id="journal">
        <div className="section-top">
          <div>
            <span className="mono-label">+ / 06 — The Journal</span>
            <Reveal>
              <h2 className="display-lg">
                Notes on
                <br />
                living well.
              </h2>
            </Reveal>
          </div>
          <Reveal className="section-top__aside" delay={100}>
            <p>Material guides, styling ideas and lessons from the workshop — written by the people who make your furniture.</p>
          </Reveal>
        </div>
        <div className="journal__grid">
          {JOURNAL.slice(0, 3).map((post, index) => (
            <Reveal as="article" className="journal-card" key={post.slug} delay={index * 80}>
              <div className="journal-card__media">
                <img src={post.image} alt={post.title} loading="lazy" decoding="async" />
                <span className="mono-label journal-card__cat">{post.category}</span>
              </div>
              <span className="mono-label journal-card__meta">{post.date} · {post.readTime}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <button type="button" className="text-link" onClick={() => setArticle(post)}>
                Read article <span aria-hidden="true">↗</span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section testimonials" aria-label="Client stories">
        <div className="marquee marquee--big" aria-hidden="true">
          <div className="marquee__track">
            {[0, 1, 2].map((copy) => (
              <span key={copy} className="marquee__item">
                Aranya <i>✦</i> Homes, made personal <i>✦</i>
              </span>
            ))}
          </div>
        </div>
        <div className="split testimonials__body">
          <div className="rail">
            <span className="rail__plus">+</span>
            <span className="mono-label">/ 07 — Kind words</span>
          </div>
          <div className="testimonial">
            <div className="testimonial__top">
              <span className="mono-label">Notes from our homes</span>
              <span className="mono-label">
                {String(testimonial + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
              </span>
            </div>
            <div className="testimonial__quote" key={testimonial}>
              <span className="testimonial__mark" aria-hidden="true">“</span>
              <blockquote>{quote.quote}</blockquote>
              <div className="testimonial__meta">
                <div>
                  <strong>{quote.name}</strong>
                  <span>{quote.city} · {quote.bought}</span>
                </div>
                <span className="testimonial__initials" aria-hidden="true">{quote.initials}</span>
              </div>
            </div>
            <div className="testimonial__controls">
              <div className="testimonial__dots">
                {TESTIMONIALS.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    className={index === testimonial ? 'is-active' : ''}
                    onClick={() => setTestimonial(index)}
                    aria-label={`Read testimonial from ${item.name}`}
                  >
                    <span />
                  </button>
                ))}
              </div>
              <div className="testimonial__arrows">
                <button
                  type="button"
                  onClick={() => setTestimonial((testimonial - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft size={19} strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setTestimonial((testimonial + 1) % TESTIMONIALS.length)}
                  aria-label="Next testimonial"
                >
                  <ArrowRight size={19} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {article && <ArticleModal article={article} onClose={() => setArticle(null)} />}
    </>
  );
}
