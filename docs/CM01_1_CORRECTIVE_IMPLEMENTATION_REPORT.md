# CERTIFIED MAC — CM01.1: Corrective Implementation & Technical Stabilization Report

**Project:** CertifiedMac  
**Company:** Axentra Technologies  
**Repository:** https://github.com/teamaxentratechnologies/CertifiedMac  
**Baseline Commit (User-Provided):** `fcaf84bd59b98c95bcd3779aab3100c9342d48a5` *(Note: `.git` is not present inside this workspace container, so `git diff` against the baseline commit could not be generated locally.)*  
**Authoritative Baseline Audit:** `docs/CM01_BASELINE_AUDIT_REPORT.md` *(Preserved untouched)*  
**Phase:** CM01.1 — Corrective Implementation & Technical Stabilization  
**Report Date:** 2026-12-31  

> **Final Status:** **CM01.1 — Partially Complete (Static, Build, TypeScript, WebP & Dependency Audit Checks Verified; Live Browser Runtime Verification Pending)**  
> All scoped CM01.1 technical, media, routing, accessibility, animation, responsive-layout, cart-validation, and tooling fixes have been implemented while preserving the existing visual identity, 10-product catalogue, 6 cinematic homepage chapters, horizontal lineup reel, and Demo Checkout safeguards. Because this container has no live headless browser, visual inspection (`320px`–`1920px`), keyboard/tab runtime focus testing, 60 FPS scroll profiling, and Lighthouse Core Web Vitals remain pending runtime verification.

---

## 1. Executive Summary

CM01.1 stabilized CertifiedMac without redesigning the site or altering product specifications, indicative pricing, or brand identity:

- **Bundle & Route Splitting (`CM-R02`):** Secondary routes now lazy-load via `React.lazy` + `Suspense` inside a chunk-failure `RouteErrorBoundary`, and vendor libraries split into dedicated `vendor-react`, `vendor-gsap`, `vendor-motion`, and `vendor-icons` chunks via Vite 8 `build.rolldownOptions.output.codeSplitting.groups`. Every chunk is now under 500 kB (largest: `vendor-react` at `430.19 kB`), the Vite chunk-size warning is resolved, and initial `/` JS dropped from **`975.81 kB` → `907.16 kB` raw (-7.0%)** / **`289.71 kB` → `282.16 kB` gzip (-2.6%)**, with `90.98 kB` raw (`22.92 kB` gzip) deferred off the initial load.
- **Responsive WebP Media Pipeline (`CM-R03`):** Generated 18 genuine responsive WebP variants (`640w`, `1024w`, `1376w`, metadata stripped) via ImageMagick `libwebp 1.2.2` while preserving all 6 original studio JPEGs untouched. Active viewport transfers drop **93.4%–98.0%** (`3,184.00 KB` → `209.88 KB` at `1376w`, `136.46 KB` at `1024w`, `62.12 KB` at `640w`). Production `<picture>` URLs are resolved via `import.meta.glob` so they exactly match Vite-hashed `<link rel="preload" as="image" type="image/webp">` URLs in `dist/index.html` with zero double-downloading.
- **Animation Sync & Pacing (`CM-R04`, `CM-R06`, `CM-R08`):** Tightened desktop pinned runways (`Hero +=220%` → `+=140%`, `MacBook Pro +=340%` → `+=220%`, horizontal reel `×0.9`), bidirectionally synchronized `MacBookProFilm` stage tabs (`01`–`06`) with the pinned ScrollTrigger offset and ArrowLeft/ArrowRight keys, added dark/light adaptive contrast to `ChapterProgressNav`, and removed the continuous `animate-bounce` cue.
- **Accessibility, Routing & Mobile UX (`CM-R05`, `CM-R10`, `CM-R11`):** Converted Navbar mega menus to keyboard/click/hover disclosure panels with `aria-expanded`, `aria-controls`, `Escape` focus restoration, outside-click dismiss, and tighter `1024px` spacing; added a branded `NotFoundPage` for unknown routes and unknown policy slugs; added a safe-area-aware mobile sticky bottom purchase bar on `ProductDetailPage` while clearing `320px` sub-nav crowding; and added a mobile swipe hint + contained right-edge fade cue on `ComparePage`.
- **Tooling, Hygiene & Functional Hardening (`CM-R09` partial, `CM-R12`, `CM-R13`, `CM-R16`–`CM-R18`):** Fixed Vite 8 `__dirname` warnings with `import.meta.dirname`, removed dead exports and redundant aliases, centralized `gsap.registerPlugin(ScrollTrigger)` inside `src/utils/gsap.ts`, renamed `package.json` to `"certified-mac"`, verified `bun audit` (`0` vulnerabilities across `266` packages), capped repeated `addItem` calls at `MAX_ITEM_QUANTITY = 10`, added strict `localStorage` cart item & finite-price validation, and added Indian mobile phone validation in Demo Checkout.

