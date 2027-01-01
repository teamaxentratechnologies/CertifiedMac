# CERTIFIEDMAC — Master Upgrade Specification v2.1

**Brand:** CertifiedMac (`CERTIFIED MAC`)  
**Developer:** Axentra Technologies  
**Location:** Shirdi, Maharashtra – 423109, India  
**WhatsApp:** `+91 84218 82741` (`918421882741` normalized for `wa.me`)  
**Email:** Pending *(do not invent or hardcode a live email until supplied by owner)*  
**Delivery Coverage:** Pan-India *(indicative courier/timeline enquiries only until carrier SLA is supplied)*  
**Pricing Model:** Indicative INR *(editable placeholder figures, frontend-only)*  
**Business Model:** Product catalogue with WhatsApp enquiries *(no live payment capture; Demo Checkout preserved)*  
**Architecture:** Frontend-only React 19 + Vite 8 + Tailwind CSS v4 + TypeScript 7 SPA  
**Visual Direction:** Unique luxury, Apple-inspired *(independent identity; no Apple logos, proprietary assets, or unverified authorization claims)*  
**Synchronized Baseline Commit (User-Provided):** `5f826ed873f5765a95e1d9dff8df9e858e602242`  
**Audit Gate:** CM01.4 Independent Runtime Closure Audit **PENDING** *(not claimed complete)*  
**Document Mode:** Strictly Read-Only Planning & Specification *(zero source modifications made)*  
**Date:** 2027-01-01  

---

## 1. Executive Summary

CertifiedMac currently operates as a stabilized, Mac-focused storefront containing 10 catalogue products (8 Macs, 2 accessories), 30 strictly validated hash routes, a 6-chapter GSAP/Lenis cinematic homepage, a horizontal lineup gallery, multi-facet Store filtering, 3-model Mac comparison, canonical catalogue-backed `localStorage` shopping bag, Demo Checkout with Indian mobile validation, live search, responsive WebP media optimization (18 variants from 6 studio JPEGs), and clean TypeScript/Vite 8 builds (`0` vulnerabilities via `bun audit`).

**Master Upgrade v2.1** expands CertifiedMac into a **complete Apple ecosystem catalogue and enquiry platform** covering:

1. **Mac** (existing lineup preserved intact)
2. **iPhone** (flagship, standard, compact/value lineups)
3. **iPad** (Pro, Air, standard, mini)
4. **Apple Watch** (Ultra, Series, SE)
5. **AirPods** (Pro, standard, Max)
6. **Vision** (spatial computing showcase & enquiry)
7. **TV & Home** (Apple TV 4K, HomePod, HomePod mini)
8. **Genuine Apple Accessories** (cases, MagSafe, chargers, cables, Apple Pencil, keyboards, displays, AirTag, straps)
9. **Refurbished Store — Grade A & Grade B** (dedicated transparent condition-graded catalogue for pre-owned/refurbished Apple hardware across eligible families)

All expansion preserves the frontend-only architecture, demo-only checkout, indicative INR pricing, and **WhatsApp-first enquiry workflow** (`+91 84218 82741`) for Pan-India availability, stock confirmation, trade-in, refurbished unit verification, and delivery estimates.

---

## 2. Current Baseline Inspection & Reusable Inventory

