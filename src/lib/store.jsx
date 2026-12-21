import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'aranya-bag-v1';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);
  const [checkoutIntent, setCheckoutIntent] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage can be unavailable in private mode */
    }
  }, [items]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const openCart = useCallback((options = {}) => {
    setCheckoutIntent(Boolean(options.checkout));
    setIsOpen(true);
    setToast(null);
  }, []);

  const closeCart = useCallback(() => {
    setIsOpen(false);
    setCheckoutIntent(false);
  }, []);

  const addItem = useCallback((product, selections, qty = 1, unitPrice) => {
    const key = `${product.id}::${product.options.map((o) => selections[o.name]).join('::')}`;
    setItems((previous) => {
      const existing = previous.find((item) => item.key === key);
      if (existing) {
        return previous.map((item) =>
          item.key === key ? { ...item, qty: Math.min(10, item.qty + qty) } : item,
        );
      }
      return [
        ...previous,
        {
          key,
          id: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          image: product.images[0],
          sku: product.sku,
          selections,
          unitPrice,
          qty: Math.min(10, qty),
        },
      ];
    });
    setToast(`${product.name} added to your bag`);
  }, []);

  const updateQty = useCallback((key, qty) => {
    setItems((previous) =>
      previous
        .map((item) => (item.key === key ? { ...item, qty: Math.max(1, Math.min(10, qty)) } : item))
        .filter((item) => item.qty > 0),
    );
  }, []);

  const removeItem = useCallback((key) => {
    setItems((previous) => previous.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo(() => {
    const count = items.reduce((total, item) => total + item.qty, 0);
    const subtotal = items.reduce((total, item) => total + item.unitPrice * item.qty, 0);
    return {
      items,
      count,
      subtotal,
      isOpen,
      checkoutIntent,
      toast,
      setToast,
      addItem,
      updateQty,
      removeItem,
      clearCart,
      openCart,
      closeCart,
    };
  }, [items, isOpen, checkoutIntent, toast, addItem, updateQty, removeItem, clearCart, openCart, closeCart]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <div className={`toast ${toast ? 'toast--show' : ''}`} role="status" aria-live="polite">
        <span className="toast__dot" aria-hidden="true" />
        <span>{toast || ''}</span>
        <button type="button" className="toast__view" onClick={() => openCart()}>
          View bag
        </button>
      </div>
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