---

## 2. Corrective-Action Closure Matrix

Allowed statuses used: `Resolved and verified`, `Implemented, pending runtime verification`, `Partially resolved`, `Blocked`, `Deferred`.

| CM01.1 Ref | Audit ID | Summary | Status | Evidence / Notes |
| :--- | :--- | :--- | :--- | :--- |
| `CM01.1-R01` | `CM-R02` | Route code splitting (`React.lazy` + `Suspense`), `RouteErrorBoundary`, vendor chunks | **Partially resolved** | All secondary routes (`90.98 kB` raw / `22.92 kB` gzip) deferred; all chunks `< 500 kB`; Vite warning gone. Initial `/` JS fell `975.81 → 907.16 kB` raw (`-7.0%`) because `HomePage` eagerly loads `react`/`react-dom`, `framer-motion`, and `gsap`/`lenis`. Live lazy-chunk recovery & transition visual check pending browser QA. |
| `CM01.1-R02` | `CM-R03` | WebP conversion, `<picture>`/`srcset`, `width`/`height`, `decoding`, `fetchPriority`, hero preload | **Resolved and verified** *(static/build)* | 18/18 WebP files pass RIFF/WEBP magic-byte check; 93.4%–98.0% smaller than original JPEGs; all 3 hero preload URLs verified verbatim in compiled app chunk. *(Live LCP/CLS telemetry requires browser.)* |
| `CM01.1-R03` | `CM-R04` | Bidirectional `MacBookProFilm` stage tabs (`01`–`06`) synced to ScrollTrigger | **Implemented, pending runtime verification** | Wired tab click to `stRef` scroll offset via `smoothScrollTo`, added ArrowLeft/ArrowRight navigation, guarded `setActiveStage` via `activeStageRef`, added `role="tabpanel"`. Live scroll-sync check pending browser. |
| `CM01.1-R04` | `CM-R05` | Accessible keyboard/click/Escape disclosure mega menus & `1024px` nav fit | **Implemented, pending runtime verification** | Added toggle button `<button aria-expanded aria-controls>`, `role="region"` panel, `Escape` close + focus return, outside-click close, tighter `lg` spacing (`gap-3.5 xl:gap-6`). Live focus/1024px fit check pending browser. |
| `CM01.1-R05` | `CM-R06` | `ChapterProgressNav` automatic dark/light ink contrast per chapter | **Implemented, pending runtime verification** | Tracks active chapter theme (`dark`/`light`), sets `aria-current="location"`, focus-visible ring, and crisp surface-aware labels/ticks. Visual contrast check pending browser. |
| `CM01.1-R06` | `CM-R08` | Tighter desktop pin runways & calm hero cue | **Implemented, pending runtime verification** | `Hero +=220%` → `+=140%`, `MacBook Pro +=340%` → `+=220%`, horizontal reel `×0.9`, removed `animate-bounce`. Scroll pacing & FPS check pending browser. |
| `CM01.1-R07` | `CM-R10` | Mobile PDP sticky bottom buy bar, `320px` sub-nav cleanup, Compare mobile scroll cue | **Implemented, pending runtime verification** | Added safe-area-aware `md:hidden fixed bottom-0` buy bar + `pb-24 md:pb-0`, hid duplicate price/`Add to Bag` in top sub-nav below `md`, added swipe cue & contained right-edge fade in `ComparePage`. Visual `320px` check pending browser. |
| `CM01.1-R08` | `CM-R11` | Branded `NotFoundPage` for unknown routes & unknown policy slugs | **Implemented, pending runtime verification** | Unknown routes and empty slugs route to lazy `NotFoundPage`; unknown policy slugs return `<NotFoundPage />`. `Navbar` surface logic updated for dark 404 top. |
| `CM01.1-R09` | `CM-R12` | Replace `__dirname` with `import.meta.dirname` in `vite.config.ts` | **Resolved and verified** | Zero `__dirname` references remain (`grep`); `vite build` emits zero config-loader warnings. |
| `CM01.1-R10` | `CM-R13` | Remove dead exports & centralize GSAP plugin registration | **Resolved and verified** | Removed `ClipReveal`, JS `clamp()`, `.text-metallic-dark`, `useLightText`; centralized `gsap.registerPlugin(ScrollTrigger)` solely in `src/utils/gsap.ts` (verified via `grep` + `tsc --noEmit` + `vite build`). |
| `CM01.1-R11` | `CM-R09` *(partial)* | Rename `package.json`, run lockfile security audit; hold unused deps pending approval | **Partially resolved** | `package.json` renamed to `"certified-mac"`; `bun audit` verified **`0` vulnerabilities (`266` packages)**. Unused template deps (`@google/genai`, `express`, `dotenv`, `@types/express`, `tsx`, `esbuild`, `autoprefixer`) and `metadata.json` capability intentionally preserved pending explicit owner approval. |
| `CM01.1-R12` | `CM-R16` *(new)* | Repeated `Add to Bag` quantity cap (`MAX_ITEM_QUANTITY = 10`) | **Implemented, pending runtime verification** | `useCart.tsx` exports `MAX_ITEM_QUANTITY = 10`, caps repeated adds, and displays a clear toast when the cap is reached. Interactive click verification pending browser. |
| `CM01.1-R13` | `CM-R17` *(new)* | Persisted `localStorage` cart validation & invalid price/qty guards | **Implemented, pending runtime verification** | Added strict `isValidCartItem` validator, rejects non-finite/negative prices in `addItem`, guards `updateQuantity` against `NaN`/`Infinity`. Runtime storage-corruption test pending browser. |
| `CM01.1-R14` | `CM-R18` *(new)* | Indian mobile phone validation in Demo Checkout | **Implemented, pending runtime verification** | Validates normalized phone (`^[6-9]\d{9}$` after stripping spaces/hyphens/parentheses and optional `+91`/`91`). Live form submit test pending browser. |
| — | `CM-R01` | Authorized commercial Apple product photography & video | **Deferred** | Out of scope for CM01.1 (planned for CM02). |
| — | `CM-R07` | History API routing & full SEO migration (`sitemap.xml`, dynamic meta) | **Deferred** | Out of scope for CM01.1 (planned for CM03). |
| — | `CM-R14` | Guided step-by-step configurator & new UX features | **Deferred** | Out of scope for CM01.1 (planned for CM04). |
| — | `CM-R15` | Real payments, merchant API, backend commerce | **Deferred** | Out of scope for CM01.1 (planned for CM05). |

