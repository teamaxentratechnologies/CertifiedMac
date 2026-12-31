# CERTIFIED MAC — CM01: Complete Project Audit & Baseline Assessment

**Project:** CertifiedMac  
**Company:** Axentra Technologies  
**Repository:** https://github.com/teamaxentratechnologies/CertifiedMac  
**Reference Website:** https://www.apple.com/in/  
**Mac Reference:** https://www.apple.com/in/mac/  
**Store Reference:** https://www.apple.com/in/shop/buy-mac  
**Audit Date:** 2026-12-31  
**Audit Mode:** Strictly Read-Only (zero source edits, zero installs, zero deployments)

> **Final Status:** **CM01 — Partially Complete (Pending Owner Approval)**  
> Static codebase analysis, TypeScript validation, production build, bundle measurement, image byte/dimension inspection, and route/feature auditing succeeded. Live browser rendering (320px–1920px visual checks, console logs, FPS/Core Web Vitals), live fetching of `apple.com/in`, and `npm audit` (missing `package-lock.json`; workspace uses `bun.lock`) could not be executed in this environment and are listed as explicit blockers in Section 18.

---

## 1. Executive Summary

CertifiedMac is a clean, TypeScript-strict React 19 + Vite 8 storefront featuring a strong foundation: a 12-chapter homepage with pinned GSAP ScrollTrigger sequences, Lenis smooth scrolling, a full Store catalogue with working multi-facet filters and sorting, Product Detail Pages with live INR configuration selectors, a 3-model Mac comparison tool, persistent localStorage shopping bag, validated Demo Checkout Mode, full-screen live search, support FAQ, editorial pages, and legal policy templates.

**Key Strengths:** Zero TypeScript errors, fast production build (`886ms`), clean separation of types/data/hooks/pages, honest placeholder disclaimers, strong reduced-motion guards, and safe Demo Checkout protections with no payment credentials stored.

**Primary Risks & Gaps:**
1. **Single monolithic JS bundle** (`975.81 kB` raw / `289.71 kB` gzip) with zero route-level code splitting.
2. **Authentic Apple photography absent**: All 6 product photos are bundled studio renders (`1376×768` JPEGs totaling `3.2 MB`, unoptimized with no WebP/AVIF or `srcset`); ecosystem items use inline SVG silhouettes.
3. **Unused server/AI dependencies** (`@google/genai`, `express`, `dotenv`, `@types/express`, `tsx`, `esbuild`, `autoprefixer`) and stale `metadata.json` capability (`MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`).
4. **Excessive desktop pinned scroll runway** (`+=220%` Hero + `+=340%` Pro + horizontal gallery pin) and **non-synced stage tabs** in `MacBookProFilm`.
5. **Hash routing (`/#/...`) + hash-fragment `sitemap.xml`**, preventing reliable search indexing and missing canonical/`og:image` tags.
6. **Accessibility & contrast gaps**: Navbar mega menus are hover-only (no `onFocus`/`onBlur`/`aria-haspopup`), and right-edge `ChapterProgressNav` ticks use `bg-white/40`, which fades out over light sections (Air, iMac, Why Certified Mac, Featured Products).

---

## 2. Current Project Architecture

Total application source: **~4,094 lines** across `src/` (excluding `node_modules/` and `dist/`).

```text
/
├── .env.example              # Unused GEMINI_API_KEY / APP_URL template vars
├── bun.lock                  # Bun lockfile (no package-lock.json present)
├── index.html                # SEO meta, Google Fonts, Store JSON-LD
├── metadata.json             # App metadata (stale server Gemini capability)
├── package.json              # Scripts & dependencies (some unused)
├── tsconfig.json             # TS bundler config (noEmit: true)
├── vite.config.ts            # React + Tailwind v4 + src/assets copy plugin
├── public/
│   ├── assets/README.md      # Authorized Apple media drop-in manifest
│   ├── robots.txt            # Basic allow-all + sitemap pointer
│   └── sitemap.xml           # Hash-based URLs (non-optimal for SEO)
└── src/
    ├── main.tsx              # React 19 root mount (5 lines)
    ├── App.tsx               # Providers, route switch, chrome, toast (128 lines)
    ├── index.css             # Tailwind v4 tokens, typography, Lenis rules (105 lines)
    ├── assets/images/        # 6 studio JPEG renders (3.2 MB total)
    ├── types/index.ts        # Core domain interfaces (139 lines)
    ├── utils/format.ts       # formatINR, formatStorage, unused clamp (19 lines)
    ├── data/
    │   ├── assets.ts         # Centralized media & optional video paths (26 lines)
    │   ├── content.ts        # Nav menus, ecosystem, FAQs, policies, placeholders (294 lines)
    │   └── products.ts       # 10 products (8 Macs + 2 accessories) (938 lines)
    ├── hooks/
    │   ├── useCart.tsx       # Persistent localStorage bag + toast (110 lines)
    │   ├── useRouter.tsx     # Custom hash SPA router + Link (74 lines)
    │   └── useSmoothScroll.ts# Lenis + GSAP ScrollTrigger sync (72 lines)
    ├── components/
    │   ├── animations/       # CinematicHeroFilm, MacBookProFilm, MacFamilyFilms, HorizontalLineupGallery
    │   ├── cart/CartDrawer.tsx
    │   ├── footer/Footer.tsx
    │   ├── navigation/       # Navbar, SearchOverlay
    │   ├── products/ProductCard.tsx
    │   └── ui/               # BrandMark, EcosystemArt, MagneticButton, MediaFrame, MotionPrimitives
    └── pages/                # HomePage, StorePage, CategoryPage, ProductDetailPage, ComparePage, CheckoutPage, SupportPage, EditorialPages
```

