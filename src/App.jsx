import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './lib/store.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Shop from './pages/Shop.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Inspiration from './pages/Inspiration.jsx';
import Contact from './pages/Contact.jsx';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        const node = document.getElementById(hash.slice(1));
        if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo(0, 0);
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);

  return null;
}

function NotFound() {
  return (
    <section className="not-found page-pad">
      <span className="mono-label">Error 404</span>
      <h1>This corner is still empty.</h1>
      <p>The page you were looking for has moved, or never existed. Let us take you back to something considered.</p>
      <div className="not-found__actions">
        <Link to="/" className="btn btn--dark">Back to home <span aria-hidden="true">→</span></Link>
        <Link to="/shop" className="btn btn--outline">Explore the collection</Link>
      </div>
    </section>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <main id="main" className="site-main">
      <div className="route-fade" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:slug" element={<ProductDetail />} />
          <Route path="/inspiration" element={<Inspiration />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <ScrollManager />
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <AnimatedRoutes />
        <Footer />
        <CartDrawer />
      </CartProvider>
    </BrowserRouter>
  );
}
