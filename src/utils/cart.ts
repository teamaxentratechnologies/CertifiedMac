import { PRODUCTS } from '../data/products';
import type { CartItem } from '../types';

export const MAX_ITEM_QUANTITY = 10;

const PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));

export function buildCartItemKey(
  productId: string,
  finishName: string,
  configLabel: string
): string {
  return `${productId}::${finishName}::${configLabel}`;
}

/**
 * Resolves an untrusted persisted or incoming cart entry against the
 * authoritative PRODUCTS catalogue. Never trusts persisted prices, names,
 * images, specs, themes, or composite keys.
 */
export function resolveCanonicalCartItem(
  value: unknown,
  quantityOverride?: number
): CartItem | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return null;
  }

  const raw = value as Record<string, unknown>;
  if (typeof raw.productId !== 'string' || !raw.productId.trim()) {
    return null;
  }

  const product = PRODUCT_BY_ID.get(raw.productId);
  if (!product) {
    return null;
  }

  // If slug is explicitly supplied and does not match the catalogue product, reject.
  if (raw.slug !== undefined && raw.slug !== product.slug) {
    return null;
  }

  if (typeof raw.finishName !== 'string' || typeof raw.configLabel !== 'string') {
    return null;
  }

  const finish = product.finishes.find((f) => f.name === raw.finishName);
  const config = product.configurations.find((c) => c.label === raw.configLabel);
  if (!finish || !config) {
    return null;
  }

  const canonicalPrice = product.basePriceINR + config.priceDeltaINR;
  if (
    !Number.isFinite(product.basePriceINR) ||
    product.basePriceINR < 0 ||
    !Number.isFinite(config.priceDeltaINR) ||
    !Number.isFinite(canonicalPrice) ||
    canonicalPrice < 0
  ) {
    return null;
  }

  let quantity: number;
  if (quantityOverride !== undefined) {
    if (!Number.isFinite(quantityOverride)) return null;
    const truncated = Math.trunc(quantityOverride);
    if (truncated < 1) return null;
    quantity = Math.min(truncated, MAX_ITEM_QUANTITY);
  } else {
    if (
      typeof raw.quantity !== 'number' ||
      !Number.isFinite(raw.quantity) ||
      !Number.isInteger(raw.quantity) ||
      raw.quantity < 1
    ) {
      return null;
    }
    quantity = Math.min(raw.quantity, MAX_ITEM_QUANTITY);
  }

  return {
    key: buildCartItemKey(product.id, finish.name, config.label),
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.cardImage,
    finishName: finish.name,
    finishHex: finish.hex,
    configLabel: config.label,
    chip: config.chip,
    memoryGB: config.memoryGB,
    storageGB: config.storageGB,
    unitPriceINR: canonicalPrice,
    quantity,
    surfaceTheme: product.surfaceTheme,
  };
}

/**
 * Validates, canonically re-prices, and deduplicates persisted cart entries.
 * Distinct valid product/finish/config combinations remain separate.
 * Duplicate valid records merge with quantity capped at MAX_ITEM_QUANTITY.
 */
export function sanitizeCartItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const merged = new Map<string, CartItem>();

  for (const entry of raw) {
    const canonical = resolveCanonicalCartItem(entry);
    if (!canonical) continue;

    const existing = merged.get(canonical.key);
    if (existing) {
      const nextQuantity = Math.min(
        existing.quantity + canonical.quantity,
        MAX_ITEM_QUANTITY
      );
      merged.set(canonical.key, { ...existing, quantity: nextQuantity });
    } else {
      merged.set(canonical.key, canonical);
    }
  }

  return Array.from(merged.values());
}

export function parsePersistedCart(rawJson: string | null): {
  items: CartItem[];
  wasModified: boolean;
} {
  if (!rawJson) {
    return { items: [], wasModified: false };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { items: [], wasModified: true };
  }

  if (!Array.isArray(parsed)) {
    return { items: [], wasModified: true };
  }

  const items = sanitizeCartItems(parsed);
  const wasModified = JSON.stringify(items) !== JSON.stringify(parsed);

  return { items, wasModified };
}

export function mergeAddCartItem(
  prev: CartItem[],
  incoming: unknown
): {
  next: CartItem[];
  status: 'added' | 'capped' | 'invalid';
  itemName?: string;
} {
  const canonical = resolveCanonicalCartItem(incoming, 1);
  if (!canonical) {
    return { next: prev, status: 'invalid' };
  }

  const existing = prev.find((i) => i.key === canonical.key);
  if (existing) {
    if (existing.quantity >= MAX_ITEM_QUANTITY) {
      return { next: prev, status: 'capped', itemName: canonical.name };
    }
    const next = prev.map((i) =>
      i.key === canonical.key
        ? {
            ...canonical,
            quantity: Math.min(i.quantity + 1, MAX_ITEM_QUANTITY),
          }
        : i
    );
    return { next, status: 'added', itemName: canonical.name };
  }

  return {
    next: [...prev, canonical],
    status: 'added',
    itemName: canonical.name,
  };
}

export function updateCartItemQuantity(
  prev: CartItem[],
  key: string,
  quantity: number
): CartItem[] {
  if (typeof key !== 'string' || !key || !Number.isFinite(quantity)) {
    return prev;
  }

  const normalized = Math.trunc(quantity);
  if (normalized <= 0) {
    return prev.filter((i) => i.key !== key);
  }

  const clamped = Math.min(normalized, MAX_ITEM_QUANTITY);
  return prev.map((i) => (i.key === key ? { ...i, quantity: clamped } : i));
}

export function computeCartTotals(items: CartItem[]): {
  totalCount: number;
  subtotalINR: number;
} {
  let totalCount = 0;
  let subtotalINR = 0;

  for (const item of items) {
    if (
      !Number.isFinite(item.quantity) ||
      item.quantity < 1 ||
      !Number.isFinite(item.unitPriceINR) ||
      item.unitPriceINR < 0
    ) {
      continue;
    }

    const lineTotal = item.unitPriceINR * item.quantity;
    if (!Number.isFinite(lineTotal) || lineTotal < 0) {
      continue;
    }

    totalCount += item.quantity;
    subtotalINR += lineTotal;
  }

  return {
    totalCount: Number.isFinite(totalCount) ? totalCount : 0,
    subtotalINR: Number.isFinite(subtotalINR) ? subtotalINR : 0,
  };
}