**Unused Code / Dead Exports Detected (verified via `grep`):**
- `ClipReveal` in `src/components/ui/MotionPrimitives.tsx:68` (never imported)
- `clamp()` in `src/utils/format.ts:17` (never imported)
- `.text-metallic-dark` in `src/index.css:71` (never used)
- `useLightText` in `src/components/navigation/Navbar.tsx:24` (redundant alias of `isDarkHeroTop`)
- `OPTIONAL_VIDEO_ASSETS.heroLoopMp4` in `src/data/assets.ts` is `null` (video branch currently dormant)

---

## 3. Technology Stack

| Layer | Package / Tool | Version (`package.json`) | Usage Status |
| :--- | :--- | :--- | :--- |
| UI Runtime | `react` / `react-dom` | `^19.0.1` | Active |
| Build | `vite` | `^8.3.0` (built with `v8.4.6`) | Active |
| Styling | `tailwindcss` / `@tailwindcss/vite` | `^4.3.3` | Active |
| Animation | `gsap` | Installed | Active (`ScrollTrigger` + `matchMedia`) |
| Animation | `framer-motion` | Installed | Active (overlays, drawers, micro-reveals) |
| Smooth Scroll | `lenis` | Installed | Active (synced to `gsap.ticker`) |
| Icons | `lucide-react` | `^0.546.0` | Active |
| Language | `typescript` | `^7.0.2` | Active (`tsc --noEmit` passes) |
| Unused Runtime | `@google/genai`, `express`, `dotenv` | `^2.4.0`, `^4.21.2`, `^17.2.3` | **Unused** starter leftovers |
| Unused Dev | `@types/express`, `tsx`, `esbuild`, `autoprefixer` | Template versions | **Unused** (Tailwind v4 handles prefixing via Vite plugin; no `server.ts`) |

*(Note: `package.json` still carries `"name": "react-example"` and `"version": "0.0.0"`.)*

---

## 4. Complete Page and Route Inventory

All routes are managed client-side via hash URLs (`src/hooks/useRouter.tsx`):

| Route | Component | Status | Notes |
| :--- | :--- | :--- | :--- |
| `/` | `HomePage` | Complete | 6 cinematic film chapters + horizontal reel + 5 editorial/store sections |
| `/store` | `StorePage` | Complete | Multi-facet filtering + sorting |
| `/mac` | `CategoryPage` | Complete | All 8 Mac models |
| `/macbook-air` | `CategoryPage` | Complete | 13" & 15" models |
| `/macbook-pro` | `CategoryPage` | Complete | 14" & 16" models |
| `/imac` | `CategoryPage` | Complete | iMac 24" |
| `/mac-mini` | `CategoryPage` | Complete | Mac mini |
| `/mac-studio` | `CategoryPage` | Complete | Mac Studio |
| `/mac-pro` | `CategoryPage` | Complete | Mac Pro |
| `/accessories` | `CategoryPage` | Complete | Studio Display + Magic Keyboard/Mouse Kit |
| `/offers` | `CategoryPage` | Complete | Featured/offer highlights (placeholder notices) |
| `/products/:slug` | `ProductDetailPage` | Complete | 10 product slugs; falls back to clean "not found" state |
| `/compare` | `ComparePage` | Complete | Up to 3 Macs side by side + diff highlight toggle |
| `/checkout` | `CheckoutPage` | Complete | Bag review + validated Demo Mode checkout + receipt |
| `/support` | `SupportPage` | Complete | Live FAQ search + accordion |
| `/about` | `AboutPage` | Complete | Brand approach + transparency notice |
| `/contact` | `ContactPage` | Complete | Validated preview form + placeholder contact info |
| `/policies/:slug` | `PolicyPage` | Complete | `privacy`, `terms`, `refund`, `shipping` templates |
| Unknown route | Fallback to `HomePage` | Gap | Silently renders homepage instead of a dedicated 404 page |

