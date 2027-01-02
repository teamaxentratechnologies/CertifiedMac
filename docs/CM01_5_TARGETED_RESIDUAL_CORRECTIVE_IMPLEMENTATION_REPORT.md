# CertifiedMac — CM01.5 Targeted Residual Corrective Implementation Report

- **Project:** CertifiedMac
- **Organization:** Axentra Technologies
- **Repository:** `https://github.com/teamaxentratechnologies/CertifiedMac`
- **Audited Reference Commit (external CM01.4 audit):** `e5c7a8dae67fcb1479be5d20a3bbe26e3d13de64`
- **Historical Comparison Baseline:** `a4eff918201ad4978867f675d61f59faff8f30a1`
- **Phase:** CM01.5 — Targeted Residual Corrective Implementation
- **Scope:** Strictly resolve `CM01.5-A01` (Indian mobile-number validation) and `CM01.5-A02` (single URL-decoding boundary), plus re-verify `CM01.3-A03` cart integrity and preserve all existing assets, routes, dependencies, visual design, and prior reports.

---

## 1. Pre-Change Baseline & Environment Constraints

### Environment observations
- **Local Git repository:** Not present (`.git` absent in this execution container). No local `git rev-parse`, `git diff`, commit, or push operations were executed.
- **Browser / Playwright runtime:** No Chromium, Google Chrome, or Playwright binary is installed in this container. Consequently, the live 270-test browser/viewport matrix could **not** be executed locally and remains pending external browser-based closure audit.
- **Existing documentation preserved untouched (5 files in `docs/`):**
  - `docs/CM01_BASELINE_AUDIT_REPORT.md`
  - `docs/CM01_1_CORRECTIVE_IMPLEMENTATION_REPORT.md`
  - `docs/CM01_3_FINAL_CORRECTIVE_IMPLEMENTATION_REPORT.md`
  - `docs/CM02_1_MASTER_SPECIFICATION_V2_1.md`
  - `docs/CM02_1_ARCHITECTURE_EXPANSION_PLAN_AND_ROADMAP.md`

### Pre-change verification baseline
- `bun install --frozen-lockfile`: exit `0` (`Checked 183 installs across 297 packages (no changes) [11.00ms]`)
- `bun run lint` (`tsc --noEmit`): exit `0`
- `bun run build` (`vite build` v8.4.6): exit `0` (`2170 modules transformed`, `built in 846ms`, zero warnings)
- `bun audit`: exit `0` (`No vulnerabilities found (checked 266 packages) [211.00ms]`)
- Media baseline SHA-256 recorded for all 24 image files (6 original JPEGs + 18 optimized WebPs).

---

## 2. Root Causes & Implemented Corrections

### CM01.5-A01 — Strict Indian Mobile-Number Validation (`src/utils/validation.ts`)
- **Root cause:** Previous validation matched `/^[+\d\s\-()]+$/`, unconditionally stripped all whitespace, hyphens, and parentheses via `.replace(/[\s\-()]/g, '')`, and only then tested `/^(?:\+91|91)?[6-9]\d{9}$/`. That allowed structurally malformed inputs such as `((((9876543210`, `9876543210)`, `(9876543210`, `((9876543210))`, `()9876543210`, and `98)765(43210` to pass.
- **Fix:** Replaced blind separator stripping with a strict structural grammar evaluated on the raw trimmed input **before** any normalization:
  ```ts
  const STRICT_INDIAN_MOBILE_GRAMMAR =
    /^(?:(?:\(\+91\)|\+91|\(91\)|91)[ -]?)?[6-9](?:\d{9}|\d{4}[ -]\d{5})$/;
  ```
- **Accepted grammar:**
  - Optional well-formed country-code prefix: `+91`, `(+91)`, `91`, or `(91)`, optionally followed by a single ASCII space or hyphen.
  - 10-digit Indian mobile subscriber number beginning with `6–9`, either contiguous (`\d{9}`) or grouped `5 + 5` with a single ASCII space or hyphen (`\d{4}[ -]\d{5}`).
  - Domestic 10-digit numbers beginning with `91` (e.g. `9123456789`, `9198765432`) are matched directly without consuming/stripping `91`.
- **Hardening:**
  - Uses literal `[ -]` instead of `\s` to reject embedded tabs and newlines.
  - Added `typeof raw !== 'string'` guards in both `isValidIndianMobile` and `normalizeIndianMobile`.
  - `normalizeIndianMobile(raw)` now returns `''` whenever `raw` fails the strict structural grammar.
  - `src/pages/CheckoutPage.tsx` was left untouched; it already calls `isValidIndianMobile(phone)`, preserves entered fields, renders a `role="alert"` error message, blocks receipt generation, and avoids calling `clearBag()` on failure.

