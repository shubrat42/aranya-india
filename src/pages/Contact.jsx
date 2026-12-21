import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { BRAND, SERVICES, SHOWROOMS, FAQS } from '../data/content.js';

const INTERESTS = [
  'Furniture enquiry',
  'Interior consultation',
  'Full home interiors',
  'Trade & projects',
  'Customer support',
];

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  interest: 'Furniture enquiry',
  city: '',
  message: '',
  consent: false,
};

const scrollToEnquiry = () => {
  window.setTimeout(() => {
    const section = document.getElementById('enquiry');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 60);
};

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const setField = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: '' }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    const digits = form.phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(digits)) next.phone = 'Enter a 10-digit Indian mobile number.';
    if (form.city.trim().length < 2) next.city = 'Please enter your city.';
    if (form.message.trim().length < 10) next.message = 'Tell us a little more (at least 10 characters).';
    if (!form.consent) next.consent = 'Please agree to be contacted about your enquiry.';
    return next;
  };

  const submitEnquiry = (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const id = `ENQ-${Math.floor(100000 + Math.random() * 900000)}`;
    const entry = { id, ...form, createdAt: new Date().toISOString() };
    try {
      const existing = JSON.parse(window.localStorage.getItem('aranya-enquiries') || '[]');
      window.localStorage.setItem('aranya-enquiries', JSON.stringify([...existing, entry]));
    } catch {
      /* ignore storage errors */
    }
    setSubmitted({ id, firstName: form.name.trim().split(' ')[0], interest: form.interest });
    setForm(EMPTY_FORM);
  };

  const bookService = (title) => {
    const interest = title === 'Design Walkthrough' ? 'Interior consultation' : 'Full home interiors';
    setSubmitted(null);
    setForm((previous) => ({
      ...previous,
      interest,
      message: `I would like to book the ${title}. Please share the next available slot and what you need from me. `,
    }));
    scrollToEnquiry();
  };

  const bookVisit = (room) => {
    setSubmitted(null);
    setForm((previous) => ({
      ...previous,
      interest: 'Furniture enquiry',
      city: room.city,
      message: `I would like to book a visit to the ${room.city} ${room.tag.toLowerCase()}. Please suggest a convenient time. `,
    }));
    scrollToEnquiry();
  };

  return (
    <>
      <section className="contact-hero">
        <div className="contact-hero__inner">
          <div className="contact-hero__top">
            <span className="mono-label">Contact — We are here to help</span>
            <span className="mono-label">Mon–Sat · 10:00 am – 7:00 pm IST</span>
          </div>
          <Reveal>
            <h1>Contact</h1>
          </Reveal>
          <div className="contact-hero__row">
            <Reveal>
              <p className="lead">
                Let’s connect. Whether you have a room in mind, a question about an order, or simply want to run an
                idea past someone who loves furniture, we are here to talk.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <a href="#enquiry" className="btn btn--dark">
                Start an enquiry <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
          </div>
          <Reveal className="contact-hero__img" delay={120}>
            <img src="/images/pune-bedroom.webp" alt="A calm, wood-filled bedroom designed by Aranya with warm daylight and clean lines" loading="eager" />
            <span className="mono-label mono-label--light">Aranya House, Jaipur — open Monday to Saturday</span>
          </Reveal>
        </div>
      </section>

      <section className="section contact-details" id="reach-us">
        <div className="split">
          <div className="rail">
            <span className="rail__plus">+</span>
            <span className="mono-label">/ 01 — Reach us</span>
          </div>
          <div>
            <Reveal>
              <h2 className="display-md">We’d love to hear from you.</h2>
            </Reveal>
            <div className="contact-details__grid">
              <div className="contact-lines">
                <Reveal className="contact-line">
                  <span className="mono-label">Email</span>
                  <a href={`mailto:${BRAND.email}`} className="contact-line__big">{BRAND.email}</a>
                  <p>For orders, press, collaborations and everything in between.</p>
                </Reveal>
                <Reveal className="contact-line" delay={70}>
                  <span className="mono-label">Call the studio</span>
                  <a href={`tel:${BRAND.phoneHref}`} className="contact-line__big">{BRAND.phone}</a>
                  <p>Design advice and consultations. Mon–Sat, 10 am – 7 pm IST.</p>
                </Reveal>
                <Reveal className="contact-line" delay={140}>
                  <span className="mono-label">Customer support</span>
                  <a href={`tel:${BRAND.supportHref}`} className="contact-line__big">{BRAND.support}</a>
                  <p>Order updates, delivery scheduling, assembly and aftercare.</p>
                </Reveal>
                <Reveal className="contact-line" delay={210}>
                  <span className="mono-label">Write or visit</span>
                  <p className="contact-line__big contact-line__big--text">
                    Aranya House, 14 Prithviraj Road,
                    <br />
                    C-Scheme, Jaipur 302001, Rajasthan
                  </p>
                </Reveal>
              </div>

              <div className="contact-cities" aria-hidden="true">
                {['JAIPUR', 'BENGALURU', 'MUMBAI'].map((city) => (
                  <span className="contact-cities__word" key={city}>
                    {city.split('').map((letter, index) => (
                      <span key={`${letter}-${index}`}>{letter}</span>
                    ))}
                  </span>
                ))}
                <span className="mono-label contact-cities__note">Three studios. One standard.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--mist enquiry" id="enquiry">
        <div className="split">
          <div className="rail">
            <span className="rail__plus">+</span>
            <span className="mono-label">/ 02 — Enquiry</span>
          </div>
          <div className="enquiry__grid">
            <div className="enquiry__intro">
              <Reveal>
                <h2 className="display-lg">
                  Tell us what
                  <br />
                  you’re dreaming of.
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p>
                  Share a few details and the right person will get back to you within one working day. For interior
                  projects, attach measurements or floor plans if you have them — if not, we will come and measure.
                </p>
                <ul className="enquiry__points">
                  <li>No obligation, no hard sell</li>
                  <li>A real person replies, not a bot</li>
                  <li>Home visits across 12 cities</li>
                  <li>Custom sizes and finishes welcome</li>
                </ul>
                <div className="enquiry__call">
                  <span className="mono-label">Prefer to talk?</span>
                  <a href={`tel:${BRAND.phoneHref}`}>{BRAND.phone}</a>
                  <span>Mon–Sat · 10 am – 7 pm IST</span>
                </div>
              </Reveal>
            </div>

            <div className="enquiry__form-wrap">
              {submitted ? (
                <div className="enquiry-success" role="status">
                  <span className="cart-success__icon" aria-hidden="true">
                    <Check size={26} strokeWidth={1.6} />
                  </span>
                  <span className="mono-label">Enquiry {submitted.id}</span>
                  <h3>Thank you, {submitted.firstName}.</h3>
                  <p>
                    We have received your note about <strong>{submitted.interest.toLowerCase()}</strong>. A member of
                    our team will call or write within one working day.
                  </p>
                  <p className="cart-note">
                    This demonstration form saves your enquiry in this browser only.
                  </p>
                  <div className="enquiry-success__actions">
                    <button
                      type="button"
                      className="btn btn--dark"
                      onClick={() => setSubmitted(null)}
                    >
                      Send another enquiry <span aria-hidden="true">→</span>
                    </button>
                    <Link to="/shop" className="btn btn--outline">Explore the collection</Link>
                  </div>
                </div>
              ) : (
                <form className="enquiry-form" onSubmit={submitEnquiry} noValidate>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="c-name">Full name *</label>
                      <input
                        id="c-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(event) => setField('name', event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && <span className="field__error">{errors.name}</span>}
                    </div>
                    <div className="field">
                      <label htmlFor="c-email">Email address *</label>
                      <input
                        id="c-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(event) => setField('email', event.target.value)}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && <span className="field__error">{errors.email}</span>}
                    </div>
                    <div className="field">
                      <label htmlFor="c-phone">Mobile number *</label>
                      <input
                        id="c-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        placeholder="10 digits"
                        value={form.phone}
                        onChange={(event) => setField('phone', event.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && <span className="field__error">{errors.phone}</span>}
                    </div>
                    <div className="field">
                      <label htmlFor="c-city">City *</label>
                      <input
                        id="c-city"
                        type="text"
                        autoComplete="address-level2"
                        value={form.city}
                        onChange={(event) => setField('city', event.target.value)}
                        aria-invalid={Boolean(errors.city)}
                      />
                      {errors.city && <span className="field__error">{errors.city}</span>}
                    </div>
                    <div className="field field--full">
                      <label htmlFor="c-interest">What can we help with? *</label>
                      <select
                        id="c-interest"
                        value={form.interest}
                        onChange={(event) => setField('interest', event.target.value)}
                      >
                        {INTERESTS.map((item) => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                    </div>
                    <div className="field field--full">
                      <label htmlFor="c-message">Your message *</label>
                      <textarea
                        id="c-message"
                        rows={5}
                        placeholder="Tell us about your space, timeline, budget or the piece you have in mind…"
                        value={form.message}
                        onChange={(event) => setField('message', event.target.value)}
                        aria-invalid={Boolean(errors.message)}
                      />
                      {errors.message && <span className="field__error">{errors.message}</span>}
                    </div>
                  </div>
                  <label className="checkbox">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(event) => setField('consent', event.target.checked)}
                      aria-invalid={Boolean(errors.consent)}
                    />
                    <span>I agree to be contacted by Aranya about this enquiry. My details stay with the studio.</span>
                  </label>
                  {errors.consent && <span className="field__error">{errors.consent}</span>}
                  <div className="enquiry-form__foot">
                    <button type="submit" className="btn btn--dark">
                      Send enquiry <span aria-hidden="true">↗</span>
                    </button>
                    <p className="cart-note">We reply within one working day.</p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section services" id="services">
        <div className="section-top">
          <div>
            <span className="mono-label">+ / 03 — Interior services</span>
            <Reveal>
              <h2 className="display-xl">
                Design help,
                <br />
                your way.
              </h2>
            </Reveal>
          </div>
          <Reveal className="section-top__aside" delay={100}>
            <p>
              Whether you need a second opinion on one room or a full team to handle everything, start where you are
              comfortable. Every service begins with listening.
            </p>
          </Reveal>
        </div>

        <div className="services__grid">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} className="service-card" delay={index * 90}>
              <div className="service-card__top">
                <span className="mono-label">{service.number} — Service</span>
                <span className="service-card__price">
                  {service.price === 'On request' ? 'On request' : `₹${service.price}`}
                </span>
              </div>
              <span className="mono-label service-card__note">{service.priceNote}</span>
              <h3>{service.title}</h3>
              <p className="service-card__text">{service.text}</p>
              <ul className="service-card__list">
                {service.features.map((feature) => (
                  <li key={feature}><span aria-hidden="true">—</span>{feature}</li>
                ))}
              </ul>
              <button type="button" className="arrow-link" onClick={() => bookService(service.title)}>
                Book this service <span aria-hidden="true">↗</span>
              </button>
            </Reveal>
          ))}
        </div>
        <p className="services__note mono-label">
          All prices are inclusive of GST. Service fees are adjusted against furniture orders above ₹1,00,000.
        </p>
      </section>

      <section className="section section--mist showrooms" id="showrooms">
        <div className="section-top">
          <div>
            <span className="mono-label">+ / 04 — Visit us</span>
            <Reveal>
              <h2 className="display-xl">
                Come sit
                <br />
                with us.
              </h2>
            </Reveal>
          </div>
          <Reveal className="section-top__aside" delay={100}>
            <p>
              Photographs help, but cushions are best tested in person. Walk into any of our three spaces, run your
              hand over the wood and stay for a cup of chai.
            </p>
          </Reveal>
        </div>

        <div className="showrooms__grid">
          {SHOWROOMS.map((room, index) => (
            <Reveal as="article" className="showroom" key={room.city} delay={index * 90}>
              <div className="showroom__media">
                <img src={room.image} alt={`${room.city} ${room.tag}`} loading="lazy" />
                <span className="mono-label">{String(index + 1).padStart(2, '0')} / 03</span>
              </div>
              <span className="mono-label">{room.tag}</span>
              <h3>{room.city}</h3>
              <p className="showroom__address">{room.address}</p>
              <p className="showroom__hours">{room.hours}</p>
              <p className="showroom__hours">
                <a href={`tel:${room.phoneHref}`}>{room.phone}</a>
              </p>
              <div className="showroom__actions">
                <a href={room.map} target="_blank" rel="noreferrer" className="text-link">
                  Get directions <span aria-hidden="true">↗</span>
                </a>
                <button type="button" className="text-link" onClick={() => bookVisit(room)}>
                  Book a visit <span aria-hidden="true">→</span>
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="split">
          <div className="rail">
            <span className="rail__plus">+</span>
            <span className="mono-label">/ 05 — Customer care</span>
          </div>
          <div>
            <div className="faq__head">
              <Reveal>
                <h2 className="display-lg">
                  Here to help,
                  <br />
                  before and after.
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p>
                  Delivery, assembly, warranty, returns or a wobbly leg three years from now — our care team is in
                  Jaipur and answers every call. For anything urgent, call{' '}
                  <a href={`tel:${BRAND.supportHref}`}>{BRAND.support}</a> or email{' '}
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
                </p>
              </Reveal>
            </div>

            <div className="accordion">
              {FAQS.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div className={`acc-item ${isOpen ? 'is-open' : ''}`} key={item.q}>
                    <button
                      type="button"
                      className="acc-item__head"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                    >
                      <span className="acc-item__no">/ 0{index + 1}</span>
                      <span className="acc-item__title">{item.q}</span>
                      <span className="acc-item__icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                    </button>
                    <div className="acc-item__panel" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                      <div className="acc-item__inner">
                        <p>{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