**SEO Gap:** `PAGE_TITLES` in `src/App.tsx` lacks dynamic `<title>` and `<meta description>` updates for individual `/products/:slug` and `/policies/:slug` routes.

---

## 5. Existing Feature Inventory

- **Navigation:** Sticky `h-12` header transitioning to blurred glass on scroll, 2 mega menus (`Store`, `Mac`), active underline animation, full-screen mobile menu, live bag counter badge.
- **Global Search:** Full-screen blurred modal with live keyword search across name, category, chip, memory, storage, display, and configuration labels; suggested queries; empty/no-results states; `Esc` close.
- **Catalogue Filtering & Sorting:** Category tabs, max indicative INR range slider (`₹20,000`–`₹8,00,000`), chip, memory, storage, display size, availability, and 4 sort options (`recommended`, `price-asc`, `price-desc`, `newest`).
- **Configurator (PDP):** Sticky gallery with arrow/thumbnail controls, finish tone preview swatches, configuration cards with live INR price delta calculation, sticky product sub-nav, technical specs table, FAQ accordion, related products.
- **Comparison Tool:** 3-slot model selector, responsive horizontal scroll container, live INR specs table, difference highlighter checkbox.
- **Shopping Bag:** Persistent `localStorage` (`certified_mac_bag_v1`), composite key per `productId + finish + config`, quantity steppers (capped at 10), remove item, subtotal, toast feedback.
- **Demo Checkout:** Explicitly warns users no payment is captured, collects zero card/UPI details, validates required fields/email/6-digit Indian PIN, generates `CM-DEMO-XXXXXX` preview receipt, clears bag.
- **Honest Disclaimers:** Placeholder pricing/contact/affiliation notices present in UI and footer.

---

## 6. Apple Website Comparison

> **Verification Note:** Live access to `https://www.apple.com/in/`, `https://www.apple.com/in/mac/`, and `https://www.apple.com/in/shop/buy-mac` is unavailable in this environment. The comparison below evaluates CertifiedMac against well-established Apple web design conventions without claiming live pixel-level verification.

| Surface | Assessment | Gaps / Differences |
| :--- | :--- | :--- |
| **Global Navigation** | Strong compact `h-12` proportion, clean typography, original `BrandMark` | Mega menus are hover-only (lack click/keyboard open); `Navbar` stays dark or light per route top instead of dynamically adapting over dark-to-light homepage bands |
| **Hero & Product Chapters** | High visual ambition; alternating obsidian and pearl-white rhythm matches modern Apple storytelling | Relies on 6 wide studio photos cropped/zoomed via CSS rather than isolated transparent hardware cutouts and multi-angle macro shots |
| **Typography & Palette** | Disciplined geometric pairing (`Plus Jakarta Sans` + `DM Sans` + `IBM Plex Mono`), `#0071E3` accent, `tabular-nums`, tight headline tracking | Hero headlines (`clamp(2.6rem, 6.4vw, 5.4rem)`) look cohesive; consider refining body line-measure and optical spacing inside spec grids |
| **Product Cards** | Clean unboxed metadata, consistent `4:3` ratio, aligned price baselines, clear quick-add | Missing secondary hover angle photo and per-card finish swatch preview switching |
| **Store & PDP** | Clean filtering, contiguous purchase module, sticky sub-nav | PDP lacks Apple-style step-by-step guided configurator (Chip → Memory → Storage → Keyboard/Adapter) and lacks a dedicated mobile bottom sticky buy bar |
| **Comparison** | Functional 3-column table with diff toggle | Missing Apple-style visual quick-icon summary row (chip badge, battery icon, camera/weight callouts) and sticky model headers during vertical scroll |
| **Bag & Search** | Slide-over drawer + full-screen search are polished | Search lacks keyboard arrow navigation across results and lacks "Recent searches" |
| **Footer** | Thorough category/policy grouping with honest placeholders | Missing compact breadcrumb strip and subtle region/currency selector UI |

---

## 7. Animation Audit

