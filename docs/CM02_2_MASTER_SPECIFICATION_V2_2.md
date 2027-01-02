# CertifiedMac — Master Specification v2.2 (Read-Only Planning Baseline)

- **Brand:** CertifiedMac (`CERTIFIED MAC`)
- **Developer:** Axentra Technologies
- **Repository:** `https://github.com/teamaxentratechnologies/CertifiedMac`
- **Location:** Shirdi, Maharashtra – 423109, India
- **Primary Enquiry Channel (WhatsApp):** `+91 84218 82741` (`https://wa.me/918421882741`)
- **Email:** **Pending** *(never fabricate or hardcode a fake email or `mailto:` target)*
- **Delivery Coverage:** Pan-India *(PIN-code enquiry + indicative dispatch note; no invented SLA/courier API)*
- **Pricing Model:** Indicative INR *(editable placeholder figures, frontend-only)*
- **Business Model:** Product catalogue with WhatsApp-first enquiries *(Demo Checkout preserved; zero live payments)*
- **Architecture:** Frontend-only React 19 + Vite 8 + Tailwind CSS v4 + TypeScript 7 SPA
- **Visual Direction:** Unique luxury, Apple-inspired *(independent identity; no Apple logos, proprietary trademarks, or unverified authorization claims)*
- **Current Verified Baseline:**
  - `CM01.5-A01` (strict Indian mobile validation) and `CM01.5-A02` (single URL-decoding boundary): **implemented in source**, pending external runtime closure (`docs/CM01_5_TARGETED_RESIDUAL_CORRECTIVE_IMPLEMENTATION_REPORT.md`).
  - `CM-MEDIA01` (authentic Mac mini M4 2024 CC BY 4.0 photograph + 3 responsive WebP variants): **implemented & reconciled**, backups preserved in `src/assets/images/backups/` (`docs/CM_MEDIA01_AUTHENTIC_MAC_MINI_IMAGE_CORRECTION_REPORT.md`).
- **Predecessor Specification:** `docs/CM02_1_MASTER_SPECIFICATION_V2_1.md` *(preserved unchanged as historical V2.1 baseline)*
- **Document Mode:** Strictly read-only planning & documentation. **Do NOT begin CM02 implementation until external closure and explicit owner approval.**

---

## 1. What Changed from V2.1 to V2.2

| Area | V2.1 Baseline | V2.2 Expanded Specification |
| :--- | :--- | :--- |
| **Stabilization Status** | CM01.4 pending against `5f826ed` | Incorporates implemented **CM01.5** (`A01` strict phone grammar, `A02` single URL-decode boundary) — *external closure still pending* |
| **Authentic Imagery Precedent** | All 6 assets were studio renders | **`CM-MEDIA01` completed:** Mac mini (M4, 2024) now uses authentic CC BY 4.0 photography (`File:Mac mini 2024.jpg` by Seasider53) with 640/1024/1376 WebP variants, attribution, and backups |
| **Target Catalogue Scale** | Qualitative multi-family expansion | Concrete **285+ proposed listings** across all **9 shopping categories** (see companion `docs/CM02_2_CATALOGUE_BLUEPRINT_285_PLUS_AND_ROADMAP.md`) |
| **Category Structure** | 8 families + orthogonal refurbished | **9 dedicated shopping categories** (`Mac`, `iPhone`, `iPad`, `Apple Watch`, `AirPods`, `Vision`, `TV & Home`, `Genuine Accessories`, `Refurbished Store`) |
| **Marketplace UX** | Basic filtering, search, compare, cart | **Advanced marketplace features:** saved shortlist/wishlist, recently viewed, URL-synced multi-facet filters, family-scoped 3-way compare, bundle/compatibility cross-sell, PIN-code delivery enquiry, quick-view drawer, stock/enquiry badges |
| **Media Governance** | Generic placeholder notice | Strict **zero-AI-render / zero-unlicensed-scrape rule** for real Apple products; verified CC BY 4.0 / CC0 / owner-supplied authorized photography pipeline with mandatory attribution & backups |

---

## 2. Complete Apple Ecosystem & Nine Shopping Categories

CertifiedMac V2.2 organizes **285+ proposed listings** across **9 top-level shopping categories** while preserving all **30 existing hash routes** and all **10 existing baseline products** unchanged:

| # | Shopping Category | Primary Route | Sub-Lines Covered | Proposed Listings Target |
| :---: | :--- | :--- | :--- | :---: |
| 1 | **Mac** | `/mac` *(+ 6 existing sub-routes)* | MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio, Mac Pro | **38** *(8 existing preserved)* |
| 2 | **iPhone** | `/iphone` | Flagship Pro/Pro Max, Standard/Plus, Compact/Value & prior-gen value SKUs | **42** |
| 3 | **iPad** | `/ipad` | iPad Pro, iPad Air, iPad (base), iPad mini (Wi-Fi & Cellular) | **30** |
| 4 | **Apple Watch** | `/watch` | Watch Ultra, Watch Series, Watch SE (case sizes, GPS/Cellular, band pairings) | **28** |
| 5 | **AirPods** | `/airpods` | AirPods Pro, AirPods (USB-C / ANC), AirPods Max (finishes & editions) | **12** |
| 6 | **Vision** | `/vision` | Apple Vision Pro (storage tiers & enquiry-only Light Seal fitting flow) | **6** |
| 7 | **TV & Home** | `/tv-home` | Apple TV 4K (Wi-Fi / Ethernet), HomePod, HomePod mini (finishes) | **12** |
| 8 | **Genuine Accessories** | `/accessories` | Displays, Keyboards/Mice/Trackpads, Apple Pencil, MagSafe/Power, Cables/Adapters, Cases/Folios, Watch Bands, AirTag | **65** *(2 existing preserved)* |
| 9 | **Refurbished Store** | `/refurbished` *(+ Grade A / B filter routes)* | **Grade A (Excellent)** & **Grade B (Very Good)** independently inspected Apple hardware across Mac, iPhone, iPad, Watch, AirPods, TV & Home | **56** *(28 Grade A + 28 Grade B)* |
| **Total** | **9 Shopping Categories** | **All 30 legacy routes + new hubs** | **Complete Apple Ecosystem (New + Refurbished + Accessories)** | **289 listings** *(target: 285+)* |

---

## 3. Centralized Scalable Product Catalogue Architecture

### 3.1 Modular Domain Structure (Zero-Churn Barrel)
Instead of a single monolithic `src/data/products.ts` (which would bloat past 15,000 lines at 285+ listings), split cleanly into lazy-friendly domain modules while preserving every existing import signature:

```text
src/data/catalog/
  schema.ts             # Shared enums, defaults, runtime invariant validator
  mac.ts                # 8 existing Macs (unchanged) + expanded Mac listings
  iphone.ts             # iPhone family listings
  ipad.ts               # iPad family listings
  watch.ts              # Apple Watch family listings
  airpods.ts            # AirPods family listings
  vision.ts             # Apple Vision listings (enquiryOnly: true)
  tvHome.ts             # Apple TV 4K & HomePod listings
  accessories.ts        # 2 existing accessories (unchanged) + genuine Apple accessories
  refurbished.ts        # Grade A & Grade B refurbished listings (condition: 'refurbished')
  index.ts              # Unified barrel + lookup maps (byId, bySlug, byFamily, byCondition)
src/data/products.ts    # Thin backwards-compatible re-export barrel
```

### 3.2 Performance & Chunk Scaling Strategy for 285+ Listings
- Keep **initial bundle lean** by separating `HomePage` featured summaries (`featured.ts` lightweight index) from the full 289-listing catalogue loaded lazily inside `StorePage`, `CategoryPage`, `ProductDetailPage`, `ComparePage`, `RefurbishedPage`, and `SearchOverlay` when needed.
- Use `Map<string, Product>` O(1) indexes (`PRODUCT_BY_ID`, `PRODUCT_BY_SLUG`, `PRODUCTS_BY_FAMILY`) instead of repeated linear `.find()` scans.
- Paginate or window `StorePage` / `RefurbishedPage` results (`24` cards per page / `"Load More"` button) so DOM node count stays fast on mobile devices.
- Keep `vite build` chunks under `500 kB` with zero warnings.

