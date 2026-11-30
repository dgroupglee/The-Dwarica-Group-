import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartContext } from './cartStore';

const STORAGE_KEY = 'dgroup_allocation_cart';

function readCart() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setItems(readCart());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore quota */
    }
  }, [hydrated, items]);

  const addItem = useCallback((item) => {
    setItems((current) => (current.some((entry) => entry.id === item.id) ? current : [...current, item]));
    setOpen(true);
  }, []);

  const removeItem = useCallback((id) => {
    setItems((current) => current.filter((entry) => entry.id !== id));
  }, []);

  const toggleItem = useCallback((item) => {
    setItems((current) => {
      const exists = current.some((entry) => entry.id === item.id);
      return exists ? current.filter((entry) => entry.id !== item.id) : [...current, item];
    });
    setOpen(true);
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({ items, open, setOpen, addItem, removeItem, toggleItem, clear }),
    [items, open, addItem, removeItem, toggleItem, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