### Verified Inventory
- **Smooth Scroll:** Lenis (`duration: 1.1`, `syncTouch: false`) wired to `gsap.ticker` with `lagSmoothing(0)`. Clean teardown on unmount.
- **CinematicHeroFilm:** Pinned desktop `+=220%` timeline with 3D `rotateX`/`rotateY` scrub, radial ambient glow, diagonal sheen sweep, 3 headline beats, and progress bar. Mobile falls back cleanly to non-pinned parallax.
- **MacBookProFilm:** Pinned desktop `+=340%` timeline driving 6 narrative stages (`setActiveStage` in `onUpdate`).
- **MacFamilyFilms:** Non-pinned scrubbed transforms across Air (`xPercent`, `rotateY`, `rotateZ`), iMac (side glide + reactive finish background), Mac mini (`clipPath` inset + sheen sweep), and Mac Studio (differential two-plane parallax).
- **HorizontalLineupGallery:** Pinned desktop horizontal scroll (`containerAnimation` counter-parallax per card) + mobile native `snap-x` overflow.
- **MotionPrimitives / Framer Motion:** Used for Navbar mega menus, SearchOverlay, CartDrawer, toast, finish crossfades, and `LineReveal`/`WordReveal`.

### Issues & Risks Identified
1. **Excessive total scroll length on desktop:** `+=220%` (Hero) + `+=340%` (MacBook Pro) + `~1,800px` (Horizontal Gallery) adds ~7,000px+ of pinned scroll alone before users reach the editorial or store cards. Can cause scroll fatigue.
2. **Broken interactive sync in `MacBookProFilm`:** Clicking a chapter tab (`01`–`06`) updates `activeStage` text state, **not** the pinned GSAP scroll position — the camera image remains frozen on the old stage.
3. **Unnecessary React re-renders during scroll:** `onUpdate` calls `setActiveStage(idx)` (safe when value unchanged in React 19, though still evaluated on every scroll tick).
4. **Hardcoded `bg-white/40` ticks in `ChapterProgressNav`:** Invisible or low contrast over light chapters (`#chapter-air`, `#chapter-imac`).
5. **Dual animation libraries:** Both `gsap` and `framer-motion` are bundled globally in the single 975 kB chunk.
6. **Continuous `animate-bounce` on Hero cue:** `CinematicHeroFilm.tsx:245` uses CSS bounce; minor distraction relative to calm Apple settling motion.
7. **Clip-path / `filter` animation GPU cost:** Scrubbing `clip-path` (`MacBookProFilm`, `MacMiniFilm`) alongside large `1376×768` JPEGs and `backdrop-blur-xl` layers can drop frames on integrated laptop GPUs or Safari.
8. **Hard-coded `gsap.registerPlugin(ScrollTrigger)` across 6 files:** Harmless, though redundant — centralizing registration avoids repetition.
9. **`vite.config.ts` warning:** `__dirname` deprecated for native config loader (not runtime, build tooling warning).
10. **Good Hygiene Verified:** Every GSAP section wraps timelines inside `gsap.context()` with `ctx.revert()`, uses `gsap.matchMedia()` for desktop pinning, and short-circuits under `prefers-reduced-motion: reduce`.

### Recommended Animation Upgrades (Not Implemented)
- Convert `MacBookProFilm` to true multi-angle frame sequencing (Canvas/WebP sequence once authorized imagery exists) or scroll-to-progress chapter buttons.
- Tighten total pinned runway by ~30% (`Hero +=140%`, `Pro +=220%`) for tighter cinematic pacing.
- Add dynamic dark/light contrast adaptation to `ChapterProgressNav` and `Navbar`.
- Replace global `ScrollTrigger` + `framer-motion` eager loading with lazy route splitting.

---

## 8. Media and Asset Audit

### Existing Bundled Assets (`src/assets/images/` — verified via Node buffer header read)
| File | Size | Dimensions | Format | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `hero_macbook_dark_1798705415047.jpg` | `414 KB` | `1376×768` | JPEG | Hero, Pro Stage 1, MacBook Pro 16", About |
| `macbook_pro_showcase_1798705414804.jpg` | `607 KB` | `1376×768` | JPEG | Pro Stages 2–6, Pro 14", Final CTA |
| `macbook_air_light_1798705414740.jpg` | `483 KB` | `1376×768` | JPEG | Air 13"/15", Accessories Kit fallback |
| `imac_studio_display_1798705417115.jpg` | `612 KB` | `1376×768` | JPEG | iMac 24", Studio Display 27" |
| `mac_mini_dark_1798705417193.jpg` | `539 KB` | `1376×768` | JPEG | Mac mini |
| `mac_studio_pro_1798705418072.jpg` | `529 KB` | `1376×768` | JPEG | Mac Studio, Mac Pro |