### 2.1 Existing Source Footprint (Verified Read-Only)
| Layer | Current Files | Current Capability | V2.1 Readiness |
| :--- | :--- | :--- | :--- |
| **Domain Types** | `src/types/index.ts` | Mac-centric `ProductCategory` (7 literals), flat `ProductSpecs` (Mac fields), `CartItem` with no `condition`/`grade`, `EcosystemItem` limited to 5 SVG types | Requires additive, backwards-compatible generalization |
| **Catalogue Data** | `src/data/products.ts` (`10` items), `src/data/content.ts` | 8 Macs + 2 accessories; Mac-only `NAV_ITEMS`, `SUPPORT_FAQS`, `SUGGESTED_SEARCHES`, `POLICY_CONTENT` (4 keys) | Needs modular domain splitting (`src/data/catalog/*.ts`) with unified `PRODUCTS` barrel |
| **Media Pipeline** | `src/data/assets.ts`, `src/components/ui/MediaFrame.tsx`, `src/assets/images/` (`6` JPGs + `18` WebPs), `public/assets/README.md` | `<picture>` WebP `srcset`, Vite `import.meta.glob` hash parity, lazy/eager `fetchPriority`, error fallback | Highly reusable; needs new slots for ecosystem families, accessories, and refurbished devices |
| **Routing** | `src/utils/routes.ts`, `src/hooks/useRouter.tsx`, `src/App.tsx` | Pure strict segment parser, `URIError`/prototype-key protection, exact `30` valid routes, `NotFoundPage`, `RouteErrorBoundary`, `React.lazy` chunks | Highly reusable; expand route table cleanly without breaking any existing 30 routes |
| **Cart & Integrity** | `src/utils/cart.ts`, `src/hooks/useCart.tsx`, `src/components/cart/CartDrawer.tsx` | Canonical `PRODUCTS` re-pricing, deduplication, `MAX_ITEM_QUANTITY = 10`, malformed `localStorage` recovery, `NaN`/`Infinity` guards | Strongly reusable; extend key/validation to include `condition` + `grade` and SKU/stock enquiry |
| **Validation** | `src/utils/validation.ts`, `src/utils/format.ts` | `isValidIndianMobile` (preserves 10-digit `91*`), `formatINR`, `formatStorage` | Directly reusable; add Indian PIN code helper for Pan-India delivery enquiry |
| **Motion** | `src/utils/gsap.ts`, `src/hooks/useSmoothScroll.ts`, `CinematicHeroFilm`, `MacBookProFilm`, `MacFamilyFilms`, `HorizontalLineupGallery`, `MotionPrimitives` | Centralized GSAP + ScrollTrigger, Lenis sync, `gsap.context()` cleanup, `prefers-reduced-motion` guard, adaptive `ChapterProgressNav` | Fully preserved for Mac chapters; extract reusable motion recipes for new category heroes |
| **UI Chrome** | `Navbar.tsx`, `SearchOverlay.tsx`, `Footer.tsx`, `BrandMark.tsx`, `EcosystemArt.tsx`, `ProductCard.tsx` | Accessible disclosure mega menus, full-screen search, `4:3` cards, geometric brand mark | Reusable with targeted extensions for 9-family navigation, condition badges, compatibility chips, WhatsApp CTA, and confirmed business identity |
| **Pages** | `HomePage`, `StorePage`, `CategoryPage`, `ProductDetailPage`, `ComparePage`, `CheckoutPage`, `SupportPage`, `EditorialPages`, `NotFoundPage` | Complete Mac storefront + Demo Checkout | Upgrade `StorePage`, `CategoryPage`, `ProductDetailPage`, `ComparePage`, `CheckoutPage`, `EditorialPages` to be family- & condition-aware |

### 2.2 Protected Functionality (Must Remain Unbroken)
- All **30 existing valid hash routes** and strict 404 rejection rules (`CM01.3-A02`).
- All **10 existing Mac & accessory products** (slugs, IDs, configurations, indicative INR prices, specs).
- All **6 cinematic Mac homepage chapters**, `MacBookProFilm` 6-stage scroll-synced tabs, `HorizontalLineupGallery`, and adaptive `ChapterProgressNav`.
- All **6 original studio JPEGs** and **18 responsive WebP variants** (`93.4%–98.0%` smaller than JPEGs).
- **Indian mobile number validation** (`CM01.3-A01` — including `9123456789`, `9198765432`, `9876543210`, `+919876543210`).
- **Canonical cart integrity** (`CM01.3-A03` — deduplication, cap `10`, catalogue re-pricing, `localStorage` recovery, `NaN`/`Infinity` protection).
- **Demo Checkout safeguards** (zero payment credentials, clear Demo Mode notice, `CM-DEMO-*` receipt ID).
- **Responsive accessibility baseline** (mobile sticky bottom PDP buy bar, Compare horizontal swipe cue, `Escape` focus restore on mega menus, `prefers-reduced-motion`).
- **Historical audit reports** (`CM01_BASELINE_AUDIT_REPORT.md`, `CM01_1_CORRECTIVE_IMPLEMENTATION_REPORT.md`, `CM01_3_FINAL_CORRECTIVE_IMPLEMENTATION_REPORT.md`).
- **Unused template dependencies** (kept untouched until owner explicitly approves removal).

### 2.3 Identified Architectural Constraints in Current Codebase
1. `ProductCategory` in `src/types/index.ts` only covers Mac sub-lines and `'accessories'`.
2. `ProductSpecs` is Mac-specific (`cpu`, `gpu`, `neuralEngine`, `memory` string) — awkward for AirPods, Watch bands, Vision Pro, Apple TV, cables, or cases.
3. `ConfigurationOption` assumes `memoryGB` + `storageGB` + `chip` — does not model iPhone/iPad connectivity (`Wi-Fi` vs `Wi-Fi + Cellular`), Watch case size (`42mm`/`46mm`/`49mm`) + band/GPS/Cellular, AirPods charging case type, Vision storage + Light Seal fit, or accessory device compatibility/pack size.
4. `StorePage` filters assume `maxPrice = 800000`, `memory`, `storage`, `chip`, and Mac-oriented screen brackets (`13-14`, `15-16`, `24-27`), which exclude accessories under `₹20,000` (slider `min={20000}`!) and lack `family`, `condition` (`New`/`Refurbished`), `grade` (`Grade A`/`Grade B`), `connectivity`, or `compatibleWith`.
5. `ComparePage` filters `PRODUCTS.filter(p => p.category !== 'accessories')` and renders a single flat Mac spec table — comparing an iPhone against a Mac Studio or AirPods against a Watch makes no sense without **family-scoped comparison**.
6. `CartItem.key` (`productId::finishName::configLabel`) has no `condition` or `grade` dimension — adding the same model as New and as Refurbished Grade A would collide unless distinct product IDs or condition-aware composite keys are enforced.
7. `BUSINESS_PLACEHOLDERS` in `src/data/content.ts` still contains `[+91 XX XXXX XXXX]` and `[Showroom / Office Street Address...]` instead of the confirmed Shirdi location and WhatsApp number `+91 84218 82741` (Email must stay clearly marked `Pending`).
8. `Navbar` already holds `9` top-level items on desktop (`1024px` tight fit). Adding iPhone, iPad, Watch, AirPods, Vision, TV & Home, Refurbished, and Accessories as flat top-level links will **overflow `1024px`–`1280px` headers**. Top navigation must be consolidated via clean ecosystem grouping and rich keyboard-accessible mega menus.
9. `metadata.json` and `index.html` describe CertifiedMac as Mac-only; `BrandMark` says `"Certified Mac"` (brand name stays `CertifiedMac` / `CERTIFIED MAC` per confirmed requirements, while descriptions evolve to complete Apple ecosystem).
10. `src/data/assets.ts` only has 6 studio renders; `EcosystemArt.tsx` has SVG silhouettes for only 5 items (missing `vision`, `tv-home`, `refurbished`).

