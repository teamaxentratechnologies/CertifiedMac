# CertifiedMac — V2.2 Catalogue Blueprint (285+ Listings) & Development Roadmap

- **Project:** CertifiedMac (`CERTIFIED MAC`) · Axentra Technologies
- **Companion Specification:** `docs/CM02_2_MASTER_SPECIFICATION_V2_2.md`
- **Media Reconciliation Reference:** `docs/CM_MEDIA01_AUTHENTIC_MAC_MINI_IMAGE_CORRECTION_REPORT.md`
- **Stabilization Reference:** `docs/CM01_5_TARGETED_RESIDUAL_CORRECTIVE_IMPLEMENTATION_REPORT.md`
- **Status:** Read-only planning artifact — **Do NOT execute until external QA closure and explicit owner approval.**

---

## 1. Proposed 289-Listing Allocation Matrix (Target: 285+)

Every listing carries a unique `id` and `slug`, canonical indicative INR pricing, strict `condition` (`new` | `refurbished`), optional `refurbishedGrade` (`grade-a` | `grade-b`), and explicit `mediaStatus` flag.

| # | Shopping Category | Sub-Line Breakdown | New SKUs | Refurb. Grade A | Refurb. Grade B | Total |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| 1 | **Mac** | MacBook Air 13"/15" (M3/M4, 8 configs), MacBook Pro 14"/16" (M4/M4 Pro/M4 Max, 10 configs), iMac 24" (M4, 4 configs), Mac mini (M4/M4 Pro, 6 configs — *authentic M4 photo ready via CM-MEDIA01*), Mac Studio (M2/M4 Max/Ultra, 6 configs), Mac Pro (4 configs) | 38 *(8 existing preserved)* | *(counted in #9)* | *(counted in #9)* | **38** |
| 2 | **iPhone** | Flagship Pro & Pro Max (4 storage × 4 finishes = 16), Standard & Plus (3 storage × 4 = 12), Value/Compact e-series (3 storage × 2 = 6), Prior-gen flagship value line (8) | 42 | *(counted in #9)* | *(counted in #9)* | **42** |
| 3 | **iPad** | iPad Pro 11"/13" (Wi-Fi & Cellular, 10), iPad Air 11"/13" (8), iPad 10th/11th gen (6), iPad mini (6) | 30 | *(counted in #9)* | *(counted in #9)* | **30** |
| 4 | **Apple Watch** | Watch Ultra 2 (4 bands/finishes), Watch Series 10 (42/46mm, Alu/Titanium, GPS/Cell, 16), Watch SE (40/44mm, GPS/Cell, 8) | 28 | *(counted in #9)* | *(counted in #9)* | **28** |
| 5 | **AirPods** | AirPods Pro 2 USB-C (2), AirPods 4 / ANC (4), AirPods Max USB-C (6 finishes) | 12 | *(counted in #9)* | *(counted in #9)* | **12** |
| 6 | **Vision** | Vision Pro (256GB / 512GB / 1TB, Dual/Solo Knit options, `enquiryOnly: true`) | 6 | — | — | **6** |
| 7 | **TV & Home** | Apple TV 4K (64GB Wi-Fi, 128GB Wi-Fi + Ethernet = 2), HomePod 2nd gen (2 finishes), HomePod mini (5 finishes), multi-room packs (3) | 12 | *(counted in #9)* | *(counted in #9)* | **12** |
| 8 | **Genuine Accessories** | Studio Displays & stands (4), Magic Keyboard/Mouse/Trackpad (8, *incl. 2 existing*), Apple Pencil Pro/USB-C & tips (4), Power Adapters 20W–140W & MagSafe (12), Braided USB-C / Thunderbolt / MagSafe 3 cables & dongles (10), iPhone MagSafe cases (10), iPad Smart Folios & Magic Keyboards (7), Watch bands/loops (6), AirTag 1-pack/4-pack & Vision travel case (4) | 65 *(2 existing preserved)* | — | — | **65** |
| 9 | **Refurbished Store** | Grade A & Grade B pairs across: MacBook Air M1/M2/M3 (6×2), MacBook Pro 14"/16" M1/M2/M3 (4×2), iMac / Mac mini M1/M2 (3×2), iPhone 13/14/15/15 Pro/15 Pro Max (7×2), iPad Pro/Air/mini (4×2), Watch Series 8/9/Ultra (2×2), AirPods / Apple TV 4K (2×2) | — | **28** | **28** | **56** |
| **Total** | **9 Shopping Categories** | **10 existing baseline listings preserved verbatim** | **233** | **28** | **28** | **289** |

> *Note:* Indicative INR prices must remain clearly labeled as placeholders until owner supplies live pricing sheet. No fabricated strikethrough MRPs, stock counts, or guaranteed discounts.

---

## 2. Authentic Imagery & Attribution Plan Across 9 Categories

| Category | Current Status | Target Source Requirement | Optimization Spec |
| :--- | :--- | :--- | :--- |
| **Mac — Mac mini M4** | **Complete (`CM-MEDIA01`)** — `File:Mac mini 2024.jpg` (CC BY 4.0, Seasider53) | Maintain attribution; upgrade `Footer.tsx` credit to clickable URIs in CM02.1 | `1376×768` JPG + `640/1024/1376` WebP *(already done)* |
| **Mac — Mac Studio gallery #2** | Legacy `macMiniDark` reference (`products.ts:632`) | Owner-supplied or verified CC BY 4.0 / CC0 Mac Studio detail photo | Same pipeline; do not delete backups |
| **Mac — Air / Pro / iMac / Pro tower** | Existing 5 legacy studio renders (`SHA-256` intact) | Replace incrementally as authentic authorized/CC photos are approved | `1376×768` + 3 WebPs each |
| **iPhone / iPad / Watch / AirPods / Vision / TV & Home / Accessories** | Not yet populated | Owner-supplied authorized product photography OR verified CC0 / CC BY 4.0 photography; architectural SVG fallback labeled clearly while awaiting media | `src/assets/images/opt/<slug>-{640,1024,1376}.webp` + EXIF stripped + `mediaAttributions.ts` entry |
| **Refurbished Grade A / B** | Not yet populated | Generic model photo clearly labeled *"Representative model image — request actual unit photos on WhatsApp before dispatch"* | Same pipeline + mandatory unit-photo disclaimer |

---

## 3. Advanced Marketplace Features & UX Spec

1. **Dynamic Faceted Store (`/store`):** Context-aware filters per category, condition (`All`/`New`/`Refurbished`), grade (`A`/`B`), chip/series, RAM/storage, connectivity, `compatibleWith` device slug, availability, dynamic INR range slider (from `₹1,000` ceiling), sort, `24`-per-page pagination, and URL hash query sync (strictly routed through CM01.5 single-decode parser).
2. **Saved Shortlist / Wishlist:** Canonical `localStorage`-persisted bookmarking across cards & PDPs, slide-out Shortlist drawer, and `"Send Shortlist on WhatsApp"` button.
3. **Recently Viewed:** Capped 8-item validated history rail on PDP and Store.
4. **Quick-View Modal:** Fast preview sheet with finish swatch switching, indicative INR price, key specs, condition grade, `Enquire on WhatsApp`, and `View Full Details`.
5. **Family-Scoped 3-Way Compare (`/compare`):** Compare up to 3 models strictly within the same `ProductFamily` using aligned `comparableKey` rows and `Highlight differences only`.
6. **Bidirectional Accessory Compatibility:** `"Works Seamlessly With"` on device PDPs and `"Compatible Devices"` on accessory PDPs.
7. **Pan-India PIN Code Estimator:** Validated 6-digit Indian PIN input (`^[1-9]\d{5}$`) generating a pre-filled WhatsApp ETA & insured shipping enquiry (origin: Shirdi, Maharashtra – 423109).
8. **WhatsApp-First Enquiry Flows:** Product, Refurbished Grade A/B unit-photo verification, Shopping Bag, Saved Shortlist, Vision/Mac Pro advisory, and General/Bulk enquiries — safe `<a href="https://wa.me/918421882741?text=...">` with `Copy Message` fallback.
9. **Condition-Aware Shopping Bag & Demo Checkout:** Distinct keys for `new` vs `grade-a` vs `grade-b`, cap `10` per SKU, canonical catalogue re-pricing, `localStorage` corruption recovery, `CM01.5-A01` strict phone validation, and `"Send Bag via WhatsApp"` beside `"Place Demo Order"`.

---

## 4. Phase-by-Phase Development Roadmap & Gates

| Phase | Milestone | Scope Summary | Entry Gate | Exit Criteria |
| :--- | :--- | :--- | :--- | :--- |
| **Gate 0** *(Current)* | CM01.5 & CM-MEDIA01 External Closure | External Chromium/Playwright 270-test matrix verifying `CM01.5-A01`, `CM01.5-A02`, `CM01.3-A03`, and rendered `CM-MEDIA01` Mac mini M4 imagery + GitHub sync | Reports completed (`CM01_5`, `CM_MEDIA01`) | External QA pass + owner sign-off |
| **CM02.1** | Foundation & Modular Catalogue | Extend `types`, add `data/catalog/` split + O(1) indexes, `whatsapp.ts`, `catalog.ts`, `compatibility.ts`, `pincode` helper, `mediaAttributions.ts`, clickable CC BY 4.0 URIs in `Footer.tsx`, confirmed Shirdi/`+91 84218 82741`/`Email: Pending` identity, condition-aware `cart.ts`, shortlist & recently-viewed hooks | Gate 0 + Owner Approval | Zero regression on 30 routes, 10 baseline SKUs, CM01.5/A03 suites, `tsc` + `vite build` clean |
| **CM02.2** | Core Mobile & Audio (`iPhone`, `iPad`, `Watch`, `AirPods`) | Seed catalogue modules (`112` listings), build family hubs + finish/size/connectivity selectors + family-scoped compare rows + WhatsApp enquiry CTAs | CM02.1 complete | All 4 hubs navigable, filterable, comparable, and testable |
| **CM02.3** | Spatial, Home, Mac Expansion & Accessories | Expand `Mac` (`+30` SKUs), add `Vision` (`6`, enquiry-only fit flow), `TV & Home` (`12`), and `Genuine Accessories` (`+63` SKUs) with bidirectional compatibility | CM02.1 complete | Compatibility links valid bidirectionally; accessories `< ₹20k` filterable |
| **CM02.4** | Refurbished Atelier (`Grade A` & `Grade B`) | Build `/refurbished` hub, grading matrix, independent inspection checklist, `56` Grade A/B SKUs (`28` + `28`), and unit-photo/battery-% WhatsApp verification workflow | CM02.1 + owner-confirmed warranty/grading wording | Zero unauthorized Apple-certified claims; distinct New/Grade A/Grade B bag keys verified |
| **CM02.5** | Marketplace UX, Navigation & Homepage Upgrade | Consolidate 9-slot `Navbar` (`1024px`–`1920px`), upgrade `HomePage` ecosystem showcase + refurbished band, paginated `StorePage` with URL-synced facets, quick-view modal, keyboard-nav `SearchOverlay`, `CartDrawer`/`CheckoutPage` WhatsApp bag summary | CM02.2–CM02.4 complete | Full responsive layout & keyboard QA pass across 9 viewports |
| **CM03** | Authentic Media Rollout & SEO | Replace legacy renders & Mac Studio gallery #2 with authorized/CC photography (`640/1024/1376` WebPs + attribution), dynamic `<title>`/`<meta>`/JSON-LD, clean `sitemap.xml` *(optional History API only if host supports rewrites)* | Owner-supplied / verified licensed photos | Zero broken images, verified license per photo, backups preserved |
| **CM04** | Motion Polish, Performance & Final QA | `framer-motion` `LazyMotion`, dynamic lazy catalogue chunks if needed, mobile ScrollTrigger tuning, Lighthouse CWV & full accessibility audit | CM02.5 / CM03 complete | All chunks `< 500 kB`, zero console/layout errors, `prefers-reduced-motion` verified |
| **CM05** *(Optional)* | Production Launch Readiness | Verified business email, legal policy review, GST/live inventory feed, optional real payment gateway | Separate owner decision | Production go-live checklist signed off |

---

## 5. Remaining Blockers & Owner Decisions Required

1. **External Browser QA (`Gate 0`):** Live Playwright/Chromium verification for `CM01.5-A01`, `CM01.5-A02`, `CM01.3-A03`, and rendered `CM-MEDIA01` imagery across viewports.
2. **GitHub Synchronization:** Push workspace state externally (`.git` absent in this container).
3. **Business Email:** Provide verified email or approve retaining `Email: Pending`.
4. **Refurbished Policy Details:** Exact battery-health % thresholds, warranty period, and return/replacement terms for Grade A & Grade B.
5. **Authentic Photography Sourcing:** Confirm timeline/assets for Mac Studio gallery #2, other Mac models, and new ecosystem categories (authorized photography vs. temporary clearly labeled architectural fallbacks).
6. **Footer Attribution Links & Unused Dependencies:** Approve adding clickable CC BY 4.0 URIs in `Footer.tsx` and confirm keep/remove disposition for unused starter packages (`@google/genai`, `express`, `dotenv`, `tsx`, etc.).
7. **Indicative INR Pricing Sheet:** Approve placeholder indicative prices for initial 289-listing seed or supply owner pricing table.
