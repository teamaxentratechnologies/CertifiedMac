import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartItem } from '../types';

const STORAGE_KEY = 'certified_mac_bag_v1';
export const MAX_ITEM_QUANTITY = 10;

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

function isValidCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  const validStrings =
    typeof item.key === 'string' &&
    item.key.length > 0 &&
    typeof item.productId === 'string' &&
    item.productId.length > 0 &&
    typeof item.slug === 'string' &&
    item.slug.length > 0 &&
    typeof item.name === 'string' &&
    item.name.length > 0 &&
    typeof item.image === 'string' &&
    typeof item.finishName === 'string' &&
    typeof item.finishHex === 'string' &&
    typeof item.configLabel === 'string' &&
    typeof item.chip === 'string';

  const validNumbers =
    typeof item.unitPriceINR === 'number' &&
    Number.isFinite(item.unitPriceINR) &&
    item.unitPriceINR >= 0 &&
    typeof item.quantity === 'number' &&
    Number.isInteger(item.quantity) &&
    item.quantity >= 1 &&
    item.quantity <= MAX_ITEM_QUANTITY &&
    typeof item.memoryGB === 'number' &&
    Number.isFinite(item.memoryGB) &&
    item.memoryGB >= 0 &&
    typeof item.storageGB === 'number' &&
    Number.isFinite(item.storageGB) &&
    item.storageGB >= 0;

  const validTheme = item.surfaceTheme === 'dark' || item.surfaceTheme === 'light';

  return validStrings && validNumbers && validTheme;
}

function loadInitialItems(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCartItem);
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
    if (!Number.isFinite(incoming.unitPriceINR) || incoming.unitPriceINR < 0) return;

    const key = `${incoming.productId}::${incoming.finishName}::${incoming.configLabel}`;
    let hitCap = false;

    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        if (existing.quantity >= MAX_ITEM_QUANTITY) {
          hitCap = true;
          return prev;
        }
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: Math.min(i.quantity + 1, MAX_ITEM_QUANTITY) } : i
        );
      }
      return [...prev, { ...incoming, key, quantity: 1 }];
    });

    setToastMessage(
      hitCap
        ? `Maximum quantity (${MAX_ITEM_QUANTITY}) reached for ${incoming.name}`
        : `Added ${incoming.name} to your bag`
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (!Number.isFinite(quantity)) return;
    const normalized = Math.trunc(quantity);
    if (normalized <= 0) {
      setItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.key === key ? { ...i, quantity: Math.min(normalized, MAX_ITEM_QUANTITY) } : i))
    );
  }, []);

  const clearBag = useCallback(() => setItems([]), []);
  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);
  const dismissToast = useCallback(() => setToastMessage(null), []);

  const totalCount = useMemo(() => items.reduce((acc, i) => acc + i.quantity, 0), [items]);
  const subtotalINR = useMemo(
    () => items.reduce((acc, i) => acc + i.unitPriceINR * i.quantity, 0),
    [items]
  );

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