---

## 3. Files Created, Modified, and Removed

### Files Created
- `src/utils/gsap.ts` — Centralized lazy-safe GSAP + ScrollTrigger registration (`getGsap()`, `gsap`, `ScrollTrigger`).
- `src/components/ui/RouteErrorBoundary.tsx` — Graceful error boundary for route/chunk load failures with Reload / Return Home actions.
- `src/pages/NotFoundPage.tsx` — Branded 404 recovery page matching the obsidian/obsidian-type identity.
- `src/assets/images/opt/*.webp` (18 files) — Responsive `640w`, `1024w`, and `1376w` WebP variants for all 6 studio JPEG renders.
- `docs/CM01_1_CORRECTIVE_IMPLEMENTATION_REPORT.md` — This report.

### Files Modified
- `index.html` — Added responsive WebP `<link rel="preload" as="image" type="image/webp" fetchpriority="high">` for the hero LCP image.
- `vite.config.ts` — Replaced `__dirname` with `import.meta.dirname`; added `build.rolldownOptions.output.codeSplitting.groups` for vendor chunking; preserved `copy-unbundled-src-assets` plugin.
- `package.json` — Renamed `"name"` from `"react-example"` to `"certified-mac"`. Dependencies untouched.
- `src/index.css` — Removed unused `.text-metallic-dark` rule.
- `src/utils/format.ts` — Removed unused `clamp()` helper.
- `src/data/assets.ts` — Added `STUDIO_MEDIA_WIDTH`, `STUDIO_MEDIA_HEIGHT`, and `import.meta.glob`-backed `getResponsiveWebpSrcSet()` so production URLs match Vite-hashed preload URLs.
- `src/components/ui/MediaFrame.tsx` — Upgraded to `<picture>` with WebP `srcSet`/`sizes`, JPEG fallback, `width`/`height` attributes, `decoding="async"`/`"sync"`, `fetchPriority`, and `useEffect` reset of error state on `src` change.
- `src/components/ui/MotionPrimitives.tsx` — Removed unused `ClipReveal` export.
- `src/components/navigation/Navbar.tsx` — Removed redundant `useLightText` alias; added accessible disclosure mega menus (click/keyboard/`Escape`/outside-click), tighter `lg` spacing, and explicit parentheses in `isDarkHeroTop`.
- `src/components/animations/CinematicHeroFilm.tsx` — Switched to `getGsap()`, tightened pin `+=220%` → `+=140%`, added `sizes="100vw"` + `fetchPriority="high"`, removed `animate-bounce`.
- `src/components/animations/MacBookProFilm.tsx` — Switched to `getGsap()`, tightened pin `+=340%` → `+=220%`, synced stage tabs bidirectionally via `stRef` + `smoothScrollTo`, added ArrowLeft/ArrowRight tab keys, `activeStageRef` guard, and ARIA `tabpanel`/`label` attributes.
- `src/components/animations/MacFamilyFilms.tsx` — Switched all 4 `useLayoutEffect` hooks to `getGsap()`.
- `src/components/animations/HorizontalLineupGallery.tsx` — Switched to `getGsap()`, tightened pin multiplier (`×0.9`), upgraded `ChapterProgressNav` with automatic dark/light contrast, `aria-current="location"`, focus-visible rings, and surface-aware labels.
- `src/hooks/useSmoothScroll.ts` — Switched to `getGsap()` to eliminate duplicate `ScrollTrigger` registration.
- `src/hooks/useCart.tsx` — Added `MAX_ITEM_QUANTITY = 10`, `isValidCartItem` validator for `localStorage`, finite/non-negative price checks, repeat-add cap toast, and safe quantity guards.
- `src/App.tsx` — Added `React.lazy` + `Suspense` (`RouteFallback`) for all secondary routes, wrapped routing in `RouteErrorBoundary`, routed unknown/empty-slug paths to `NotFoundPage`.
- `src/pages/HomePage.tsx` — Switched to `getGsap()`.
- `src/pages/EditorialPages.tsx` — Returned `<NotFoundPage />` for unknown policy slugs.
- `src/pages/CheckoutPage.tsx` — Added Indian mobile phone validation (`^[6-9]\d{9}$`).
- `src/pages/ProductDetailPage.tsx` — Added safe-area-aware mobile sticky bottom buy bar, `pb-24 md:pb-0` page clearance, and hid duplicate price/`Add to Bag` inside top sub-nav below `md`.
- `src/pages/ComparePage.tsx` — Added mobile horizontal swipe cue and contained right-edge fade hint (`relative -mx-6 lg:mx-0`, `right-0`).