---

## 3. Confirmed Business & Compliance Requirements

| Attribute | Value | UI / Copy Rule |
| :--- | :--- | :--- |
| **Brand** | CertifiedMac (`CERTIFIED MAC`) | Retain existing original geometric `BrandMark`; never copy Apple's logo or trademarks |
| **Developer** | Axentra Technologies | Attribute appropriately in footer colophon / About page as approved by owner |
| **Location** | Shirdi, Maharashtra – 423109, India | Display clearly on Contact, Footer, About, and Pan-India Delivery info |
| **WhatsApp** | `+91 84218 82741` | Primary enquiry channel via `https://wa.me/918421882741?text=...` |
| **Email** | **Pending** | Display `"Email: Pending"` or `"Coming soon — reach us on WhatsApp"` — NEVER invent a fake email or `mailto:` target |
| **Delivery** | Pan-India | Present Pan-India enquiry wording + PIN code estimate request via WhatsApp (no invented guaranteed SLA or fake courier tracking) |
| **Pricing** | Indicative INR | Clearly label every price as `"Indicative INR"` / `"Subject to availability & final quote"` |
| **Business Model** | Catalogue + WhatsApp Enquiries | Primary conversion: WhatsApp Enquiry; Secondary: Demo Shopping Bag / Demo Checkout |
| **Architecture** | Frontend-only | Zero backend APIs, zero database, zero live payment gateway, zero server secrets |
| **Checkout** | Demo only | Preserve explicit Demo Mode warning, zero card/UPI inputs, `CM-DEMO-*` receipt, plus add `"Send Bag on WhatsApp"` option |
| **Affiliation** | Independent showcase | Clearly state CertifiedMac is an independent retail brand showcase; no unverified Apple Authorized Reseller or Apple Certified Refurbished claims |

---

## 4. Universal Product Catalogue Architecture (Proposed)

### 4.1 Family & Category Taxonomy
Introduce a clean two-level hierarchy preserving **100% backwards compatibility** with every existing `ProductCategory` string:

| `ProductFamily` (Top-Level) | Sub-Categories (`ProductCategory`) | Existing / New |
| :--- | :--- | :--- |
| **`mac`** | `macbook-air`, `macbook-pro`, `imac`, `mac-mini`, `mac-studio`, `mac-pro` | **Existing (6 sub-categories, 8 SKUs preserved)** |
| **`iphone`** | `iphone-pro`, `iphone`, `iphone-e` *(or single `iphone` with series tag)* | New |
| **`ipad`** | `ipad-pro`, `ipad-air`, `ipad`, `ipad-mini` | New |
| **`watch`** | `watch-ultra`, `watch-series`, `watch-se` | New |
| **`airpods`** | `airpods-pro`, `airpods`, `airpods-max` | New |
| **`vision`** | `vision-pro` | New |
| **`tv-home`** | `apple-tv`, `homepod` | New |
| **`accessories`** | `accessories` *(sub-typed via `accessoryType`: `display`, `input`, `case`, `power`, `audio`, `pencil`, `tracker`, `cable`, `band`)* | **Expanded (2 existing SKUs preserved)** |

> **Condition Axis (Orthogonal to Family):** Every product (or SKU listing) carries `condition: 'new' | 'refurbished'` and optional `refurbishedGrade?: 'grade-a' | 'grade-b'`. Refurbished items are **also browsable under a dedicated `/refurbished` hub** with `/refurbished/grade-a` and `/refurbished/grade-b` filters — keeping families clean and avoiding duplicate category sprawl!

### 4.2 Proposed Universal TypeScript Schema (`src/types/index.ts` Extension)
Keep existing fields required/compatible on Mac products while adding optional structured ecosystem fields:

```ts
export type ProductFamily =
  | 'mac'
  | 'iphone'
  | 'ipad'
  | 'watch'
  | 'airpods'
  | 'vision'
  | 'tv-home'
  | 'accessories';

export type ProductCondition = 'new' | 'refurbished';
export type RefurbishedGrade = 'grade-a' | 'grade-b';

export type AccessorySubType =
  | 'display'
  | 'keyboard-mouse'
  | 'case-sleeve'
  | 'power-charging'
  | 'cable-adapter'
  | 'apple-pencil'
  | 'watch-band'
  | 'tracker'
  | 'audio-accessory';

export interface RefurbishedDetails {
  grade: RefurbishedGrade;
  cosmeticCondition: string;      // e.g., "Minimal to zero visible wear at arm's length"
  screenCondition: string;        // e.g., "Clean display; no cracks or bright dead pixels"
  batteryHealthPolicy: string;    // e.g., "Checked threshold — confirm exact unit % on WhatsApp"
  includedItems: string[];        // e.g., ["Device", "Compatible charging cable (verify on enquiry)"]
  boxType: 'Original Box' | 'CertifiedMac Neutral Box' | 'Confirm on Enquiry';
  inspectionChecklist: string[];  // Functional test points (non-Apple-certified independent check)
  warrantyNote: string;           // Placeholder: "[Insert verified store warranty duration & terms]"
  unitDisclaimer: string;         // "Exact cosmetic grade, serial check, and battery % confirmed per unit prior to dispatch."
}

export interface CompatibilityTag {
  family: ProductFamily;
  slugs?: string[];               // Optional exact compatible product slugs
  label: string;                  // e.g., "MacBook Air 13\"/15\" (M2–M4)" or "USB-C iPhones"
}

export interface SpecRow {
  label: string;
  value: string;
  comparableKey?: string;         // Enables family-specific side-by-side comparison alignment
}

export interface SpecGroup {
  title: string;                  // e.g., "Performance", "Display", "Camera", "Health & Sensors", "Spatial Computing"
  rows: SpecRow[];
}

export interface ConfigurationOption {
  id: string;
  label: string;
  chip: string;                   // Retained for existing Mac callers; "N/A" or accessory spec for non-compute
  cpu: string;
  gpu: string;
  memoryGB: number;
  storageGB: number;
  priceDeltaINR: number;
  // V2.1 additive fields:
  connectivity?: 'Wi-Fi' | 'Wi-Fi + Cellular' | 'GPS' | 'GPS + Cellular' | 'Bluetooth' | 'USB-C' | 'Thunderbolt';
  caseSizeMm?: number;            // Apple Watch (40, 42, 44, 46, 49)
  bandStyle?: string;             // Apple Watch strap option
  chargingCase?: 'USB-C MagSafe' | 'USB-C' | 'Wireless' | 'Smart Case';
  editionLabel?: string;          // e.g., "Standard Glass", "Nano-texture", "Compact", "Numeric"
  isRefurbishedSku?: boolean;
  refurbishedGrade?: RefurbishedGrade;
}

export interface Product {
  // ...all existing fields preserved verbatim...
  family?: ProductFamily;                // Derived via helper if omitted on legacy Mac items (safe migration)
  condition?: ProductCondition;          // Defaults to 'new'
  refurbishedDetails?: RefurbishedDetails;
  isGenuineAccessory?: boolean;          // Clearly marks genuine Apple accessory catalogue items
  accessorySubType?: AccessorySubType;
  compatibility?: CompatibilityTag[];
  specGroups?: SpecGroup[];              // Drives rich PDP & comparison matrices for every family
  whatsappEnquiryNote?: string;          // Optional extra prompt context (e.g., "Ask for Light Seal fitting")
  enquiryOnly?: boolean;                 // Optional for rare/flagship items like Vision Pro / Mac Pro
  compareKey?: string;                   // Groups comparable models (default: family)
}

export interface CartItem {
  // ...all existing fields preserved verbatim...
  family?: ProductFamily;
  condition?: ProductCondition;
  refurbishedGrade?: RefurbishedGrade;
}
```

### 4.3 Backwards-Compatibility Strategy
- Every existing Mac product and accessory in `src/data/products.ts` remains valid **unchanged** — helper functions in `src/utils/catalog.ts` (`getProductFamily(p)`, `getProductCondition(p)`, `getProductSpecGroups(p)`) derive defaults for legacy entries automatically so CM02.1 migration is zero-risk.
- Catalogue data splits cleanly by domain once implementation begins:
  - `src/data/catalog/mac.ts` (existing 8 Macs moved intact, zero slug/price/spec changes)
  - `src/data/catalog/iphone.ts`
  - `src/data/catalog/ipad.ts`
  - `src/data/catalog/watch.ts`
  - `src/data/catalog/airpods.ts`
  - `src/data/catalog/vision.ts`
  - `src/data/catalog/tvHome.ts`
  - `src/data/catalog/accessories.ts` (2 existing accessories preserved + genuine Apple accessories expansion)
  - `src/data/catalog/refurbished.ts` (Grade A & Grade B listings referencing clear `condition: 'refurbished'` & unique `id`/`slug` e.g. `refurb-iphone-15-pro-grade-a`)
  - `src/data/products.ts` becomes a lightweight re-export barrel combining all domain arrays so existing imports (`import { PRODUCTS, getProductBySlug } from '../data/products'`) continue working with zero churn!

---