### CM01.5-A02 — Single URL-Decoding Boundary (`src/utils/routes.ts`, `src/hooks/useRouter.tsx`, `src/App.tsx`, `src/components/navigation/Navbar.tsx`)
- **Root cause:** `parseHashLocation()` decoded each path segment once via `parseRouteSegments()` and returned the decoded `path`. Both `App.tsx` and `Navbar.tsx` then called `resolveRoute(path)` on that already-decoded path, invoking `decodeURIComponent()` a **second** time. Double-encoded inputs such as `/#/%2573tore`, `/#/products/%256dacbook-air-13-m4`, and `/#/policies/%2574oString` bypassed strict validation on the second pass.
- **Fix:**
  1. In `src/utils/routes.ts`:
     - `parseRouteSegments()` decodes each segment **at most once** and now rejects any decoded value that still contains `'%'` (blocking double/triple/nested percent-encoding and encoded literal percent signs), in addition to empty segments, `URIError`, `/`, `\`, `\0`, and double slashes.
     - Extracted `resolveDecodedSegments(segments, fallbackPath)` which resolves already-decoded segments with **zero** calls to `decodeURIComponent`.
     - Added `resolveHashLocation(hash)` as the single authoritative entry point that parses the hash, decodes path segments once, preserves raw query string parsing (`URLSearchParams`, including `%25` and secondary `?` inside query values), and returns the canonical `{ route, path, query, isMalformed }`.
     - Kept `resolveRoute(rawPath)` as a single-decode convenience wrapper and delegated `parseHashLocation(hash)` to `resolveHashLocation(hash)`.
  2. In `src/hooks/useRouter.tsx`:
     - `RouterProvider` now calls `resolveHashLocation(window.location.hash)` once on initialization and on `hashchange`, exposing `route: ResolvedRoute` on `RouterContextValue` alongside `path`, `query`, `isMalformed`, and `navigate`.
  3. In `src/App.tsx` and `src/components/navigation/Navbar.tsx`:
     - Removed `resolveRoute` imports and redundant re-resolution calls; both consume `route` directly from `useRouter()`.
- **Static verification via `grep` across `src/`:**
  - The sole `decodeURIComponent` call in the entire `src/` tree is inside `parseRouteSegments` (`src/utils/routes.ts:95`).
  - Neither `src/App.tsx` nor `src/components/navigation/Navbar.tsx` references `resolveRoute`.

---

## 3. Changed-File Register

| File | Reason | Scope |
| --- | --- | --- |
| `src/utils/validation.ts` | Strict raw-input structural grammar before normalization + runtime guards | `CM01.5-A01` |
| `src/utils/routes.ts` | Reject residual `%` after single decode; add `resolveDecodedSegments` & `resolveHashLocation`; delegate `parseHashLocation` | `CM01.5-A02` |
| `src/hooks/useRouter.tsx` | Call `resolveHashLocation` once and expose canonical `route` via context | `CM01.5-A02` |
| `src/App.tsx` | Read `route` directly from `useRouter()`; remove redundant `resolveRoute` | `CM01.5-A02` |
| `src/components/navigation/Navbar.tsx` | Read `route` directly from `useRouter()`; remove redundant `resolveRoute` | `CM01.5-A02` |
| `docs/CM01_5_TARGETED_RESIDUAL_CORRECTIVE_IMPLEMENTATION_REPORT.md` | Document CM01.5 corrections, verification, and limitations | Report |

**Unmodified protected files:** `package.json`, `bun.lock`, `vite.config.ts`, `src/utils/cart.ts`, `src/hooks/useCart.tsx`, `src/pages/CheckoutPage.tsx`, `src/pages/ProductDetailPage.tsx`, `src/data/*`, `src/components/animations/*`, all 6 original JPEGs, all 18 optimized WebPs, and all 5 prior documentation files in `docs/`.

---

## 4. Verification Results

### Programmatic Regression Suite (real production TypeScript modules bundled via `bun build` + executed in Node v22.24.0)
- **`CM01.5-A01` — Indian mobile validation:**
  - **18/18** accepted valid inputs passed (`9876543210`, `9123456789`, `9198765432`, `8123456789`, `7123456789`, `6123456789`, `+919876543210`, `919876543210`, `+91 98765 43210`, `+91-91234-56789`, `(+91) 91987-65432`, `(+91)9876543210`, `(91) 91234 56789`, `(91)9876543210`, `98765 43210`, `98765-43210`, plus trimmed variants), with exact normalized outputs preserving leading `91` on 10-digit domestic numbers.
  - **34/34** rejected malformed inputs failed (including `""`, `"   "`, `((((9876543210`, `9876543210)`, `(9876543210`, `((9876543210))`, `()9876543210`, `98)765(43210`, `(98765) 43210`, `(+91`, `+91) 9876543210`, `++919876543210`, `+91+9876543210`, `+449876543210`, `+929876543210`, `00919876543210`, `09876543210`, `5123456789`, `1234567890`, `987654321`, `98765432101`, `98765abc10`, `98765@43210`, `98765.43210`, `++++`, double space/hyphen, tab/newline, leading/trailing hyphen, `((+91)) 9876543210`), returning `''` from `normalizeIndianMobile`.
  - **5/5** non-string safety checks passed (`null`, `undefined`, numeric input).
- **`CM01.5-A02` — Single-decode routing:**
  - **30/30** valid routes passed through both `resolveHashLocation('#...')` and `resolveRoute(...)` (16 static + 10 products + 4 policies), plus root aliases (`""`, `"#"`, `"#/"`).
  - **29/29** single-trailing-slash variants on non-root valid routes passed.
  - **2/2** legitimate single-encoded path tests passed (`#/products/macbook%2Dair%2D13%2Dm4`, `#/%73tore`).
  - Query string edge case `#/store?q=100%25&a=b?c=d&category=macbook-air` preserved `q === '100%'`, `a === 'b?c=d'`, and `category === 'macbook-air'` without altering path resolution.
  - **28/28** invalid, malformed, prototype-key, double-slash, encoded-separator, double-encoded, and triple-encoded hashes (including `#/%2573tore`, `#/products/%256dacbook-air-13-m4`, `#/policies/%2574oString`, `#/%252573tore`, `#/products/%25256dacbook-air-13-m4`, `#/products/macbook%252Dair%252D13%252Dm4`, `#/products/%25`) returned `kind: 'not-found'`, `title: 'Page Not Found — CERTIFIED MAC'`, and `darkTop: true`. Re-passing each returned `path` through `resolveRoute` remained `'not-found'`.
  - Architectural checks confirmed `useRouter.tsx` uses `resolveHashLocation`, `App.tsx` and `Navbar.tsx` do not call `resolveRoute`, and `CheckoutPage.tsx` uses `isValidIndianMobile`.
- **`CM01.3-A03` — Cart integrity regression (no cart code modified):**
  - Verified `MAX_ITEM_QUANTITY === 10`.
  - Verified all **10/10** catalogue products resolve with canonical pricing (`basePriceINR + priceDeltaINR`), ignoring tampered `unitPriceINR`.
  - Verified duplicate merging capped at `10`, distinct finish/configuration preservation, rejection of unknown product/finish/config, cap enforcement via `mergeAddCartItem` (`'capped'`) and `updateCartItemQuantity(999 -> 10)`, removal at `0`, rejection of invalid quantities (`0`, `-1`, `-100`, `1.5`, `NaN`, `Infinity`, `-Infinity`), malformed `localStorage` JSON/type recovery to `[]` with `wasModified: true`, and finite totals.

### Post-Change Build, Lint, Audit & Media Integrity
- `bun install --frozen-lockfile`: exit `0` (`Checked 183 installs across 297 packages (no changes) [11.00ms]`)
- `bun run lint` (`tsc --noEmit`): exit `0`
- `bun run build` (`vite build` v8.4.6): exit `0` (`2170 modules transformed`, `built in 807ms`, zero warnings)
  - `dist/index.html`: `3.12 kB` (gzip `1.12 kB`)
  - `dist/assets/index-BoUpU3_t.css`: `65.94 kB` (gzip `11.32 kB`)
  - `dist/assets/index-Dq97T2JJ.js`: `128.53 kB` (gzip `26.90 kB`)
  - `dist/assets/useRouter-Ub1WIUJm.js`: `44.69 kB` (gzip `15.51 kB`)
  - `dist/assets/CheckoutPage-CXA-Bz4l.js`: `21.61 kB` (gzip `4.48 kB`)
  - `dist/assets/ProductDetailPage-BFUZNDXD.js`: `18.78 kB` (gzip `4.18 kB`)
  - `dist/assets/vendor-gsap-DT9e1gSk.js`: `137.80 kB` (gzip `50.91 kB`)
  - `dist/assets/vendor-motion-CA2e91dk.js`: `164.49 kB` (gzip `58.23 kB`)
  - `dist/assets/vendor-react-kI6d5EOD.js`: `430.19 kB` (gzip `129.53 kB`)
- `bun audit`: exit `0` (`No vulnerabilities found (checked 266 packages) [213.00ms]`)
- Applet verification: `compile_applet` succeeded and `lint_applet` (`tsc --noEmit`) succeeded.
- **Media byte-for-byte SHA-256 check:** `24/24` files matched baseline (`6` original JPEGs + `18` optimized WebPs in `src/assets/images/opt/`).
- **Built WebP verification:** `18` WebP files present in `dist/src/assets/images/opt/` and `17` emitted in `dist/assets/` (with the smallest 640 px asset inlined by Vite).
- **Temporary artifact cleanup:** Regression test script and baseline SHA-256 manifest in `/tmp/` deleted after verification.

---

## 5. Limitations & Pending External Checks

- **Live browser / Playwright viewport matrix:** Not executed in this container due to absence of a Chromium/Chrome/Playwright runtime. External runtime audit should verify rendered DOM behavior for Checkout error/preservation flows, `NotFoundPage` recovery links, Back/Forward hash navigation, navbar active/contrast states, scroll-to-top, and the full 30-route × 9-viewport matrix.
- **Git synchronization:** Not performed (no `.git` repository inside this container, and no commit/push/deploy was requested or executed).
- **No scope creep:** No V2.1 features, History API migration, OTP/SMS logic, new dependencies, visual redesigns, or deployments were performed.