### Files Removed
- None. All 6 original studio JPEGs and `docs/CM01_BASELINE_AUDIT_REPORT.md` are preserved intact.

---

## 4. Before / After Measurements

### Bundle & Chunk Measurements (`vite build` decimal kB)

| Metric | CM01 Baseline | CM01.1 After | Delta |
| :--- | ---: | ---: | ---: |
| Build time | `886 ms` | `1.22 s` (`2167` modules) | — |
| `dist/index.html` | `2.28 kB` (`0.86 kB` gzip) | `3.04 kB` (`1.10 kB` gzip) | `+0.76 kB` (hero preload tags + modulepreload links) |
| CSS (`index-*.css`) | `62.69 kB` (`10.81 kB` gzip) | `65.58 kB` (`11.25 kB` gzip) | `+2.89 kB` raw / `+0.44 kB` gzip |
| **Initial `/` JS transfer** | **`975.81 kB` (`289.71 kB` gzip)** | **`907.16 kB` (`282.16 kB` gzip)** | **`-68.65 kB` (`-7.0%`) / `-7.55 kB` gzip (`-2.6%`)** |
| Largest single JS chunk | `975.81 kB` (warning triggered) | `430.19 kB` (`vendor-react`, **no warning**) | **`-545.62 kB` (`-55.9%`)** |
| Deferred lazy route JS | `0 kB` | `90.98 kB` (`22.92 kB` gzip) | Deferred off initial load |
| Total JS (all chunks combined) | `975.81 kB` (`289.71 kB` gzip) | `998.14 kB` (`305.08 kB` gzip) | `+22.33 kB` raw (includes inlined `2.73 KB` WebP data URI + new UI/validation/boundary code) |

