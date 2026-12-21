import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import CountUp from '../components/CountUp.jsx';
import { STATS, PHILOSOPHY, MATERIALS, MAKING_STEPS, PEOPLE, RECOGNITION } from '../data/content.js';

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero__inner">
          <div className="about-hero__top">
            <span className="mono-label mono-label--light">About — The studio, Est. 2012</span>
            <span className="mono-label mono-label--light">Jaipur, Rajasthan · 26.91° N</span>
          </div>

          <h1 className="about-hero__title">About</h1>

          <div className="about-hero__row">
            <Reveal>
              <p className="about-hero__lead">
                We are a Jaipur-born furniture and interior design studio. We make honest, enduring pieces for
                contemporary Indian homes — and we make them with our own hands.
              </p>
            </Reveal>
            <span className="mono-label mono-label--light about-hero__scroll">Scroll to read ↓</span>
          </div>

          <div className="about-hero__gallery">
            <Reveal className="about-hero__img about-hero__img--main">
              <img
                src="/images/living-gallery.webp"
                alt="A calm, art-filled living room with a low sofa and warm wood furniture"
                loading="eager"
              />
              <span className="mono-label mono-label--light">The Sharma home, Jaipur — a living room full of light</span>
            </Reveal>
            <Reveal className="about-hero__img about-hero__img--side" delay={140}>
              <img src="/images/craft-artisan.webp" alt="An Aranya artisan hand-carving a wooden panel in Sarangpur" loading="lazy" />
              <span className="mono-label mono-label--light">Sarangpur, Rajasthan — a jaali panel takes shape</span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section story" id="story">
        <div className="split">
          <div className="rail">
            <span className="rail__plus">+</span>
            <span className="mono-label">/ 01 — Our story</span>
          </div>
          <div>
            <Reveal>
              <h2 className="display-md">
                We began with one lathe, six karigars and a stubborn belief in Indian craft.
              </h2>
            </Reveal>
            <div className="story__cols">
              <Reveal>
                <p className="lead">
                  In 2012, Meera Rathore and Kabir Sethi rented a 400 sq ft workshop in Jaipur&rsquo;s Brahmpuri. Meera
                  was an architect tired of specifying furniture that arrived flat-packed and fell apart. Kabir was a
                  third-generation woodworker whose family had been shaping sheesham for seventy years.
                </p>
                <p>
                  Their first order was a single dining table for a neighbour. It took eleven days. She still has it.
                  That table set the template for everything since: solid wood, joinery that can be repaired, finishes
                  that feel like wood, and a price that reflects the work — no more, no less.
                </p>
              </Reveal>
              <Reveal delay={120}>
                <p>
                  Fourteen years later, our studio has grown into a family of 38 karigars, designers, upholsterers and
                  delivery specialists. We have furnished more than 1,200 homes, from Mumbai apartments to Kerala
                  backwater houses to Delhi farmhouses.
                </p>
                <p>
                  What has not changed is where we begin: with a conversation in your home, and with wood that has
                  been chosen by hand.
                </p>
                <p className="signature">
                  Meera Rathore &amp; Kabir Sethi
                  <span>Founders, Aranya</span>
                </p>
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

            <Reveal className="story__banner">
              <img
                src="/images/living-bright.webp"
                alt="A bright, high-ceilinged living room with soft white seating and tall windows"
                loading="lazy"
              />
              <div className="story__banner-caption">
                <span className="mono-label">The first workshop — Brahmpuri, Jaipur, 2012</span>
                <span className="mono-label">Still there. A little bigger now.</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--mist philosophy" id="philosophy">
        <div className="section-top">
          <div>
            <span className="mono-label">+ / 02 — Design philosophy</span>
            <Reveal>
              <h2 className="display-xl">
                Less, but
                <br />
                made better.
              </h2>
            </Reveal>
          </div>
          <Reveal className="section-top__aside" delay={100}>
            <p>
              We do not chase seasons or trends. We design quiet, useful things that feel like they have always
              belonged in the room — and quietly refuse to leave.
            </p>
          </Reveal>
        </div>

        <div className="philosophy__grid">
          {PHILOSOPHY.map((item, index) => (
            <Reveal key={item.number} className="philosophy__item" delay={index * 90}>
              <div className="philosophy__media">
                <img src={item.image} alt={item.title} loading="lazy" />
                <span className="mono-label">{item.number}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--dark craft" id="craft">
        <div className="section-top section-top--light">
          <div>
            <span className="mono-label mono-label--light">+ / 03 — Material &amp; craft</span>
            <Reveal>
              <h2 className="display-xl">
                The hand
                <br />
                behind the form.
              </h2>
            </Reveal>
          </div>
          <Reveal className="section-top__aside" delay={100}>
            <p>
              A piece of Aranya passes through many hands before it reaches yours. We know every one of them — and
              most have been with us for more than a decade.
            </p>
          </Reveal>
        </div>

        <div className="craft__grid">
          <div className="craft__visuals">
            <Reveal className="craft__img craft__img--tall">
              <img src="/images/craft-hands.webp" alt="Close-up of an artisan carving a detailed wooden pattern by hand" loading="lazy" />
              <span className="mono-label mono-label--light">Hand-carving a lotus border — Bengaluru workshop</span>
            </Reveal>
            <div className="craft__img-row">
              <Reveal className="craft__img" delay={100}>
                <img src="/images/craft-workshop.webp" alt="A craftsman shaping a chair frame in the workshop" loading="lazy" />
                <span className="mono-label mono-label--light">Joinery bench, Jaipur</span>
              </Reveal>
              <Reveal className="craft__img" delay={160}>
                <img src="/images/craft-carpenter.webp" alt="A senior carpenter sanding a solid wood frame" loading="lazy" />
                <span className="mono-label mono-label--light">Sanding, before the first coat of oil</span>
              </Reveal>
            </div>
          </div>

          <div className="craft__content">
            <Reveal>
              <p className="craft__intro">
                Our workshop runs on patience. Timber is seasoned for weeks, not rushed through a kiln. Joints are
                cut by eye and checked by hand. Cane is woven strand by strand, and every cushion cover is stitched
                in-house.
              </p>
            </Reveal>
            <div className="materials">
              {MATERIALS.map((material, index) => (
                <Reveal key={material.number} className="material-row" delay={index * 60}>
                  <span className="mono-label mono-label--muted">{material.number}</span>
                  <div>
                    <h3>{material.name}</h3>
                    <p>{material.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section mission" id="mission">
        <div className="split">
          <div className="rail">
            <span className="rail__plus">+</span>
            <span className="mono-label">/ 04 — What guides us</span>
          </div>
          <div>
            <div className="mv-grid">
              <Reveal className="mv">
                <span className="mono-label">Our mission</span>
                <h2>
                  To make honest, enduring furniture that belongs in Indian homes — pieces that carry the hand of
                  the maker and the ease of modern life.
                </h2>
              </Reveal>
              <Reveal className="mv" delay={120}>
                <span className="mono-label">Our vision</span>
                <h2>
                  To become India&rsquo;s most trusted name in considered living, where craft is not a luxury but a
                  way of life.
                </h2>
              </Reveal>
            </div>
          </div>
        </div>
        <Reveal className="mission__quote">
          <span className="mono-label mono-label--light">What we believe</span>
          <p>
            A home should feel like a deep breath. Furniture should hold memories, not just cushions. And the people
            who make it should be as valued as the people who live with it.
          </p>
        </Reveal>
      </section>

      <section className="section section--tight making" id="making">
        <div className="section-top">
          <div>
            <span className="mono-label">+ / 05 — The making of a piece</span>
            <Reveal>
              <h2 className="display-lg">From log to living room.</h2>
            </Reveal>
          </div>
          <Reveal className="section-top__aside" delay={100}>
            <p>Most pieces take three to five weeks. Here is where that time goes.</p>
          </Reveal>
        </div>
        <div className="making__grid">
          {MAKING_STEPS.map((step, index) => (
            <Reveal key={step.number} className="making__step" delay={index * 80}>
              <div className="making__step-top">
                <span className="mono-label">{step.number}</span>
                <span className="making__line" aria-hidden="true" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--mist people" id="people">
        <div className="people__grid">
          <Reveal className="people__visual">
            <img src="/images/craft-carpenter.webp" alt="Aranya master carpenter Iqbal Hussain at work in the Jaipur workshop" loading="lazy" />
            <div className="people__visual-tag">
              <span className="mono-label">Jaipur workshop</span>
              <span>38 karigars · 4 craft clusters · 1 standard</span>
            </div>
          </Reveal>
          <div className="people__content">
            <span className="mono-label">+ / 06 — The people</span>
            <Reveal>
              <h2 className="display-lg">
                People of
                <br />
                the workshop.
              </h2>
            </Reveal>
            <p className="people__intro">
              Aranya is not a factory. It is a group of people who have chosen to make things well. Many of our
              karigars learned their craft from their parents; some have now taught their children.
            </p>
            <div className="people__list">
              {PEOPLE.map((person, index) => (
                <Reveal key={person.name} className="person" delay={index * 80}>
                  <span className="person__initials" aria-hidden="true">{person.initials}</span>
                  <div>
                    <h3>{person.name}</h3>
                    <span className="mono-label">{person.role}</span>
                    <p>{person.bio}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section recognition" id="recognition">
        <div className="split">
          <div className="rail">
            <span className="rail__plus">+</span>
            <span className="mono-label">/ 07 — Recognition</span>
          </div>
          <div>
            <Reveal>
              <h2 className="display-lg">Kindly noticed.</h2>
            </Reveal>
            <div className="recognition__list">
              {RECOGNITION.map((item, index) => (
                <Reveal key={item.title} className="recognition__row" delay={index * 60}>
                  <span className="mono-label mono-label--muted">/ 0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <span>{item.body}</span>
                  <span className="mono-label">{item.year}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-cta" aria-label="Visit Aranya">
        <div className="page-cta__shade" aria-hidden="true" />
        <div className="page-cta__inner">
          <span className="mono-label mono-label--light">Come see, touch and sit</span>
          <Reveal>
            <h2>
              Come home
              <br />
              to Aranya.
            </h2>
          </Reveal>
          <div className="page-cta__actions">
            <Link to="/shop" className="btn btn--light">Explore the collection <span aria-hidden="true">↗</span></Link>
            <Link to="/contact#enquiry" className="btn btn--ghost-light">Book a design consultation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
