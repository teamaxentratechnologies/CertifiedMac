import { POLICY_CONTENT } from '../data/content';
import { getProductBySlug } from '../data/products';

export const PAGE_TITLES: Record<string, string> = {
  '/': 'CERTIFIED MAC — Experience Mac. Experience More.',
  '/store': 'Store — CERTIFIED MAC',
  '/mac': 'Mac Lineup — CERTIFIED MAC',
  '/macbook-air': 'MacBook Air — CERTIFIED MAC',
  '/macbook-pro': 'MacBook Pro — CERTIFIED MAC',
  '/imac': 'iMac — CERTIFIED MAC',
  '/mac-mini': 'Mac mini — CERTIFIED MAC',
  '/mac-studio': 'Mac Studio — CERTIFIED MAC',
  '/mac-pro': 'Mac Pro — CERTIFIED MAC',
  '/accessories': 'Accessories — CERTIFIED MAC',
  '/offers': 'Selected Offers — CERTIFIED MAC',
  '/compare': 'Compare Mac — CERTIFIED MAC',
  '/checkout': 'Shopping Bag & Checkout — CERTIFIED MAC',
  '/support': 'Support & FAQ — CERTIFIED MAC',
  '/about': 'About — CERTIFIED MAC',
  '/contact': 'Contact — CERTIFIED MAC',
};

const CATEGORY_ROUTES = new Set([
  '/mac',
  '/macbook-air',
  '/macbook-pro',
  '/imac',
  '/mac-mini',
  '/mac-studio',
  '/mac-pro',
  '/accessories',
  '/offers',
]);

const DARK_CATEGORY_ROUTES = new Set([
  '/macbook-pro',
  '/mac-mini',
  '/mac-studio',
  '/mac-pro',
]);

export const NOT_FOUND_TITLE = 'Page Not Found — CERTIFIED MAC';

export type ResolvedRoute =
  | { kind: 'home'; path: '/'; title: string; darkTop: true }
  | { kind: 'store'; path: '/store'; title: string; darkTop: false }
  | { kind: 'category'; path: string; categoryKey: string; title: string; darkTop: boolean }
  | { kind: 'product'; path: string; slug: string; title: string; darkTop: boolean }
  | { kind: 'compare'; path: '/compare'; title: string; darkTop: false }
  | { kind: 'checkout'; path: '/checkout'; title: string; darkTop: false }
  | { kind: 'support'; path: '/support'; title: string; darkTop: false }
  | { kind: 'about'; path: '/about'; title: string; darkTop: false }
  | { kind: 'contact'; path: '/contact'; title: string; darkTop: false }
  | { kind: 'policy'; path: string; policyKey: string; title: string; darkTop: false }
  | { kind: 'not-found'; path: string; title: string; darkTop: true };

const NOT_FOUND_RESULT = (path: string): ResolvedRoute => ({
  kind: 'not-found',
  path,
  title: NOT_FOUND_TITLE,
  darkTop: true,
});

/**
 * Safely decodes each path segment of a hash route exactly ONCE.
 * Returns null if the path contains malformed percent-encoding,
 * remaining encoded/literal percent signs (double/nested encoding),
 * empty interior segments (double slashes), or encoded path separators.
 */
export function parseRouteSegments(rawPath: string): string[] | null {
  if (typeof rawPath !== 'string') return null;

  const ensuredLeading = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  if (ensuredLeading === '/') return [];

  // Allow at most a single trailing slash on non-root routes.
  const withoutTrailing =
    ensuredLeading.length > 1 && ensuredLeading.endsWith('/')
      ? ensuredLeading.slice(0, -1)
      : ensuredLeading;

  if (withoutTrailing === '' || withoutTrailing === '/') return null;

  const rawSegments = withoutTrailing.slice(1).split('/');
  const decoded: string[] = [];

  for (const segment of rawSegments) {
    if (!segment) {
      // Rejects double slashes such as /products//macbook-air-13-m4 or /store//
      return null;
    }

    let value: string;
    try {
      value = decodeURIComponent(segment);
    } catch {
      return null;
    }

    if (
      !value ||
      value.includes('%') ||
      value.includes('/') ||
      value.includes('\\') ||
      value.includes('\0')
    ) {
      return null;
    }

    decoded.push(value);
  }

  return decoded;
}

/**
 * Resolves already-decoded route segments WITHOUT performing any further URL decoding.
 */