#### Individual Production Chunks (`CM01.1`)
- **Initial (`modulepreload` / entry on `/`):**
  - `rolldown-runtime-Dl_DZoUm.js`: `0.59 kB` (`0.35 kB` gzip)
  - `vendor-icons-K8CbdMgF.js`: `3.74 kB` (`1.68 kB` gzip)
  - `vendor-gsap-DT9e1gSk.js`: `137.80 kB` (`50.91 kB` gzip)
  - `vendor-motion-CA2e91dk.js`: `164.49 kB` (`58.23 kB` gzip)
  - `index-P-rvzz0n.js`: `170.35 kB` (`41.46 kB` gzip)
  - `vendor-react-kI6d5EOD.js`: `430.19 kB` (`129.53 kB` gzip)
- **Lazy-loaded secondary routes:**
  - `NotFoundPage-1s9jkm80.js`: `2.01 kB` (`0.85 kB` gzip)
  - `SupportPage-CCkjdszj.js`: `6.05 kB` (`2.01 kB` gzip)
  - `ComparePage-DADGiI_c.js`: `6.44 kB` (`2.09 kB` gzip)
  - `CategoryPage-B76CrZAN.js`: `9.38 kB` (`3.24 kB` gzip)
  - `StorePage-KaF_QObm.js`: `12.99 kB` (`3.15 kB` gzip)
  - `EditorialPages-D6VKrgfD.js`: `13.44 kB` (`3.03 kB` gzip)
  - `ProductDetailPage-BU-6lHTk.js`: `19.24 kB` (`4.20 kB` gzip)
  - `CheckoutPage-BmH0az2A.js`: `21.43 kB` (`4.35 kB` gzip)