## 5. Refurbished Store (Grade A & Grade B) & Genuine Accessories Architecture

### 5.1 Refurbished Transparency & Grading Standard
**Compliance Guardrail:** Never label refurbished items as *"Apple Certified Refurbished"* unless official Apple program authorization is verified. Label as **"CertifiedMac Graded Pre-Owned / Refurbished"** with explicit independent inspection notes.

| Attribute | **Grade A — Excellent / Near-Mint** | **Grade B — Very Good / Value** |
| :--- | :--- | :--- |
| **Visual Badge** | Subtle silver/emerald-neutral editorial tag (`Grade A`) | Subtle warm-graphite editorial tag (`Grade B`) |
| **Cosmetic Body** | Minimal to negligible micro-marks; invisible at normal arm's length | Light visible scuffs, minor nicks, or faint wear from regular use; zero structural dents/bends |
| **Display / Glass** | Clean glass; no cracks, deep scratches, or bright dead pixels | Functional, responsive display; faint hairline micro-scratches possible under direct glare |
| **Battery Health** | Verified above store Grade A threshold *(exact % placeholder confirmed per unit on WhatsApp before dispatch)* | Verified healthy operational threshold *(exact % placeholder confirmed per unit on WhatsApp)* |
| **Functional Check** | Ports, speakers, mics, cameras, biometrics (Face ID / Touch ID), wireless, sensors, thermals | Same full functional checklist as Grade A — grade reflects cosmetics/battery only, never defective core hardware |
| **Accessories & Box** | Neutral protective box or original box if available *(confirmed per unit)*; compatible cable noted clearly | Neutral protective box; confirm included cable/adapter on WhatsApp enquiry |
| **Warranty** | `[Insert owner-verified Grade A warranty period & terms — Placeholder]` | `[Insert owner-verified Grade B warranty period & terms — Placeholder]` |
| **Pricing** | Indicative INR placeholder showing clear `"Condition: Refurbished · Grade A"` label (no fabricated `"Save 60%!"` fake strikethrough MRPs) | Indicative INR placeholder showing clear `"Condition: Refurbished · Grade B"` label |

### 5.2 Dedicated Refurbished UX Features
- Dedicated `/refurbished` landing page explaining **How We Grade**, **Grade A vs Grade B side-by-side matrix**, **Independent Inspection Checklist**, **Unit Verification via WhatsApp** (request real photos, serial check, battery % before booking), and filterable refurbished product grid.
- Clear condition toggles inside `StorePage` (`All` / `New` / `Refurbished` → `Grade A` / `Grade B`).
- `ProductCard` & `ProductDetailPage` render unmistakable condition badges (`New` omitted for visual calm or subtle label; `Refurbished · Grade A` / `Refurbished · Grade B` always prominently visible).
- Distinct product slugs/IDs (e.g., `/products/macbook-air-m2-13-refurb-a`) so SEO/hash URLs, bag keys, and WhatsApp enquiry messages never confuse a New unit with a Grade A or Grade B unit!

### 5.3 Genuine Apple Accessories Catalogue Architecture
- Sub-categories covered via `accessorySubType`:
  - **Displays:** Studio Display 27" *(existing)*
  - **Keyboards, Mice & Trackpads:** Magic Keyboard & Mouse Kit *(existing)*, Magic Keyboard (USB-C), Magic Trackpad, iPad Magic Keyboard
  - **Apple Pencil:** Apple Pencil Pro, Apple Pencil (USB-C)
  - **Power & Charging:** MagSafe Charger, USB-C Power Adapters (20W/30W/35W/70W/140W), braided USB-C/MagSafe 3 cables
  - **Protection:** Silicone/Clear/FineWoven-class MagSafe cases, iPad Smart Folio
  - **Audio & Tracking:** AirTag (1-pack / 4-pack), replacement ear tips / cables
  - **Apple Watch Bands:** Sport Loop, Sport Band, Milanese/Ocean-style straps
- **Compatibility Architecture (`src/utils/compatibility.ts`):**
  - Every accessory declares structured `compatibility: CompatibilityTag[]`.
  - PDP of any Mac / iPhone / iPad / Watch / Vision shows a concise **"Works Seamlessly With"** cross-sell strip (computed dynamically via `getCompatibleAccessories(product)`).
  - Accessory PDP shows a **"Compatible Devices"** pill/list linking directly to matching device PDPs.
  - Accessories under `₹20,000` (e.g., cables, AirTag, adapters) are fully filterable once `StorePage` price slider lower bound updates from `₹20,000` → `₹1,000` (or dynamic `min`/`max` derived from `PRODUCTS`!).

---

## 6. WhatsApp Enquiry Integration & Pan-India Delivery Flow

