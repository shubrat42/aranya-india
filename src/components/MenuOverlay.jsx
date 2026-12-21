import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { BRAND } from '../data/content.js';

const LINKS = [
  { no: '01', label: 'Home', to: '/', image: '/images/hero-living.webp', note: 'The Living Room Edit' },
  { no: '02', label: 'Shop', to: '/shop', image: '/images/col-living.webp', note: '23 considered pieces' },
  { no: '03', label: 'Inspiration', to: '/inspiration', image: '/images/indian-villa.webp', note: 'Homes we have shaped' },
  { no: '04', label: 'About', to: '/about', image: '/images/craft-artisan.webp', note: 'Craft, people & place' },
  { no: '05', label: 'Contact', to: '/contact', image: '/images/kerala-dining.webp', note: 'Visit, write or call' },
];

export default function MenuOverlay({ open, onClose }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return undefined;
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
  }, [open, onClose]);

  return (
    <div className={`menu-overlay ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="menu-overlay__top">
        <Link to="/" className="menu-overlay__brand" onClick={onClose} aria-label="Aranya — home" tabIndex={open ? 0 : -1}>
          <Logo light />
        </Link>
        <button type="button" className="menu-overlay__close" onClick={onClose} tabIndex={open ? 0 : -1}>
          <span>Close</span>
          <span className="menu-overlay__close-icon" aria-hidden="true" />
        </button>
      </div>

      <div className="menu-overlay__body">
        <nav className="menu-overlay__nav" aria-label="Main navigation">
          <ul>
            {LINKS.map((link, index) => (
              <li key={link.to} style={{ transitionDelay: open ? `${120 + index * 60}ms` : '0ms' }}>
                <Link
                  to={link.to}
                  onClick={onClose}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  tabIndex={open ? 0 : -1}
                >
                  <span className="menu-overlay__no">{link.no}</span>
                  <span className="menu-overlay__label">{link.label}</span>
                  <span className="menu-overlay__arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu-overlay__preview" aria-hidden="true">
          <div className="menu-overlay__frame">
            {LINKS.map((link, index) => (
              <img
                key={link.to}
                src={link.image}
                alt=""
                className={index === active ? 'is-active' : ''}
                loading="lazy"
              />
            ))}
            <span className="menu-overlay__frame-no">{LINKS[active].no}</span>
          </div>
          <div className="menu-overlay__caption">
            <span>{LINKS[active].note}</span>
            <span>{active + 1} / {LINKS.length}</span>
          </div>
        </div>
      </div>

      <div className="menu-overlay__foot">
        <div>
          <span className="mono-label">Write</span>
          <a href={`mailto:${BRAND.email}`} tabIndex={open ? 0 : -1}>{BRAND.email}</a>
        </div>
        <div>
          <span className="mono-label">Call</span>
          <a href={`tel:${BRAND.phoneHref}`} tabIndex={open ? 0 : -1}>{BRAND.phone}</a>
        </div>
        <div>
          <span className="mono-label">Visit</span>
          <span>Jaipur · Bengaluru · Mumbai</span>
        </div>
        <div className="menu-overlay__social">
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>Instagram</a>
          <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>Pinterest</a>
        </div>
      </div>
    </div>
  );
}