**Total image payload:** **3.2 MB** (`dist/src/assets/images/` copied verbatim by custom Vite plugin).

### Findings
- **Zero broken paths** in static build (custom `copy-unbundled-src-assets` Vite plugin copies `src/assets` into `dist/src/assets`).
- **Authentic Apple photography missing** (intentionally not scraped/hotlinked). Studio renders use CSS `hue-rotate`/`sepia`/`saturate` filters to simulate color finishes (Starlight, Sky Blue, Midnight, Sage Green, Soft Rose, Iris Purple), which causes slight tint artifacts on non-product backgrounds (e.g., desk/walls in the iMac scene).
- **Compression & Responsive Loading:** No WebP/AVIF variants, no `<picture>`/`srcset`, no `width`/`height` attributes on `<img>` (relies on parent `aspect-[*]` containers), and `MediaFrame` lacks `decoding="async"`.
- **Product Accuracy Gaps:** Mac Pro reuses the Mac Studio image; Studio Display reuses the iMac image; Magic Keyboard & Mouse Kit reuses a cropped MacBook Air image; Ecosystem items (`iPhone`, `iPad`, `Watch`, `AirPods`, `Accessories`) use custom inline SVG silhouettes.
- **Licensing:** Complete drop-in checklist exists in `public/assets/README.md` (22 photo slots + 1 optional MP4 loop). Authorized merchant/distributor assets must be placed before commercial launch.

---

## 9. Functional Audit

Static code verification across every required workflow:

| Feature | Code Status | Verified Findings |
| :--- | :--- | :--- |
| Navigation & Routing | Verified | Hash router handles all 18 defined routes + query params; unknown routes silently fall back to Home |
| Mega Menus | Verified (Partial) | Mouse hover works; **no keyboard focus/toggle** trigger or `aria-haspopup` |
| Product Categories | Verified | All 9 category views resolve to filtered `PRODUCTS` arrays |
| Product Search | Verified | Live search across title/category/specs/configs + empty/no-results states + `Esc` close |
| Product Filtering | Verified | 7 working filters (category, max price, chip, memory, storage, screen size, availability) + reset |
| Product Sorting | Verified | 4 sort modes implemented on shallow-cloned array (no mutation bugs) |
| Product Details | Verified | Gallery, thumbnails, finish swatches, config selector, live INR total, FAQ accordion, related items |
| Product Comparison | Verified | 3-slot selector + difference highlighter; **missing sticky column headers** on tall scrolls |
| Shopping Bag & Qty | Verified | Persistent `localStorage`, add/remove/increment/decrement (min 1 via remove, max 10), toast |
| Demo Checkout | Verified | Safe demo banner, zero card fields, regex email & 6-digit PIN validation, receipt ID, bag clear |
| Support / Contact / Policy | Verified | Live FAQ search, validated preview inquiry form, 4 editable policy documents |
| Buttons & CTAs | Verified (1 Gap) | Every link/button has a handler; `MacBookProFilm` stage tabs update text only without seeking the scroll timeline |

---

## 10. Responsive Design Audit

> **Limitation:** Visual verification at `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px` in a live browser was **not executed** in this sandbox. Below are static CSS/layout breakpoint findings from source inspection:

- **Mobile (`320px`–`430px`):**
  - Header is `h-12` (`48px`), staying well under a 15% mobile sticky viewport cap.
  - `MacBookProFilm`, `CinematicHeroFilm`, and `HorizontalLineupGallery` properly disable GSAP `pin: true` below `1024px` (`mm.add('(min-width: 1024px)')`).
  - **Risk:** `CinematicHeroFilm` bottom cue + headline padding on `320px`–`375px` short viewports (`min-h-[620px]`) may feel tight vertically.
  - **Gap:** `ProductDetailPage` sticky sub-nav stays top (`top-12`) with compact controls, and on `320px` the product name + INR price + `Add to Bag` button may crowd horizontally despite `truncate` — a dedicated mobile bottom buy bar is cleaner.
  - **Risk:** `ComparePage` wraps matrix in `overflow-x-auto` with `min-w-[740px]` — usable via horizontal swipe, though lacks a subtle visual scroll cue.
  - **Good:** `HomePage` uses `overflow-x-clip` (preserving `sticky` and `pin`), and mobile `HorizontalLineupGallery` uses `snap-x snap-mandatory`.