### 6.1 Centralized Pure Utility (`src/utils/whatsapp.ts`)
Zero backend required; uses the official WhatsApp click-to-chat endpoint:
- **Normalized constant:** `CERTIFIEDMAC_WHATSAPP_E164 = '918421882741'` (display: `+91 84218 82741`)
- **URL builder:** `buildWhatsAppUrl(message: string): string` → `https://wa.me/918421882741?text=${encodeURIComponent(safeTrimmedMessage)}` (capped safely at ~1,500 chars to prevent mobile browser URL truncation).
- **Safe opening policy (iFrame/popup-resilient):** Prefer standard `<a href={waUrl} target="_blank" rel="noopener noreferrer">` (no `window.open` popup-blocker failures or `alert()` calls!), paired with a **"Copy Enquiry Message"** clipboard fallback with toast feedback for desktop users without WhatsApp installed.

### 6.2 Structured Message Templates
1. **Product Enquiry (PDP):**
   ```
   Hello CertifiedMac,
   I'd like to enquire about:
   • Product: {name}
   • Condition: {New / Refurbished – Grade A / Grade B}
   • Finish: {finishName}
   • Configuration: {configLabel}
   • Indicative Price: {formatINR(unitPriceINR)}
   • Delivery PIN: {pincode || 'To confirm (Pan-India)'}
   Please confirm availability, final quote, and dispatch timeline.
   ```
2. **Refurbished Unit Verification Enquiry:**
   Appends: `"Please share actual unit photos, battery health %, box/accessory details, and warranty terms."`
3. **Shopping Bag / Multi-Item Enquiry (`CartDrawer` + `CheckoutPage`):**
   Lists every canonical item (name, condition/grade, finish, config, qty, line total), subtotal (indicative INR), optional customer name/city/PIN, and disclaimer `"Generated from CertifiedMac preview catalogue — please confirm final quote."`
4. **Pan-India Delivery & PIN Code Check Enquiry:**
   Lightweight inline widget (on PDP, `/refurbished`, `/checkout`, `/contact`) accepting a **6-digit Indian PIN code** validated via shared `isValidIndianPincode(pin)` (rejects leading `0`, non-digits, wrong length). Since frontend-only has no live courier API, it cleanly confirms format validity, states *"Pan-India dispatch available — confirm exact ETA & insured courier charge for PIN {pin} on WhatsApp"*, and opens a pre-filled WhatsApp enquiry!
5. **General Advisory / Bulk / Trade-In Enquiry (`/contact`, `/support`, Footer):**
   Pre-populates topic, model interest, and Shirdi/Pan-India note.

### 6.3 Entry Points & Visual Discipline
- **Subtle floating WhatsApp quick-access button** *(desktop & mobile bottom-right, hidden or stacked cleanly above the PDP mobile sticky bottom purchase bar so zero overlap occurs, with accessible `aria-label` and `prefers-reduced-motion` support)*.
- **PDP Primary + Secondary CTA pairing:** Keep `Add to Bag` (for comparison/multi-item shortlist/demo checkout) alongside crisp `Enquire on WhatsApp` (using existing luxury dark/emerald-muted or obsidian outline style — avoid loud neon-green spam styling that breaks the Apple-inspired luxury aesthetic!).
- **CartDrawer & CheckoutPage:** Offer `"Send Bag via WhatsApp"` right beside `"Proceed to Demo Checkout"` / `"Place Demo Order"`.
- **Contact & Footer:** Display confirmed **Shirdi, Maharashtra – 423109, India**, **WhatsApp `+91 84218 82741`**, and **`Email: Pending`** honestly.

---

## 7. Updated Routing, Navigation, Search, Filtering & Comparison Architecture

### 7.1 Route Expansion (Preserving All 30 Existing Valid Routes!)
All 30 routes in `src/utils/routes.ts` remain **identical and valid**:

| Route Group | Routes | Notes |
| :--- | :--- | :--- |
| **Existing Static (16)** | `/`, `/store`, `/mac`, `/macbook-air`, `/macbook-pro`, `/imac`, `/mac-mini`, `/mac-studio`, `/mac-pro`, `/accessories`, `/offers`, `/compare`, `/checkout`, `/support`, `/about`, `/contact` | **100% preserved** |
| **Existing Dynamic (14)** | `/products/:slug` (10 existing), `/policies/:slug` (4 existing: `privacy`, `terms`, `refund`, `shipping`) | **100% preserved** |
| **New Ecosystem Hubs (6)** | `/iphone`, `/ipad`, `/watch`, `/airpods`, `/vision`, `/tv-home` | Reuses generalized `CategoryPage` with theme-matched dark/light editorial hero & family highlights |
| **New Refurbished Hub (1–3)** | `/refurbished` *(optional query `?grade=grade-a` / `?grade=grade-b` or dedicated `/refurbished/grade-a`, `/refurbished/grade-b`)* | Recommended: `/refurbished` + clean query filter + strict validation for optional `/refurbished/grade-a` and `/refurbished/grade-b` |
| **New Policy/Info (Optional, 1–2)** | `/policies/refurbished-grading`, `/policies/warranty` | Strict `Object.prototype.hasOwnProperty.call` validation maintained |
| **New Product Slugs** | `/products/:slug` for all new New, Genuine Accessory, and Refurbished SKUs | Strict lookup against unified `PRODUCTS` barrel |

*All strict `CM01.3-A02` guarantees remain enforced: safe `decodeURIComponent`, double-slash rejection, encoded-separator rejection, exact segment counts, prototype-key immunity, branded `NotFoundPage` + dark navbar synchronization.*