### 3.3 Unified Type & Listing Schema
Retains all existing Mac fields for 100% backwards compatibility and adds:
- `family: ProductFamily` (`mac` | `iphone` | `ipad` | `watch` | `airpods` | `vision` | `tv-home` | `accessories`)
- `condition: 'new' | 'refurbished'`
- `refurbishedGrade?: 'grade-a' | 'grade-b'`
- `refurbishedDetails?: RefurbishedDetails` *(cosmetic notes, screen status, battery health threshold placeholder, box/accessories included, independent inspection checklist, warranty placeholder, unit-verification disclaimer)*
- `isGenuineAccessory?: boolean` & `accessorySubType?: AccessorySubType`
- `compatibility?: CompatibilityTag[]` *(bidirectional device ↔ accessory matching)*
- `specGroups?: SpecGroup[]` *(with `comparableKey` for family-scoped side-by-side comparison)*
- `enquiryOnly?: boolean` *(for flagship/fit-dependent items such as Vision Pro or Mac Pro)*
- `mediaAttributionId?: string` *(links directly to verified license/attribution registry entry!)*
- `mediaStatus: 'verified-photo' | 'studio-fallback' | 'awaiting-licensed-photo'` *(honest provenance tracking — zero silent placeholders!)*

---

## 4. New vs. Refurbished Products & Grade A / Grade B Offers

**Mandatory Legal Guardrail:** Never label refurbished items *"Apple Certified Refurbished"* unless official Apple authorization is verified. Label as **"CertifiedMac Graded Pre-Owned / Refurbished"** with explicit independent inspection notes.

| Attribute | **New** | **Refurbished · Grade A (Excellent)** | **Refurbished · Grade B (Very Good)** |
| :--- | :--- | :--- | :--- |
| **Listing Isolation** | Dedicated slug & ID | Separate slug (`*-refurb-a`) & ID | Separate slug (`*-refurb-b`) & ID |
| **Condition Badge** | Subtle `New` (optional calm chip) | Crisp `Refurbished · Grade A` | Crisp `Refurbished · Grade B` |
| **Cosmetics** | Factory-sealed | Minimal/negligible marks; invisible at arm's length | Light visible scuffs or minor nicks; zero structural damage |
| **Display / Glass** | Factory-new | Clean glass; no cracks or bright dead pixels | Fully functional; faint micro-scratches possible under glare |
| **Battery Health** | 100% factory-new | Meets Grade A threshold *(exact % confirmed on WhatsApp)* | Healthy operational threshold *(exact % confirmed on WhatsApp)* |
| **Functional Inspection** | Manufacturer warranty *(verify on enquiry)* | Full independent checklist passed | Same full independent checklist passed |
| **Included Box / Cable** | Original sealed box & inbox cable | Neutral or original box *(confirm on WhatsApp)* | Neutral protective box *(confirm cable/adapter on WhatsApp)* |
| **Warranty** | Brand warranty placeholder | `[Owner-confirmed Grade A warranty terms]` | `[Owner-confirmed Grade B warranty terms]` |
| **Pricing Presentation** | Indicative INR | Indicative INR *(no fabricated strikethrough MRPs)* | Indicative INR *(no fabricated strikethrough MRPs)* |
| **WhatsApp Flow** | Stock, finish, PIN ETA | Requests **actual unit photos, serial check, battery %, box & warranty** | Requests **actual unit photos, cosmetic close-ups, battery %, box & warranty** |

---

## 5. Genuine Apple Accessories & Compatibility Engine

- **Coverage (65 listings):** Studio/external displays, keyboards/mice/trackpads, Apple Pencil (Pro / USB-C), MagSafe chargers & power adapters (20W–140W), braided USB-C & MagSafe 3 cables, protective cases & iPad folios, Apple Watch bands/straps, and AirTag packs.
- **Bidirectional Compatibility (`src/utils/compatibility.ts`):**
  - Every device PDP displays **"Works Seamlessly With"** showing compatible genuine accessories matched by structured `compatibility` tags and/or exact `slugs`.
  - Every accessory PDP displays **"Compatible Devices"** linking directly to matching Mac, iPhone, iPad, Watch, or Vision PDPs.
  - Store supports `compatibleWith=<slug>` URL-synced filtering so shoppers can click *"See all accessories for this device"* from any PDP.
- **Dynamic Price Bounds:** Replace hardcoded `min={20000}` slider in `StorePage` with catalogue-derived bounds (`₹1,000`–catalogue ceiling) so cables, adapters, ear tips, and AirTag are always discoverable.

---

## 6. Authentic Product Imagery Policy & CM-MEDIA01 Precedent