- **Tablet (`768px`):** Clean 2-column grids on Store/Featured/Editorial; mobile full-screen menu active until `lg` (`1024px`).
- **Desktop (`1024px`–`1920px`):** Containers cap cleanly at `max-w-[1280px]` / `max-w-[1320px]`. **Risk:** On `1024px` exact width, 9 top-level nav links + logo + 2 icons with `gap-6` should be visually verified to confirm zero wrapping or tight crowding. On `1280px`+ `ChapterProgressNav` sits at `right-5` (hidden below `xl` `1280px`).

---

## 11. Performance Audit

Verified build output (`npm run build`):
- `dist/index.html`: `2.28 kB` (`0.86 kB` gzip)
- `dist/assets/index-DbNUslPY.css`: `62.69 kB` (`10.81 kB` gzip)
- `dist/assets/index-BsVvj-bm.js`: **`975.81 kB`** (`289.71 kB` gzip) — **Vite chunk-size warning (> 500 kB)**
- `dist/src/assets/images/*`: **`3.2 MB`** (6 uncompressed/large studio JPEGs)
- **External Network Requests:** Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) for 3 font families (`DM Sans`, `IBM Plex Mono`, `Plus Jakarta Sans`).

**Performance Opportunities:**
1. Route-level code splitting via `React.lazy()` + `Suspense` (keep `HomePage` lean, split `StorePage`, `ProductDetailPage`, `ComparePage`, `CheckoutPage`, `SupportPage`, `EditorialPages`).
2. `build.rolldownOptions.output.codeSplitting` to isolate `gsap`, `framer-motion`, and `react` vendor chunks for better caching.
3. Convert the 6 hero/product JPEGs to **WebP/AVIF** + responsive sizes (`640w`, `1024w`, `1440w`) — expected ~55–70% byte savings.
4. Add `decoding="async"` and explicit `fetchPriority="high"` on the hero `<img>`.
5. Preload critical hero image in `index.html` for faster LCP.
6. Audit duplicate scroll listeners / Framer Motion + GSAP overlap.

*(Actual Lighthouse scores and Core Web Vitals LCP/CLS/INP could not be measured in this environment.)*

---

## 12. Security and Dependency Audit