### 7.2 Consolidated Global Navigation (Solving `1024px` Fit)
Instead of 14+ overflowing top-level links, keep **`Navbar` at 9 compact top-level slots** (`h-12`, crisp single-line fit at `1024px`–`1920px`):
1. **Store** *(mega menu: All Products, New Arrivals, Genuine Accessories, Selected Offers, Compare, Bag, Pan-India Enquiry)*
2. **Mac** *(mega menu: MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio, Mac Pro, Compare Mac)*
3. **iPhone** *(mega menu: Pro lineup, Standard lineup, Compare iPhone, Refurbished iPhones, Cases & MagSafe)*
4. **iPad** *(mega menu: iPad Pro, iPad Air, iPad, iPad mini, Apple Pencil & Keyboards)*
5. **Watch** *(mega menu: Ultra, Series, SE, Bands & Chargers)*
6. **AirPods** *(mega menu: AirPods Pro, AirPods, AirPods Max)*
7. **More** *(mega menu: **Vision**, **TV & Home**, **Accessories**, Compare, Support)* — **OR** keep **Vision**, **TV & Home**, **Refurbished**, **Accessories** cleanly as 8–9 items:
   - `Store` | `Mac` | `iPhone` | `iPad` | `Watch` | `AirPods` | `Vision & Home` (mega: Vision Pro, Apple TV, HomePod) | `Accessories` | `Refurbished`
   *(Recommended: 9 exact slots matching current `Navbar` width budget, with `Support` + `Offers` + `Compare` cleanly accessible inside `Store` mega menu, mobile drawer, Search quick links, and Footer! Verify at `1024px` in browser QA.)*

### 7.3 Search, Store Filtering & Family-Scoped Comparison
- **`SearchOverlay.tsx`:** Index `family`, `condition`, `refurbishedGrade`, `accessorySubType`, `compatibility[].label`, `specGroups`, and `configurations[].label`. Add suggested terms across ecosystem (`iPhone 16 Pro`, `iPad Air`, `Watch Ultra`, `AirPods Pro`, `Vision Pro`, `Refurbished Grade A`, `MagSafe`). Add optional keyboard `ArrowUp`/`ArrowDown`/`Enter` navigation (`CM-R14` synergy).
- **`StorePage.tsx`:**
  - Dynamic price range derived from catalogue (`min` `₹1,000` to `max` `PRODUCTS` ceiling).
  - Top family tabs (`All`, `Mac`, `iPhone`, `iPad`, `Watch`, `AirPods`, `Vision`, `TV & Home`, `Accessories`, `Refurbished`).
  - Conditional sidebar filters: Condition (`All`, `New`, `Refurbished`), Refurbished Grade (`All`, `Grade A`, `Grade B`), Sub-category (contextual to family), Chip/Series, Memory/Storage (hidden for non-compute accessories), Connectivity, Compatibility (`Works with...`), Availability.
  - Sort options: `Recommended`, `Price: Low to High`, `Price: High to Low`, `Newest`.
  - Sync selected tab/filter with URL hash query parameters (`#/store?family=iphone&condition=refurbished&grade=grade-a`) so links from mega menus/footer land pre-filtered!
- **`ComparePage.tsx`:**
  - Add a **Family Selector** at top (`Mac`, `iPhone`, `iPad`, `Watch`, `AirPods`, `Vision`, `TV & Home`, plus optional `Condition` badge per slot) so users compare **3 products within the same family** with aligned `comparableKey` rows from `specGroups` (e.g., Camera & Action Button for iPhone, Case Size & Health Sensors for Watch, ANC & Battery for AirPods)!
  - Preserves existing `Highlight differences only` toggle, mobile horizontal swipe hint, and contained fade edge.

### 7.4 Cart Integrity Extension (`src/utils/cart.ts`)
- Extend `buildCartItemKey(productId, finishName, configLabel, condition, refurbishedGrade)` cleanly (keeping legacy format when `condition === 'new'` or strictly checking canonical `product.condition` / `product.refurbishedDetails?.grade` from `PRODUCTS`).
- Preserve **100% of CM01.3-A03 rules**: catalogue-only price recalculation, duplicate merging capped at `MAX_ITEM_QUANTITY = 10`, malformed `localStorage` scrubbing, `NaN`/`Infinity` guards, StrictMode-safe `itemsRef` toasts.

---

## 8. Unique Luxury Visual Design & Cinematic Animation Strategy