### 6.1 Mandatory Image Governance Rules (Learned from CM-MEDIA01)
1. **Zero AI-generated product renders** for real Apple hardware once genuine hardware details matter (ports, proportions, colors, Apple logo placement).
2. **Zero older-generation mismatches** (e.g., never use M1/M2 Mac mini photos for M4 Mac mini, never use older Lightning AirPods for USB-C models).
3. **Zero unlicensed hotlinking or scraping** from `apple.com` or commercial news sites.
4. **Approved sources only:**
   - Owner-supplied licensed / studio-shot photography (preferred for final commercial storefront)
   - Verified open-license photography (**CC0** or **CC BY 4.0** preferred; **CC BY-SA 4.0** only if ShareAlike terms are accepted for adapted assets) with full author, source URL, license URL, and modification disclosure.
   - Where verified photography is not yet available during phased rollout, display clean, clearly labeled architectural fallback artwork (`mediaStatus: 'awaiting-licensed-photo'`) instead of inaccurate substitutes.
5. **Standardized Pipeline (`MediaFrame` + `src/assets/images/opt/`):**
   - Strip EXIF/GPS metadata on every imported photo.
   - Produce master `1376 × 768` JPEG (or matching intrinsic container ratio).
   - Generate optimized WebP variants at `640px`, `1024px`, and `1376px` (`libwebp` quality 84, method 6).
   - Register every third-party photo in `src/data/mediaAttributions.ts` + `docs/ASSET_ATTRIBUTION.md` + clickable links in `Footer.tsx`.
   - Preserve replaced originals in `src/assets/images/backups/`.

### 6.2 Completed Precedent — `CM-MEDIA01` (Mac mini M4, 2024)
- **Status:** Completed & reconciled (`docs/CM_MEDIA01_AUTHENTIC_MAC_MINI_IMAGE_CORRECTION_REPORT.md`).
- **Source:** `File:Mac mini 2024.jpg` by `Seasider53` via Wikimedia Commons (`CC BY 4.0`).
- **Master + Variants:** `mac_mini_m4_authentic.jpg` (`1376 × 768`) + `640 × 357`, `1024 × 572`, `1376 × 768` WebPs.
- **Backups:** All 4 original `mac_mini_dark_1798705417193*` files verified byte-for-byte in `src/assets/images/backups/`.
- **Remaining Image Priorities for V2.2:** Replace remaining 5 legacy studio renders (`macbook_air`, `macbook_pro`, `imac`, `mac_studio`, `hero_macbook`) AND source authentic photography for Mac Studio's secondary gallery item (`src/data/products.ts:632`), iPhone, iPad, Watch, AirPods, Vision, TV & Home, and Genuine Accessories.

---

## 7. Advanced Marketplace Features (Frontend-Only, Zero Backend)

| Feature | Capability | Storage / Safety |
| :--- | :--- | :--- |
| **Multi-Facet Filter & URL Sync** | Family, Sub-category, Condition (`New`/`Refurbished`), Grade (`A`/`B`), Chip/Series, RAM/Storage, Connectivity, Compatibility, Availability, Dynamic Price Range, Sort | Hash query sync (`#/store?family=iphone&condition=refurbished&grade=grade-a`) through CM01.5 single-decode router |
| **Pagination / Load More** | Render `24` cards per batch across 289 listings for fast mobile scrolling & crisp INP | Client-side slice over memoized filter output |
| **Saved Shortlist / Wishlist** | Heart/bookmark icon on cards & PDPs; dedicated drawer/filter tab + `"Send Shortlist on WhatsApp"` | Canonical validated `localStorage` key (catalogue-backed ID lookup, malformed-JSON recovery) |
| **Recently Viewed Strip** | Horizontal rail of last 8 viewed models on PDP & Store footer | Capped validated `localStorage` slug list |
| **Quick-View Modal** | Lightweight preview of key specs, condition grade, finish swatches, price, `Enquire on WhatsApp`, and `View Full Details` | Focus-trapped modal with `Escape` restore |
| **Family-Scoped 3-Way Compare** | Compare up to 3 models strictly within the same `ProductFamily` using aligned `comparableKey` rows + `Highlight differences only` toggle | Existing mobile swipe hint preserved |
| **Pan-India PIN Code Check** | Validated 6-digit Indian PIN code (`^[1-9]\d{5}$`) producing honest Pan-India enquiry CTA on WhatsApp | Zero fake ETA / courier API promises |
| **Bundle & Accessory Pairings** | `"Complete Your Setup"` strip on PDP (device + compatible genuine accessories) with 1-click add-to-bag | Computed dynamically via `compatibility.ts` |
| **Live Smart Search** | Searches title, family, condition, grade, chip, storage, compatibility labels, and SKUs with keyboard `ArrowUp`/`ArrowDown`/`Enter` | Existing accessible overlay + debounced query |
| **Condition-Aware Bag & Demo Checkout** | Canonical key includes `condition` & `refurbishedGrade`; cap `10` per SKU; `"Send Bag via WhatsApp"` beside `"Place Demo Order"` | Preserves all `CM01.3-A03` integrity & `CM01.5-A01` phone grammar guarantees |

