import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Minus, Plus, X } from 'lucide-react';
import { useCart } from '../lib/store.jsx';
import { inr } from '../data/products.js';

const FREE_SHIPPING = 50000;
const SHIPPING_FEE = 1499;

const EMPTY_FORM = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pin: '',
  payment: 'cod',
};

const PAYMENT_LABELS = {
  cod: 'Pay on delivery',
  upi: 'UPI · demo',
  card: 'Card · demo',
};

export default function CartDrawer() {
  const { items, count, subtotal, isOpen, checkoutIntent, closeCart, updateQty, removeItem, clearCart } = useCart();
  const navigate = useNavigate();
  const [view, setView] = useState('bag');
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  const deliveryFee = subtotal > 0 && subtotal < FREE_SHIPPING ? SHIPPING_FEE : 0;
  const total = subtotal + deliveryFee;

  useEffect(() => {
    if (isOpen) {
      setView(checkoutIntent ? 'checkout' : 'bag');
      setErrors({});
      setOrder(null);
    }
  }, [isOpen, checkoutIntent]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, closeCart]);

  const setField = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: '' }));
  };

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    const digits = form.phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(digits)) next.phone = 'Enter a 10-digit Indian mobile number.';
    if (form.address.trim().length < 10) next.address = 'Enter your full street address.';
    if (form.city.trim().length < 2) next.city = 'Enter your city.';
    if (form.state.trim().length < 2) next.state = 'Enter your state.';
    if (!/^\d{6}$/.test(form.pin.trim())) next.pin = 'Enter a 6-digit PIN code.';
    return next;
  };

  const placeOrder = (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const eta = new Date(Date.now() + 8 * 86400000).toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'long',
    });
    const placed = {
      id: `ARN-${Math.floor(100000 + Math.random() * 900000)}`,
      firstName: form.fullName.trim().split(' ')[0],
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      city: form.city.trim(),
      pin: form.pin.trim(),
      payment: PAYMENT_LABELS[form.payment],
      total,
      count,
      eta,
      items: items.map((item) => ({ name: item.name, qty: item.qty, selections: item.selections })),
    };
    try {
      const existing = JSON.parse(window.localStorage.getItem('aranya-orders') || '[]');
      window.localStorage.setItem('aranya-orders', JSON.stringify([...existing, { ...placed, placedAt: new Date().toISOString() }]));
    } catch {
      /* ignore storage errors */
    }
    setOrder(placed);
    setView('success');
    clearCart();
  };

  const goShopping = () => {
    closeCart();
    navigate('/shop');
  };

  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING) * 100));

  return (
    <>
      <div className={`cart-scrim ${isOpen ? 'is-open' : ''}`} onClick={closeCart} aria-hidden="true" />
      <aside
        className={`cart-drawer ${isOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        aria-hidden={!isOpen}
      >
        <div className="cart-drawer__head">
          <div className="cart-drawer__head-left">
            {view === 'checkout' && items.length > 0 ? (
              <button type="button" className="cart-back" onClick={() => setView('bag')}>
                ← Bag
              </button>
            ) : (
              <span className="mono-label">{view === 'success' ? 'Confirmed' : 'Aranya'}</span>
            )}
            <h2 className="cart-drawer__title">
              {view === 'success' ? 'Order placed' : view === 'checkout' ? 'Checkout' : `Your bag (${count})`}
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={closeCart} aria-label="Close bag">
            <X size={20} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {view === 'success' && order ? (
          <div className="cart-success">
            <span className="cart-success__icon" aria-hidden="true">
              <Check size={26} strokeWidth={1.6} />
            </span>
            <span className="mono-label">Order {order.id}</span>
            <h3>Thank you, {order.firstName}.</h3>
            <p>
              Your pieces are reserved. A design concierge will call you within one working day to confirm finishes
              and the delivery slot.
            </p>
            <dl className="cart-success__box">
              <div><dt>Order number</dt><dd>{order.id}</dd></div>
              <div><dt>Estimated delivery</dt><dd>{order.eta}</dd></div>
              <div><dt>Deliver to</dt><dd>{order.city} — {order.pin}</dd></div>
              <div><dt>Payment</dt><dd>{order.payment}</dd></div>
              <div><dt>Total</dt><dd>{inr(order.total)}</dd></div>
            </dl>
            <p className="cart-note">
              A confirmation has been prepared for {order.email}. This is a demonstration checkout; no payment was
              collected.
            </p>
            <button type="button" className="btn btn--dark btn--block" onClick={goShopping}>
              Continue exploring <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty__mark" aria-hidden="true">( 0 )</span>
            <h3>Your bag is empty.</h3>
            <p>Start with a bestseller, or browse the full collection of 23 pieces.</p>
            <button type="button" className="btn btn--dark" onClick={goShopping}>
              Explore the collection <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : view === 'bag' ? (
          <>
            <div className="cart-drawer__body">
              <div className="cart-ship">
                <p>
                  {remaining > 0 ? (
                    <>Add <strong>{inr(remaining)}</strong> more for complimentary white-glove delivery.</>
                  ) : (
                    <>Your order includes <strong>complimentary white-glove delivery</strong>.</>
                  )}
                </p>
                <div className="cart-ship__bar" aria-hidden="true">
                  <span style={{ width: `${progress}%` }} />
                </div>
              </div>

              <ul className="cart-items">
                {items.map((item) => (
                  <li key={item.key} className="cart-item">
                    <img src={item.image} alt={item.name} loading="lazy" />
                    <div className="cart-item__info">
                      <div className="cart-item__top">
                        <div>
                          <span className="mono-label">{item.category}</span>
                          <h3>{item.name}</h3>
                        </div>
                        <button
                          type="button"
                          className="cart-item__remove"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <X size={16} strokeWidth={1.6} aria-hidden="true" />
                        </button>
                      </div>
                      <p className="cart-item__options">
                        {Object.entries(item.selections).map(([key, value]) => `${key}: ${value}`).join(' · ')}
                      </p>
                      <div className="cart-item__bottom">
                        <div className="qty" aria-label={`Quantity for ${item.name}`}>
                          <button type="button" onClick={() => updateQty(item.key, item.qty - 1)} disabled={item.qty <= 1} aria-label="Decrease quantity">
                            <Minus size={13} aria-hidden="true" />
                          </button>
                          <span>{item.qty}</span>
                          <button type="button" onClick={() => updateQty(item.key, item.qty + 1)} disabled={item.qty >= 10} aria-label="Increase quantity">
                            <Plus size={13} aria-hidden="true" />
                          </button>
                        </div>
                        <span className="cart-item__price">{inr(item.unitPrice * item.qty)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="cart-summary">
                <div><span>Subtotal</span><span>{inr(subtotal)}</span></div>
                <div><span>White-glove delivery</span><span>{deliveryFee === 0 ? 'Complimentary' : inr(deliveryFee)}</span></div>
                <div className="cart-summary__total"><span>Total</span><span>{inr(total)}</span></div>
                <p>Taxes included. Assembly and packaging take-back included on every order.</p>
              </div>
            </div>
            <div className="cart-drawer__foot">
              <button type="button" className="btn btn--dark btn--block" onClick={() => setView('checkout')}>
                Proceed to checkout <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="text-link text-link--center" onClick={closeCart}>
                Continue shopping
              </button>
            </div>
          </>
        ) : (
          <form className="checkout" id="checkout-form" onSubmit={placeOrder} noValidate>
            <div className="cart-drawer__body">
              <div className="checkout__section">
                <span className="mono-label">01 — Contact</span>
                <div className="form-grid">
                  <div className="field field--full">
                    <label htmlFor="co-name">Full name</label>
                    <input id="co-name" type="text" autoComplete="name" value={form.fullName} onChange={(e) => setField('fullName', e.target.value)} aria-invalid={Boolean(errors.fullName)} />
                    {errors.fullName && <span className="field__error">{errors.fullName}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="co-email">Email</label>
                    <input id="co-email" type="email" autoComplete="email" value={form.email} onChange={(e) => setField('email', e.target.value)} aria-invalid={Boolean(errors.email)} />
                    {errors.email && <span className="field__error">{errors.email}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="co-phone">Mobile number</label>
                    <input id="co-phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="10 digits" value={form.phone} onChange={(e) => setField('phone', e.target.value)} aria-invalid={Boolean(errors.phone)} />
                    {errors.phone && <span className="field__error">{errors.phone}</span>}
                  </div>
                </div>
              </div>

              <div className="checkout__section">
                <span className="mono-label">02 — Delivery address</span>
                <div className="form-grid">
                  <div className="field field--full">
                    <label htmlFor="co-address">Street address</label>
                    <input id="co-address" type="text" autoComplete="street-address" placeholder="Flat, house no., building, street" value={form.address} onChange={(e) => setField('address', e.target.value)} aria-invalid={Boolean(errors.address)} />
                    {errors.address && <span className="field__error">{errors.address}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="co-city">City</label>
                    <input id="co-city" type="text" autoComplete="address-level2" value={form.city} onChange={(e) => setField('city', e.target.value)} aria-invalid={Boolean(errors.city)} />
                    {errors.city && <span className="field__error">{errors.city}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="co-state">State</label>
                    <input id="co-state" type="text" autoComplete="address-level1" value={form.state} onChange={(e) => setField('state', e.target.value)} aria-invalid={Boolean(errors.state)} />
                    {errors.state && <span className="field__error">{errors.state}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="co-pin">PIN code</label>
                    <input id="co-pin" type="text" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={form.pin} onChange={(e) => setField('pin', e.target.value.replace(/\D/g, ''))} aria-invalid={Boolean(errors.pin)} />
                    {errors.pin && <span className="field__error">{errors.pin}</span>}
                  </div>
                </div>
              </div>

              <div className="checkout__section">
                <span className="mono-label">03 — Payment</span>
                <div className="pay-options" role="radiogroup" aria-label="Payment method">
                  {Object.entries(PAYMENT_LABELS).map(([value, label]) => (
                    <label key={value} className={`pay-option ${form.payment === value ? 'is-selected' : ''}`}>
                      <input type="radio" name="payment" value={value} checked={form.payment === value} onChange={() => setField('payment', value)} />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
                <p className="checkout__hint">Demo checkout — no real payment is collected and no order is shipped.</p>
              </div>

              <div className="cart-summary">
                <div><span>{count} {count === 1 ? 'piece' : 'pieces'}</span><span>{inr(subtotal)}</span></div>
                <div><span>White-glove delivery</span><span>{deliveryFee === 0 ? 'Complimentary' : inr(deliveryFee)}</span></div>
                <div className="cart-summary__total"><span>Total</span><span>{inr(total)}</span></div>
              </div>
            </div>
            <div className="cart-drawer__foot">
              <button type="submit" className="btn btn--dark btn--block">
                Place order · {inr(total)} <span aria-hidden="true">→</span>
              </button>
              <p className="cart-note">By placing this order you agree to our delivery, return and care terms.</p>
            </div>
          </form>
        )}
      </aside>
    </>
  );
}