- **XSS / DOM Injection:** Zero usage of `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or `window.open`/`window.alert` (verified via `grep`).
- **Secrets & API Keys:** Zero hardcoded API keys, tokens, or payment secrets in `src/`.
- **Demo Checkout Safety:** Explicitly warns users; stores zero card/banking/PII fields remotely; cart uses browser `localStorage` only.
- **Image Security:** `MediaFrame` enforces `referrerPolicy="no-referrer"`.
- **Dependency Bloat:** `@google/genai`, `express`, `dotenv`, `@types/express`, `tsx`, `esbuild`, `autoprefixer` are installed but unused by the frontend SPA — removing them reduces attack surface and install weight.
- **Blocker:** `npm audit --omit=dev` failed with `ENOLOCK` because the workspace uses `bun.lock` rather than `package-lock.json`.

---

## 13. Corrective-Action Register

| ID | Priority | Category | Issue & Location | Recommended Action |
| :--- | :--- | :--- | :--- | :--- |
| **CM-R01** | **Critical** | Media / Legal | Missing authentic authorized Apple product photos & videos; CSS tint filters alter image backgrounds (`src/data/assets.ts`, `public/assets/README.md`) | Obtain authorized merchant media matching manifest; replace CSS tint simulations with true per-finish photographs; supply dedicated Mac Pro, Studio Display, Magic Kit, and ecosystem imagery |
| **CM-R02** | **High** | Performance | Single `975.81 kB` JS bundle exceeds 500 kB Vite warning (`src/App.tsx`, `vite.config.ts`) | Add `React.lazy()` route splitting and manual vendor chunking for `react`, `gsap`, and `framer-motion` |
| **CM-R03** | **High** | Performance | 6 product JPEGs total `3.2 MB` at `1376×768` with no WebP/AVIF or `srcset` (`src/assets/images/`, `MediaFrame.tsx`) | Generate compressed WebP/AVIF + responsive `srcset`, add `decoding="async"` and hero `fetchPriority="high"` |
| **CM-R04** | **High** | Animation / UX | Clicking stage tabs (`01`–`06`) in `MacBookProFilm.tsx` updates text state without scrolling the pinned timeline | Wire tab clicks to `smoothScrollTo` exact scroll offset inside the pinned section so visuals and copy stay synced |
| **CM-R05** | **High** | Accessibility | Mega menus in `Navbar.tsx` are hover-only (no `onFocus`/`onBlur`, keyboard toggle, or `aria-haspopup`/`aria-expanded`) | Add full keyboard open/close, focus trapping/escape handling, and ARIA menu attributes |
| **CM-R06** | **High** | Accessibility | `ChapterProgressNav` uses `bg-white/40` ticks (`HorizontalLineupGallery.tsx:225`), invisible over light sections | Detect active section theme (`dark`/`light`) and swap tick ink contrast dynamically |
| **CM-R07** | **High** | SEO | Hash routing (`/#/`) and hash `sitemap.xml` are non-optimal for indexing; missing `<link rel="canonical">`, `og:image`, dynamic PDP titles/meta (`useRouter.tsx`, `index.html`, `public/sitemap.xml`) | Migrate to History API routing (with SPA rewrite rules), update `sitemap.xml` to clean URLs, add dynamic product/policy meta + Product JSON-LD |
| **CM-R08** | **Medium** | Animation | Excessive desktop pinned scroll runway (`+=220%` Hero + `+=340%` Pro + Horizontal Gallery) | Tighten pin durations (`Hero +=140%`, `Pro +=220%`) and remove redundant `animate-bounce` on scroll cue |
| **CM-R09** | **Medium** | Hygiene / Security | Unused template deps (`@google/genai`, `express`, `dotenv`, `@types/express`, `tsx`, `esbuild`, `autoprefixer`) and stale `metadata.json` capability / `package.json` name | Remove unused dependencies (if staying static SPA), rename `package.json`, update `metadata.json`, run lockfile security audit |
| **CM-R10** | **Medium** | Responsive | `ProductDetailPage.tsx` sticky sub-nav crowds on `320px`; `ComparePage.tsx` lacks mobile horizontal scroll cue; `1024px` navbar width needs live verification | Add dedicated mobile sticky bottom buy bar, scroll-hint gradient on comparison matrix, and live-verify `1024px` header spacing |
| **CM-R11** | **Medium** | Routing / UX | Unknown routes silently render `HomePage` (`src/App.tsx:96`) | Add dedicated branded `NotFoundPage` with navigation links back to Store/Home |
| **CM-R12** | **Medium** | Tooling | `vite.config.ts:22` uses `__dirname` (triggers Vite 8 native configLoader warning) | Replace `__dirname` with `import.meta.dirname` |
| **CM-R13** | **Low** | Code Quality | Dead exports (`ClipReveal`, `clamp`, `.text-metallic-dark`), redundant `useLightText`, repeated `gsap.registerPlugin(ScrollTrigger)` | Remove dead code and centralize GSAP plugin registration |
| **CM-R14** | **Optional** | Product UX | PDP lacks Apple-style step-by-step configurator flow; `Navbar` doesn't dynamically swap theme over mid-page light chapters; Search lacks keyboard arrow navigation | Implement guided configurator steps, scroll-aware header surface tint, and arrow-key search selection |
| **CM-R15** | **Optional** | Live Launch | Placeholder contact/policy/price data and Demo Checkout Mode | Connect live merchant API, verified business details, legally reviewed policies, and gateway (Razorpay/Stripe) when approved |

---

## 14. Section-Wise Scores (Out of 100)

*Scores reflect verified static, architectural, build, and code-level quality.*

| Area | Score | Rationale |
| :--- | :---: | :--- |
| Architecture & Code Quality | **86 / 100** | Clean modular React/TS structure, zero TS errors; minor dead exports & duplicate registrations |
| Visual System & Typography | **82 / 100** | Strong Apple-inspired palette/type/spacing discipline; lacks authentic hardware cutouts |
| Animation Engineering | **76 / 100** | Rich GSAP+Lenis+Framer choreography with proper cleanup & reduced motion; long pin runway & unsynced Pro tabs |
| Media & Assets | **54 / 100** | Zero broken images and great studio placeholder quality, but 3.2 MB unoptimized JPEGs & no authorized Apple photography |
| Store & Commerce Functionality | **88 / 100** | Working filters, sorting, search, configurator, comparison, localStorage bag, safe Demo Checkout |
| Accessibility | **72 / 100** | Good semantics, focus rings, ARIA labels, reduced motion; hover-only mega menus & light-bg tick contrast |
| SEO & Routing | **64 / 100** | Solid base tags & Store JSON-LD; penalized for hash routing, hash sitemap, missing dynamic PDP meta & `og:image` |
| Performance (Static) | **68 / 100** | Fast Vite build & compositor animations; penalized for 975 kB monolithic chunk & 3.2 MB JPEGs |
| Security & Hygiene | **80 / 100** | Zero XSS/secret issues & safe demo checkout; unused deps & missing npm lockfile audit |

---

## 15. Overall Project Score

**Weighted Overall Score: 75 / 100** *(Strong functional & architectural baseline; primary upside is authentic optimized media, bundle splitting, scroll tuning, accessibility polish, and live browser QA.)*

