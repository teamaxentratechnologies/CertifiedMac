import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { CartItem } from '../types';
import {
  computeCartTotals,
  MAX_ITEM_QUANTITY,
  mergeAddCartItem,
  parsePersistedCart,
  updateCartItemQuantity,
} from '../utils/cart';

const STORAGE_KEY = 'certified_mac_bag_v1';
export { MAX_ITEM_QUANTITY };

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
    const { items, wasModified } = parsePersistedCart(raw);
    if (wasModified) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        // Ignore storage quota issues gracefully
      }
    }
    return items;
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadInitialItems());
  const itemsRef = useRef<CartItem[]>(items);
  const [isOpen, setIsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    itemsRef.current = items;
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
    const result = mergeAddCartItem(itemsRef.current, incoming);
    if (result.status === 'invalid') {
      return;
    }

    if (result.status === 'added') {
      itemsRef.current = result.next;
      setItems(result.next);
      setToastMessage(`Added ${result.itemName} to your bag`);
      return;
    }

    setToastMessage(`Maximum quantity (${MAX_ITEM_QUANTITY}) reached for ${result.itemName}`);
  }, []);

  const removeItem = useCallback((key: string) => {
    const next = itemsRef.current.filter((i) => i.key !== key);
    itemsRef.current = next;
    setItems(next);
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const next = updateCartItemQuantity(itemsRef.current, key, quantity);
    itemsRef.current = next;
    setItems(next);
  }, []);

  const clearBag = useCallback(() => {
    itemsRef.current = [];
    setItems([]);
  }, []);

  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);
  const dismissToast = useCallback(() => setToastMessage(null), []);

  const { totalCount, subtotalINR } = useMemo(() => computeCartTotals(items), [items]);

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
    [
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
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
