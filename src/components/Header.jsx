import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import MenuOverlay from './MenuOverlay.jsx';
import { useCart } from '../lib/store.jsx';

export default function Header() {
  const { pathname } = useLocation();
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHome = pathname === '/';
  const isAbout = pathname === '/about';
  const overlayThreshold = isAbout ? 640 : 50;
  const overHero = (isHome || isAbout) && scrollY < overlayThreshold;
  const light = overHero;

  return (
    <>
      <header
        className={`site-header ${overHero ? 'site-header--over' : 'site-header--solid'} ${
          light ? 'site-header--light' : ''
        } ${menuOpen ? 'site-header--hidden' : ''}`}
      >
        <div className="site-header__inner">
          <Link to="/" className="site-header__brand" aria-label="Aranya — home">
            <Logo light={light} />
          </Link>
          <div className="site-header__actions">
            <button type="button" className="header-link header-bag" onClick={() => openCart()} aria-label={`Open bag, ${count} items`}>
              Bag <span className="header-bag__count">({count})</span>
            </button>
            <button
              type="button"
              className="header-link menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <span>Menu</span>
              <span className="menu-toggle__icon" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