---

## 8. WhatsApp-First Enquiry Architecture

- **Normalized number:** `CERTIFIEDMAC_WHATSAPP_E164 = '918421882741'` (Display: `+91 84218 82741`).
- **Safe click-to-chat:** Standard `<a href="https://wa.me/918421882741?text=..." target="_blank" rel="noopener noreferrer">` (no `window.open` / `alert` popup issues inside iframes), URL length capped safely at `~1,500` chars with a **"Copy Message"** clipboard fallback + toast for desktop users or oversized bags.
- **Templates:** Single Product Enquiry, Refurbished Grade A/B Verification (requests actual unit photos, serial check, battery %, box/accessories, warranty), Multi-Item Shopping Bag Summary, Saved Shortlist Summary, Pan-India PIN Delivery Check, Vision Pro / Mac Pro Advisory Enquiry, and Bulk/Corporate Enquiry.
- **Discreet Entry Points:** PDP primary/secondary CTA pair, CartDrawer, CheckoutPage, Refurbished hub, Contact page, and a calm bottom-right floating WhatsApp trigger that cleanly stacks above the PDP mobile sticky bottom bar so zero overlap occurs.

---

## 9. Premium Cinematic Design System & Motion Continuity

- **Preserved Visual Foundation:** Obsidian (`#070709`), Deep Graphite (`#111114`), Graphite Ink (`#1D1D1F`), Pearl White (`#F5F5F7`), Pure White (`#FFFFFF`), `Plus Jakarta Sans` + `DM Sans` + `IBM Plex Mono` (`tabular-nums`).
- **Luxury Accent Discipline:** Brushed Silver (`#C8CACE`), Champagne Warm Sand (`#B9A996` for subtle editorial Grade/edition dividers), Sapphire (`#0071E3` / `#2997FF`), and Muted Slate Green (`#1F6E52` for calm WhatsApp/verified cues — avoiding garish neon green).
- **Protected Motion Choreography:** All 6 existing Mac cinematic chapters (`CinematicHeroFilm`, `MacBookProFilm` 6-stage synced tabs, `MacBookAirFilm`, `IMacColorFilm`, `MacMiniFilm` now displaying authentic M4 photography, `MacStudioFilm`), `HorizontalLineupGallery`, Lenis smooth scroll, `prefers-reduced-motion`, and adaptive `ChapterProgressNav`.
- **New Reusable Recipes:** `EcosystemHeroParallax` (lightweight non-pinned vertical depth scrub on category hubs) and `RevealStaggerGrid` (`once: true` entrance for large grids).
- **Consolidated 9-Slot Desktop Navbar (safe fit at `1024px`–`1920px`):**
  `Store▾` · `Mac▾` · `iPhone▾` · `iPad▾` · `Watch▾` · `AirPods▾` · `Vision & Home▾` · `Accessories` · `Refurbished`

---

## 10. Compliance, Security & Legal Guardrails

- Maintain independent retail showcase disclaimer (no unverified Apple Authorized Reseller / Apple Certified Refurbished wording).
- Keep Demo Checkout warning prominent (zero card/UPI fields, zero payment gateway, `CM-DEMO-*` receipt ID).
- Never invent business email (`Email: Pending`), GSTIN, customer reviews, fake star ratings, fake countdowns, or fake strikethrough MRPs.
- Preserve `CM01.5-A01` strict phone grammar, `CM01.5-A02` single URL-decoding boundary + prototype-key protection, `CM01.3-A03` cart integrity, `referrerPolicy="no-referrer"`, and zero `dangerouslySetInnerHTML` / `window.open` / `window.alert`.
- Convert `Footer.tsx` CC BY 4.0 credit text to include clickable source & license hyperlinks in CM02.1.

---

**Status:** Read-only V2.2 specification complete. Zero application source files, media, or dependencies modified. Pending external CM01.5/CM-MEDIA01 runtime audit and owner approval before CM02.1 starts.
