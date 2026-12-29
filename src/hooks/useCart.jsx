import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { defaultSize } from '../data/products.js';

const STORAGE_KEY = 'rawwitit-cart-v1';
const MAX_QTY = 99;
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setOpen] = useState(false);
  // False until the saved bag has been read, so checkout does not flash "empty".
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) setItems(saved);
    } catch {
      // Storage blocked or corrupted: start with an empty bag.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage blocked: the bag still works for this visit.
    }
  }, [items, ready]);

  const addItem = useCallback((product, size = defaultSize(product), qty = 1) => {
    const key = `${product.id}__${size}`;
    setItems((current) =>
      current.some((item) => item.key === key)
        ? current.map((item) => (item.key === key ? { ...item, qty: Math.min(MAX_QTY, item.qty + qty) } : item))
        : [
            ...current,
            { key, id: product.id, name: product.name, price: product.price, image: product.images[0], size, qty },
          ],
    );
  }, []);

  const removeItem = useCallback((key) => setItems((current) => current.filter((item) => item.key !== key)), []);

  const setQty = useCallback((key, qty) => {
    setItems((current) =>
      qty <= 0
        ? current.filter((item) => item.key !== key)
        : current.map((item) => (item.key === key ? { ...item, qty: Math.min(MAX_QTY, qty) } : item)),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({
      items,
      ready,
      isOpen,
      count: items.reduce((sum, item) => sum + item.qty, 0),
      subtotal: items.reduce((sum, item) => sum + item.qty * item.price, 0),
      addItem,
      removeItem,
      setQty,
      clear,
      openCart,
      closeCart,
    }),
    [items, ready, isOpen, addItem, removeItem, setQty, clear, openCart, closeCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