export function resolveDecodedSegments(
  segments: string[] | null,
  fallbackPath: string
): ResolvedRoute {
  if (segments === null) {
    return NOT_FOUND_RESULT(fallbackPath || '/');
  }

  if (segments.length === 0) {
    return { kind: 'home', path: '/', title: PAGE_TITLES['/'], darkTop: true };
  }

  const normalizedPath = `/${segments.join('/')}`;

  if (segments.length === 1) {
    if (normalizedPath === '/store') {
      return { kind: 'store', path: '/store', title: PAGE_TITLES['/store'], darkTop: false };
    }
    if (CATEGORY_ROUTES.has(normalizedPath)) {
      return {
        kind: 'category',
        path: normalizedPath,
        categoryKey: segments[0],
        title: PAGE_TITLES[normalizedPath],
        darkTop: DARK_CATEGORY_ROUTES.has(normalizedPath),
      };
    }
    if (normalizedPath === '/compare') {
      return { kind: 'compare', path: '/compare', title: PAGE_TITLES['/compare'], darkTop: false };
    }
    if (normalizedPath === '/checkout') {
      return { kind: 'checkout', path: '/checkout', title: PAGE_TITLES['/checkout'], darkTop: false };
    }
    if (normalizedPath === '/support') {
      return { kind: 'support', path: '/support', title: PAGE_TITLES['/support'], darkTop: false };
    }
    if (normalizedPath === '/about') {
      return { kind: 'about', path: '/about', title: PAGE_TITLES['/about'], darkTop: false };
    }
    if (normalizedPath === '/contact') {
      return { kind: 'contact', path: '/contact', title: PAGE_TITLES['/contact'], darkTop: false };
    }
    return NOT_FOUND_RESULT(normalizedPath);
  }

  if (segments.length === 2 && segments[0] === 'products') {
    const slug = segments[1];
    const product = getProductBySlug(slug);
    if (!product) {
      return NOT_FOUND_RESULT(normalizedPath);
    }
    return {
      kind: 'product',
      path: normalizedPath,
      slug: product.slug,
      title: 'Configure Mac — CERTIFIED MAC',
      darkTop: product.surfaceTheme === 'dark',
    };
  }

  if (segments.length === 2 && segments[0] === 'policies') {
    const key = segments[1];
    if (!Object.prototype.hasOwnProperty.call(POLICY_CONTENT, key)) {
      return NOT_FOUND_RESULT(normalizedPath);
    }
    return {
      kind: 'policy',
      path: normalizedPath,
      policyKey: key,
      title: 'Policy — CERTIFIED MAC',
      darkTop: false,
    };
  }

  return NOT_FOUND_RESULT(normalizedPath);
}

/**
 * Strict single-decode route resolver preserving all 30 valid routes while rejecting
 * unknown products, unknown policies, prototype keys, trailing segments,
 * double slashes, malformed URL encoding, and double/nested percent-encoding.
 */
export function resolveRoute(rawPath: string): ResolvedRoute {
  const segments = parseRouteSegments(rawPath);
  return resolveDecodedSegments(segments, rawPath || '/');
}

/**
 * Authoritative single-decode hash parser and route resolver.
 * Decodes each path segment at most once and returns the canonical ResolvedRoute
 * so consumers never re-decode or re-resolve the parsed path.
 */
export function resolveHashLocation(hash: string): {
  route: ResolvedRoute;
  path: string;
  query: URLSearchParams;
  isMalformed: boolean;
} {
  const withoutHash = (hash || '').replace(/^#/, '');
  const raw = withoutHash || '/';
  const qIdx = raw.indexOf('?');
  const rawPath = qIdx === -1 ? raw : raw.slice(0, qIdx);
  const rawSearch = qIdx === -1 ? '' : raw.slice(qIdx + 1);

  const safeRawPath = rawPath || '/';
  const displayFallback = safeRawPath.startsWith('/') ? safeRawPath : `/${safeRawPath}`;
  const segments = parseRouteSegments(safeRawPath);
  const query = new URLSearchParams(rawSearch);

  if (segments === null) {
    return {
      route: NOT_FOUND_RESULT(displayFallback),
      path: displayFallback,
      query,
      isMalformed: true,
    };
  }

  const route = resolveDecodedSegments(segments, displayFallback);
  return {
    route,
    path: route.path,
    query,
    isMalformed: false,
  };
}

/**
 * Safely parses window.location.hash into path + query without throwing
 * on malformed percent-encoding or secondary query delimiters.
 */
export function parseHashLocation(hash: string): {
  path: string;
  query: URLSearchParams;
  isMalformed: boolean;
} {
  const { path, query, isMalformed } = resolveHashLocation(hash);
  return { path, query, isMalformed };
}

