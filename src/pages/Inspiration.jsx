import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import { INSPIRATIONS } from '../data/content.js';
import { getProduct, inr } from '../data/products.js';

const ROOMS = ['All spaces', 'Living', 'Dining', 'Bedroom'];

export default function Inspiration() {
  const [room, setRoom] = useState('All spaces');

  const stories = useMemo(
    () => (room === 'All spaces' ? INSPIRATIONS : INSPIRATIONS.filter((story) => story.room === room)),
    [room],
  );

  const countFor = (name) => (name === 'All spaces' ? INSPIRATIONS.length : INSPIRATIONS.filter((story) => story.room === name).length);

  return (
    <>
      <section className="insp-hero">
        <div className="insp-hero__inner">
          <div className="insp-hero__top">
            <span className="mono-label">Inspiration — Homes we have shaped</span>
            <span className="mono-label">4 homes · 3 states · One way of living</span>
          </div>
          <Reveal>
            <h1>Inspiration</h1>
          </Reveal>
          <div className="insp-hero__row">
            <Reveal>
              <p>
                Our furniture is only half the story. The other half lives in the homes it settles into — the
                apartments, villas and courtyard houses where our clients build their everyday lives. Step inside a
                few.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <Link to="/contact#enquiry" className="btn btn--dark">
                Plan a home like this <span aria-hidden="true">↗</span>
              </Link>
            </Reveal>
          </div>

          <div className="insp-filters" role="tablist" aria-label="Filter homes by room">
            {ROOMS.map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={room === name}
                className={`chip chip--plain ${room === name ? 'is-active' : ''}`}
                onClick={() => setRoom(name)}
              >
                {name} <span>{countFor(name)}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="insp-stories">
        {stories.map((story, index) => {
          const products = story.products.map((slug) => getProduct(slug)).filter(Boolean);
          return (
            <article
              className={`insp-story insp-story--${index % 2 === 0 ? 'odd' : 'even'}`}
              id={story.slug}
              key={story.slug}
            >
              <div className="insp-story__inner">
                <div className="insp-story__head">
                  <span className="mono-label">/ 0{INSPIRATIONS.findIndex((item) => item.slug === story.slug) + 1} — {story.location}</span>
                  <div className="insp-story__title">
                    <span className="mono-label">{story.meta}</span>
                    <Reveal>
                      <h2>{story.title}</h2>
                    </Reveal>
                  </div>
                  <span className="mono-label insp-story__room">{story.room} room</span>
                </div>

                <div className="insp-story__gallery">
                  <Reveal className="insp-story__img insp-story__img--main">
                    <img src={story.images[0]} alt={`${story.title} — ${story.location}`} loading="lazy" />
                    <span className="mono-label">01 — {story.title}</span>
                  </Reveal>
                  <Reveal className="insp-story__img insp-story__img--side" delay={120}>
                    <img src={story.images[1]} alt={`${story.room} details at ${story.title}`} loading="lazy" />
                    <span className="mono-label">02 — {story.room}, in detail</span>
                  </Reveal>
                </div>

                <div className="insp-story__body">
                  <div className="insp-story__text">
                    <Reveal>
                      <p className="lead">{story.lead}</p>
                    </Reveal>
                    {story.story.map((paragraph, pIndex) => (
                      <Reveal key={paragraph.slice(0, 26)} delay={pIndex * 80}>
                        <p>{paragraph}</p>
                      </Reveal>
                    ))}
                    <Reveal className="insp-story__quote" delay={100}>
                      <blockquote>“{story.quote}”</blockquote>
                      <cite className="mono-label">— {story.quoteBy}</cite>
                    </Reveal>
                  </div>

                  <div className="insp-story__look">
                    <span className="mono-label">Shop this space — {products.length} pieces</span>
                    <div className="look-list">
                      {products.map((item, pIndex) => (
                        <Reveal key={item.id} delay={pIndex * 70}>
                          <Link to={`/shop/${item.slug}`} className="look-row look-row--large">
                            <img src={item.images[0]} alt="" loading="lazy" />
                            <div>
                              <span className="mono-label">{item.category}</span>
                              <h4>{item.name}</h4>
                              <span className="look-row__price">{inr(item.price)}</span>
                            </div>
                            <span className="look-row__arrow" aria-hidden="true">↗</span>
                          </Link>
                        </Reveal>
                      ))}
                    </div>
                    <Link to={`/shop?collection=${encodeURIComponent(story.room === 'Light & Object' ? 'Light & Object' : story.room)}`} className="arrow-link">
                      Explore the {story.room.toLowerCase()} collection <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <section className="page-cta page-cta--inspiration" aria-label="Start your home story">
        <div className="page-cta__shade" aria-hidden="true" />
        <div className="page-cta__inner">
          <span className="mono-label mono-label--light">Your home, next</span>
          <Reveal>
            <h2>
              Every home has
              <br />
              a story. Let’s
              <br />
              write yours.
            </h2>
          </Reveal>
          <div className="page-cta__actions">
            <Link to="/contact#enquiry" className="btn btn--light">Start with a conversation <span aria-hidden="true">↗</span></Link>
            <Link to="/shop" className="btn btn--ghost-light">Browse the collection</Link>
          </div>
        </div>
      </section>
    </>
  );
}
