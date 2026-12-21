import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import Logo from './Logo.jsx';
import { BRAND } from '../data/content.js';

const SHOP_LINKS = [
  ['All furniture', '/shop'],
  ['Sofas', '/shop?category=Sofas'],
  ['Chairs', '/shop?category=Chairs'],
  ['Tables', '/shop?category=Tables'],
  ['Beds', '/shop?category=Beds'],
  ['Storage', '/shop?category=Storage'],
  ['Lighting & decor', '/shop?category=Lighting'],
];

const STUDIO_LINKS = [
  ['Our story', '/about'],
  ['Inspiration', '/inspiration'],
  ['Design services', '/contact#services'],
  ['Visit a studio', '/contact#showrooms'],
  ['The journal', '/#journal'],
];

const HELP_LINKS = [
  ['Book a consultation', '/contact#enquiry'],
  ['Delivery & assembly', '/contact#faq'],
  ['Returns & warranty', '/contact#faq'],
  ['Trade & projects', '/contact#enquiry'],
  ['Customer support', '/contact#faq'],
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const subscribe = (event) => {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError('Please enter a valid email address.');
      return;
    }
    try {
      const list = JSON.parse(window.localStorage.getItem('aranya-newsletter') || '[]');
      if (!list.includes(value)) list.push(value);
      window.localStorage.setItem('aranya-newsletter', JSON.stringify(list));
    } catch {
      /* ignore storage errors */
    }
    setError('');
    setDone(true);
    setEmail('');
  };

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="site-footer" id="site-footer">
      <div className="site-footer__watermark" aria-hidden="true">
        aranya
      </div>
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link to="/" aria-label="Aranya — home">
              <Logo light />
            </Link>
            <p>
              Furniture & interiors, made in India.
              <br />
              Designed in Jaipur since 2012.
            </p>
          </div>

          <div className="site-footer__newsletter">
            <span className="mono-label mono-label--light">The Aranya letter — monthly</span>
            <h3>Sign up for our newsletter to receive studio notes, new pieces and slow-living stories.</h3>
            {done ? (
              <p className="newsletter__success" role="status">
                Thank you. You are on the list — look out for our next letter.
              </p>
            ) : (
              <form className="newsletter" onSubmit={subscribe} noValidate>
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) setError('');
                  }}
                  aria-invalid={Boolean(error)}
                />
                <button type="submit">
                  Subscribe <span aria-hidden="true">↗</span>
                </button>
              </form>
            )}
            {error && (
              <p className="newsletter__error" role="alert">
                {error}
              </p>
            )}
          </div>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__col">
            <span className="mono-label mono-label--muted">Shop</span>
            <ul>
              {SHOP_LINKS.map(([label, to]) => (
                <li key={label}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-footer__col">
            <span className="mono-label mono-label--muted">Studio</span>
            <ul>
              {STUDIO_LINKS.map(([label, to]) => (
                <li key={label}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-footer__col">
            <span className="mono-label mono-label--muted">Help</span>
            <ul>
              {HELP_LINKS.map(([label, to]) => (
                <li key={label}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-footer__col site-footer__col--contact">
            <span className="mono-label mono-label--muted">Say hello</span>
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            <a href={`tel:${BRAND.phoneHref}`}>{BRAND.phone}</a>
            <p>{BRAND.address}</p>
            <div className="site-footer__social">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 Aranya Furniture & Interiors Pvt. Ltd.</span>
          <span className="site-footer__bottom-mid">Hand-finished in Jaipur · Shipped across India</span>
          <button type="button" className="site-footer__top-btn" onClick={toTop}>
            Back to top <ArrowUp size={14} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
