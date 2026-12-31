import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartItem } from '../types';

const STORAGE_KEY = 'certified_mac_bag_v1';

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotalINR: number;
  isOpen: boolean;
  toastMessage: string | null;
  openBag: () => void;
  closeBag: () => void;
  addItem: (item: Omit<CartItem, 'key' | 'quantity'>) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearBag: () => void;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadInitialItems(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadInitialItems());
  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [items]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addItem = useCallback((incoming: Omit<CartItem, 'key' | 'quantity'>) => {
    const key = `${incoming.productId}::${incoming.finishName}::${incoming.configLabel}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...incoming, key, quantity: 1 }];
    });
    setToastMessage(`Added ${incoming.name} to your bag`);
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity: Math.min(quantity, 10) } : i)));
  }, []);

  const clearBag = useCallback(() => setItems([]), []);
  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);
  const dismissToast = useCallback(() => setToastMessage(null), []);

  const totalCount = useMemo(() => items.reduce((acc, i) => acc + i.quantity, 0), [items]);
  const subtotalINR = useMemo(() => items.reduce((acc, i) => acc + i.unitPriceINR * i.quantity, 0), [items]);

  const value = useMemo(
    () => ({
      items,
      totalCount,
      subtotalINR,
      isOpen,
      toastMessage,
      openBag,
      closeBag,
      addItem,
      removeItem,
      updateQuantity,
      clearBag,
      dismissToast,
    }),
    [items, totalCount, subtotalINR, isOpen, toastMessage, openBag, closeBag, addItem, removeItem, updateQuantity, clearBag, dismissToast]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