*(Note: Why is initial `/` JS still `907.16 kB` raw? The flagship `HomePage` uses `react`/`react-dom` (`430.19 kB`), `framer-motion` (`164.49 kB`), and `gsap`/`lenis` (`137.80 kB`) eagerly above/below the fold. Adopting `framer-motion`'s `LazyMotion` or deferring below-the-fold chapters is recommended for a future optimization pass.)*

### Image Optimization Measurements (Exact Binary Sizes, `1024 B = 1 KB`)

| Asset | Original JPG | `640w` WebP | `1024w` WebP | `1376w` WebP |
| :--- | ---: | ---: | ---: | ---: |
| `hero_macbook_dark_1798705415047` | `413.83 KB` | `4.82 KB` | `9.89 KB` | `15.48 KB` |
| `imac_studio_display_1798705417115` | `611.73 KB` | `15.78 KB` | `31.99 KB` | `46.76 KB` |
| `mac_mini_dark_1798705417193` | `538.92 KB` | `15.67 KB` | `34.79 KB` | `53.15 KB` |
| `mac_studio_pro_1798705418072` | `529.13 KB` | `9.82 KB` | `25.42 KB` | `41.20 KB` |
| `macbook_air_light_1798705414740` | `482.88 KB` | `2.73 KB` *(inlined by Vite)* | `6.00 KB` | `9.31 KB` |
| `macbook_pro_showcase_1798705414804` | `607.50 KB` | `13.29 KB` | `28.38 KB` | `43.99 KB` |
| **Total (all 6 scenes)** | **`3,184.00 KB`** | **`62.12 KB` (-98.0%)** | **`136.46 KB` (-95.7%)** | **`209.88 KB` (-93.4%)** |

- Total combined size of all 18 WebP files on disk: **`408.46 KB`** (`418,258` bytes).
- Format validation: **`18/18` WebP files verified with `RIFF....WEBP` magic bytes.**
- Production copy: **`18/18` WebP files verified copied to `dist/src/assets/images/opt/`.**
- Preload URL parity: **Verified all 3 `hero_macbook_dark` URLs in `dist/index.html` `<link rel="preload">` appear verbatim in `dist/assets/index-P-rvzz0n.js`** (17 emitted hashed `.webp` files in `dist/assets/` + 1 inlined `data:image/webp` for `macbook_air_light-640.webp`).

---

## 5. TypeScript, Build, Static & Security Verification Evidence

### Verified Passed Checks
- **TypeScript (`tsc --noEmit` / `lint_applet`):** Exit code `0`, zero errors.
- **Production Build (`npm run build`):** Exit code `0`, `✓ built in 1.22s`, zero `__dirname` warnings, zero chunk-size warnings.
- **Static Grep Hygiene Audit:**
  - `ClipReveal`: `0` matches.
  - `text-metallic-dark`: `0` matches.
  - `useLightText`: `0` matches.
  - `__dirname` (across `src/` & `vite.config.ts`): `0` matches.
  - `export function clamp` / `import ... clamp`: `0` matches (remaining `clamp(` occurrences are CSS typography `clamp()`).
  - `registerPlugin(ScrollTrigger)`: `1` match (`src/utils/gsap.ts:8` only).
- **Security / Dependency Audit (`bun audit`):** Exit code `0` — **`No vulnerabilities found (checked 266 packages) [246.00ms]`**.
- **Unused Dependencies Preserved Pending Explicit Owner Approval:** `@google/genai`, `express`, `dotenv`, `@types/express`, `tsx`, `esbuild`, `autoprefixer` (and `metadata.json` capability `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`). Not removed in CM01.1 because no owner approval was given for deleting template server/AI packages.

### Unavailable Runtime / Live Browser Checks (Explicit Blockers)
Because this environment is shell-only with no headless browser or device emulator:
1. **Multi-viewport visual & overflow QA (`320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`)** was **not executed**.
2. **Interactive browser regression testing** (keyboard mega-menu tabbing & `Escape` focus restore, `MacBookProFilm` click-to-scroll sync, `ChapterProgressNav` visual contrast over light/dark chapters, `localStorage` corruption recovery, mobile sticky buy bar overlay stacking, Demo Checkout form submission, lazy chunk error simulation) was **not executed**.
3. **Lighthouse / Core Web Vitals (LCP, CLS, INP) & 60 FPS scroll profiling** were **not executed**.
4. **Git diff vs baseline commit `fcaf84bd59b98c95bcd3779aab3100c9342d48a5`** could not be executed (`fatal: not a git repository` inside container).

---

## 6. Deferred Findings & Next Recommended Phase

### Deferred (Unchanged from CM01 Scope)
- **`CM-R01`:** Replace bundled studio renders and CSS finish tints with authorized commercial Apple photography/MP4 loops (`public/assets/README.md`).
- **`CM-R07`:** Migrate from hash routing (`/#/`) to History API clean URLs with SPA rewrite rules, clean `sitemap.xml`, dynamic per-product `<title>`/`<meta>`/`Product` JSON-LD, and `og:image`.
- **`CM-R14`:** Step-by-step guided PDP configurator, scroll-aware mid-page Navbar theme transitions, keyboard arrow navigation in SearchOverlay, and optional `framer-motion` `LazyMotion` trimming.
- **`CM-R15`:** Real merchant API, verified business details/policies, and live payment gateway integration.

### Recommended Next Phase
1. **Owner-approved CM01.1 Runtime QA Pass:** Run the built `dist/` bundle in a real browser across `320px`–`1920px` (plus keyboard/screen-reader spot-check and Lighthouse audit) to close out items marked `Implemented, pending runtime verification`. Confirm whether unused backend/AI template dependencies (`@google/genai`, `express`, `dotenv`, `@types/express`, `tsx`, `esbuild`, `autoprefixer`) should be removed.
2. **CM02 — Authentic Media Integration:** Drop in authorized product photography and per-finish assets following `public/assets/README.md`.

---

**No baseline audit document was modified, no unused dependencies were removed without approval, and no commit, push, deployment, or CM02 work was started.**