### 8.1 Visual Identity Evolution (Luxury Apple-Inspired, Distinctly CertifiedMac)
Keep the disciplined existing Tailwind v4 token base (`src/index.css`):
- **Core Surfaces:** Obsidian (`#070709`), Deep Graphite (`#111114`), Graphite Ink (`#1D1D1F`), Pearl White (`#F5F5F7`), Pure White (`#FFFFFF`).
- **Luxury Metallic Accents (Introduced Sparingly):** Titanium Brushed Silver (`#C8CACE`), Champagne Warm Sand (`#B9A996` — for subtle luxury badges/Grade dividers), Deep Sapphire Accent (`#0071E3` / `#2997FF` retained for primary action clarity), Muted Slate Green (`#1F6E52` — subtle editorial tint for WhatsApp/verified-condition notes, never neon `#25D366` clutter).
- **Typography:** Retain `Plus Jakarta Sans` (display, tight tracking `-0.03em`), `DM Sans` (body), and `IBM Plex Mono` (`tabular-nums` for indicative INR prices, specs, PIN codes, and grade codes).
- **Unboxed Editorial Discipline:** Generous negative space, `aspect-[4/3]` / `aspect-[16/10]` consistent media containers, alternating obsidian/pearl chapters, minimal border weight (`border-black/[0.07]` / `border-white/10`), crisp condition chips (never bloated pill soup).

### 8.2 Homepage Macro Flow (Preserving All 6 Mac Chapters!)
1. **Flagship Ecosystem Opening / Existing `CinematicHeroFilm`:** Preserve the obsidian hero MacBook chapter — optionally introduce a whisper-quiet eyebrow/sub-line noting *"The Complete Apple Ecosystem · Curated in Shirdi · Pan-India Enquiry"*.
2. **Existing Mac Cinematic Chapters (`MacBookProFilm`, `MacBookAirFilm`, `IMacColorFilm`, `MacMiniFilm`, `MacStudioFilm`, `HorizontalLineupGallery`):** **100% preserved intact** with existing reduced-motion & tightened pin durations.
3. **NEW — Complete Apple Ecosystem Interactive Showcase Band:** Replaces the 5-card SVG-only teaser with an elevated **8-tile architectural bento/carousel** covering `Mac`, `iPhone`, `iPad`, `Apple Watch`, `AirPods`, `Vision`, `TV & Home`, and `Genuine Accessories` linking directly to each dedicated hub (with upgraded SVG silhouettes or authorized photography per manifest).
4. **NEW — Curated Refurbished Atelier Band (`Grade A & Grade B`):** Calm dark-graphite editorial band explaining the independent 2-tier grading system, battery/cosmetic transparency, direct link to `/refurbished`, and WhatsApp unit-photo verification CTA.
5. **Featured Products Across Ecosystem** *(tabbed quick-switch: `Featured`, `Mac`, `iPhone`, `iPad`, `Refurbished` — capped cleanly at 6 cards per tab to protect viewport rhythm).*
6. **Pan-India Delivery & WhatsApp Advisory Band** *(Shirdi, Maharashtra – 423109 origin, PIN code enquiry input, direct WhatsApp button, honest Demo Checkout note).*
7. **Closing Cinematic CTA + Updated Ecosystem Footer.**

### 8.3 Reusable Motion Architecture & Performance Budget
- **Keep single centralized GSAP entry** (`src/utils/gsap.ts`) and Lenis (`useSmoothScroll.ts`).
- **Introduce 2 lightweight reusable category-hero choreography presets** (avoiding heavy pinning on secondary pages so total scroll runway stays crisp and snappy):
  - `EcosystemHeroParallax` (subtle non-pinned vertical depth scrub on desktop, static fallback on mobile / `prefers-reduced-motion`).
  - `RevealStaggerGrid` (one-shot `IntersectionObserver` / Framer Motion / GSAP `once: true` entrance for product & accessory grids).
- **Performance Guardrails:**
  - Defer all new ecosystem pages, data chunks (optional lazy JSON/TS dynamic imports per family if bundle grows), and `RefurbishedPage` via `React.lazy` + `Suspense`.
  - Evaluate `framer-motion` `LazyMotion` (`domAnimation`) in CM04 to shave initial JS further below baseline `~907 kB`.
  - Pre-register all future photos in `public/assets/README.md` with strict WebP `640w`/`1024w`/`1376w` pipeline matching existing `MediaFrame` (`93%+` byte savings).
  - Never use CSS `hue-rotate`/`sepia` tint hacks once authorized per-finish photos arrive; document any temporary placeholder art honestly.

---

## 9. Governance, Legal & Transparency Safeguards

- Retain independent showcase disclaimer (no Apple logo, no unverified Apple Authorized Reseller, Apple Premium Reseller, or Apple Certified Refurbished wording).
- Retain Demo Checkout disclaimer (zero card/UPI collection, zero payment gateway).
- Never invent an email address (display `Pending`), fake GST number, fake customer reviews, fake star ratings, fake countdown timers, fake discount strikethroughs, or unverified warranty periods.
- Keep `src/utils/routes.ts` prototype-pollution protections and `MediaFrame` `referrerPolicy="no-referrer"`.
- Maintain strict `no-innerHTML` / `no-dangerouslySetInnerHTML` / `no-window.open` / `no-window.alert` security discipline.

---

**Document Scope Confirmation:** Read-only planning artifact only. Zero application source files, historical audit reports, media assets, or dependencies were modified.

**CERTIFIEDMAC V2.1 — MASTER UPGRADE PLANNING COMPLETE, PENDING CM01.4 INDEPENDENT CLOSURE AND OWNER APPROVAL.**