---

## 16. Recommended Development Roadmap

1. **CM01.1 (Corrective Polish & Performance):** Code splitting, image optimization (WebP/AVIF + `srcset`), `MacBookProFilm` tab-scroll sync, `ChapterProgressNav` contrast adaptation, keyboard mega menus, 404 page, dead-code & unused-dep cleanup, Vite `__dirname` fix.
2. **CM02 (Authentic Media Integration):** Drop in authorized Apple product photography/finishes and optional licensed MP4 loops following `public/assets/README.md`; remove CSS tint simulation hacks.
3. **CM03 (SEO & Routing Upgrade):** History API clean routes, dynamic per-product `<title>`/`<meta>`/`Product` JSON-LD, clean `sitemap.xml`, `og:image` cards.
4. **CM04 (Premium UX & Motion Refinement):** Tighter cinematic pacing, step-by-step guided PDP configurator, mobile sticky buy bar, keyboard search results navigation, optional frame-sequence MacBook Pro reveal.
5. **CM05 (Live QA & Production Launch Readiness):** Multi-viewport browser audit (`320px`–`1920px`), Lighthouse Core Web Vitals tuning, real merchant API/contact/policy/payment gateway integration.

---

## 17. Proposed CM01.1 Corrective Implementation Scope

*(Proposed only — NOT started. Awaits owner approval.)*

- Fix `CM-R02` (`React.lazy` route splitting + vendor chunking)
- Fix `CM-R03` (`decoding="async"`, `fetchPriority="high"`, hero preload; optimize image pipeline if tooling available)
- Fix `CM-R04` (sync `MacBookProFilm` stage tabs to scroll position)
- Fix `CM-R05` (keyboard-accessible mega menus + ARIA attributes)
- Fix `CM-R06` (`ChapterProgressNav` automatic light/dark contrast)
- Fix `CM-R08` (tighten Hero/Pro pin runway, remove `animate-bounce`)
- Fix `CM-R10` (mobile bottom buy bar on PDP + compare scroll hint)
- Fix `CM-R11` (branded 404 page)
- Fix `CM-R12` (`import.meta.dirname` in `vite.config.ts`)
- Fix `CM-R13` (remove dead code/exports & redundant `useLightText`)
- Optionally include `CM-R09` (remove unused backend/AI deps & update `metadata.json`/`package.json` **only if** owner confirms static SPA architecture with no planned Express/Gemini backend).

---

## 18. Testing Evidence and Limitations

### Verified Results
- **`npm run lint` (`tsc --noEmit`):** Exit code `0`, zero TypeScript errors.
- **`npm run build` (`vite build`):** Exit code `0`, built in `886ms` (`2145` modules). Output: `index.html` `2.28 kB`, CSS `62.69 kB` (`10.81 kB` gzip), JS `975.81 kB` (`289.71 kB` gzip). Emitted Vite 8 warning for `__dirname` (`vite.config.ts:22:40`) and chunk size > 500 kB.
- **Image Inspection:** Node binary JPEG header parsing verified all 6 files in `src/assets/images/` are `1376×768` (`414 KB`–`612 KB`, `3.2 MB` total) and replicated accurately to `dist/src/assets/images/`.
- **Static Code Grep:** Confirmed zero `dangerouslySetInnerHTML`, `innerHTML`, `window.alert`, `window.open`, `console.log`, `TODO`/`FIXME`, or hardcoded API keys. Identified unused code/deps listed in Sections 2–3.

### Blockers & Unavailable Checks (Why CM01 is Partially Complete)
1. **No Live Headless Browser / Device Viewport Rendering:** Visual inspection at `320px`–`1920px`, runtime console checks, interactive click/scroll smoke tests, 60 FPS profiling, memory leak checks, and Lighthouse Core Web Vitals could not be run inside this shell-only audit environment.
2. **No External Reference Fetch:** Live `https://www.apple.com/in/`, `/in/mac/`, and `/in/shop/buy-mac` pages were not inspected directly; no pixel-level comparison claims are made.
3. **No npm Lockfile for `npm audit`:** `npm audit --omit=dev` exited with `ENOLOCK` because the project uses `bun.lock`. Running `bun audit` or generating a lockfile (disallowed during read-only audit) is required for vulnerability scanning.

---

**Final Status:** `CM01 — Partially Complete (Static & Build Audit Complete; Live Browser, Security Lockfile, and Apple Reference Checks Blocked).`  
**No application source files were modified. Stopping now and awaiting owner approval before starting CM01.1.**
