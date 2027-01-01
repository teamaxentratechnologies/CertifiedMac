# CERTIFIEDMAC — CM02.1 Architecture Expansion Plan & Development Roadmap

**Brand:** CertifiedMac (`CERTIFIED MAC`)  
**Developer:** Axentra Technologies  
**Baseline Commit (User-Provided):** `5f826ed873f5765a95e1d9dff8df9e858e602242`  
**Companion Specification:** `docs/CM02_1_MASTER_SPECIFICATION_V2_1.md`  
**Status:** Proposed Plan Only — **Do NOT execute until CM01.4 independent closure and explicit owner approval.**  
**Date:** 2027-01-01  

---

## 1. Phase Sequence & Dependency Roadmap

| Phase | Name | Goal | Gate / Dependency | Estimated Scope |
| :--- | :--- | :--- | :--- | :--- |
| **CM01.4** | Final Independent Runtime Closure Audit | External multi-viewport browser QA confirming CM01.3 (`A01`–`A03`) against commit `5f826ed873f5765a95e1d9dff8df9e858e602242` | **Active external gate** *(not started or claimed complete here)* | External QA only |
| **CM02.1** | Core Ecosystem Architecture Expansion | Extend types, modularize `data/catalog/`, add `whatsapp.ts`, `catalog.ts`, `compatibility.ts`, `pincode` validation, expand strict `routes.ts`, update `cart.ts`, update confirmed business info (`Shirdi`, `+91 84218 82741`, `Email: Pending`) — zero visual breakage to existing Mac pages | Requires CM01.4 closure + Owner Approval | Low–Medium (foundational, fully unit-testable) |
| **CM02.2** | Flagship Mobile & Audio Ecosystem (`iPhone`, `iPad`, `Apple Watch`, `AirPods`) | Add data, hub pages, `EcosystemArt` expansions, finish/connectivity/band selectors, family-scoped comparisons, and WhatsApp product enquiries | Depends on CM02.1 | Medium–High |
| **CM02.3** | Spatial, Home & Genuine Accessories (`Vision`, `TV & Home`, `Accessories`) | Add Vision Pro (with Fit/Enquiry-only flag), Apple TV 4K, HomePod/mini, expanded genuine Apple accessories with bidirectional compatibility matrices | Depends on CM02.1 | Medium |
| **CM02.4** | Refurbished Atelier (`Grade A` & `Grade B`) | Add `/refurbished` hub, grading comparison matrix, inspection checklist, Grade A/B SKUs, unit-photo & battery-% WhatsApp verification workflow | Depends on CM02.1 + owner-confirmed warranty/grading wording | Medium |
| **CM02.5** | Unified Ecosystem Discovery & Enquiry UX | Upgrade `HomePage` ecosystem showcase & refurbished band, `StorePage` dynamic filters/price slider/URL query sync, `SearchOverlay` keyboard arrow nav, `ComparePage` family mode, `CartDrawer`/`CheckoutPage` WhatsApp bag summary & Pan-India PIN check, consolidated 9-slot `Navbar` + Footer | Depends on CM02.2–CM02.4 | Medium–High |
| **CM03** | Authorized Media & SEO Upgrade | Integrate authorized photography/WebP pipeline across all new families (replacing SVG/tint placeholders), migrate to History API clean URLs if host supports rewrites, dynamic `<title>`/`<meta>`/`og:image`/`Product` JSON-LD, clean `sitemap.xml` | Depends on owner-supplied licensed media | Medium |
| **CM04** | Luxury Motion Polish, Performance & Live QA | Implement `framer-motion` `LazyMotion`, split large catalogue data chunks if needed, tune mobile/tablet scroll choreography, run full `320px`–`1920px` + keyboard/screen-reader + Lighthouse CWV QA | Depends on CM02.5 / CM03 | Medium |
| **CM05** | Production Launch Readiness *(Optional)* | Connect verified business email, legally reviewed policies, GST/live inventory feed, optional real payment gateway *(only if owner ever leaves Demo Checkout / WhatsApp-enquiry model)* | Owner business decision | Separate scope |

---

## 2. Detailed CM02.1 File-by-File Expansion Plan

*(Exact files to create/modify when CM02.1 is explicitly authorized — **no changes made in this planning turn**.)*

### 2.1 New Modules to Create in CM02.1
| File | Responsibility | Unit Test Target |
| :--- | :--- | :--- |
| `src/utils/whatsapp.ts` | `CERTIFIEDMAC_WHATSAPP_E164`, `buildWhatsAppUrl()`, `buildProductEnquiryMessage()`, `buildRefurbishedEnquiryMessage()`, `buildCartEnquiryMessage()`, `buildDeliveryEnquiryMessage()`, `buildGeneralEnquiryMessage()` | URL encoding, length cap, condition/grade labels, no fake email/URL injection |
| `src/utils/catalog.ts` | `getProductFamily()`, `getProductCondition()`, `getProductGrade()`, `getProductSpecGroups()`, `getPriceBoundsINR()`, `filterProducts()`, `sortProducts()` | Legacy Mac defaults, accessory `< ₹20,000` bounds, family/condition/grade filtering |
| `src/utils/compatibility.ts` | `getCompatibleAccessories(product)`, `getCompatibleDevices(accessory)` | Bidirectional tag & slug matching with deduplication |
| `src/data/catalog/mac.ts` | Relocated copy of existing 8 Mac products *(byte-equivalent IDs, slugs, configs, prices, specs)* | Snapshot parity test against baseline `PRODUCTS` |
| `src/data/catalog/accessories.ts` | Existing 2 accessories preserved + clean extension point for genuine Apple accessories | Parity test for `studio-display-27` & `magic-keyboard-trackpad-kit` |
| `src/data/catalog/index.ts` | Clean barrel aggregating domain arrays (Mac, accessories, plus empty/typed placeholders ready for CM02.2–CM02.4) | Unique `id` and `slug` invariant test |
| `src/components/ui/WhatsAppEnquiryButton.tsx` | Accessible `<a href={waUrl} target="_blank" rel="noopener noreferrer">` + subtle copy-message fallback; luxury obsidian/muted-slate styling | Static link safety (`noopener noreferrer`), zero `window.open` |
| `src/components/ui/PanIndiaPinCheck.tsx` | Reusable 6-digit Indian PIN code validator + WhatsApp ETA enquiry CTA | Valid/invalid PIN edge cases (`0xxxxx`, 5 digits, letters) |
| `src/components/ui/ConditionBadge.tsx` | Subtle editorial `Refurbished · Grade A` / `Grade B` / `Genuine Accessory` badge | Consistent contrast on light & dark surfaces |

### 2.2 Existing Files to Extend Carefully in CM02.1
| File | Planned Minimal Change | Protected Behavior |
| :--- | :--- | :--- |
| `src/types/index.ts` | Add `ProductFamily`, `ProductCondition`, `RefurbishedGrade`, `AccessorySubType`, `RefurbishedDetails`, `CompatibilityTag`, `SpecGroup`, `SpecRow`, optional fields on `Product`, `ConfigurationOption`, `CartItem` | All existing fields stay identical and compatible |
| `src/utils/validation.ts` | Add `isValidIndianPincode(raw: string): boolean` (`^[1-9]\d{5}$`) | Leave `isValidIndianMobile` & `normalizeIndianMobile` untouched (`CM01.3-A01`) |
| `src/data/products.ts` | Re-export barrel from `src/data/catalog/index.ts` so all existing imports keep working unchanged | Same `PRODUCTS`, `getProductBySlug`, `getProductsByCategory` signatures |
| `src/data/content.ts` | Update business identity constants: Location `Shirdi, Maharashtra – 423109, India`, WhatsApp `+91 84218 82741`, Email `Pending`, Pan-India delivery disclaimer; add `REFURBISHED_GRADING_INFO` structure & policy slots | Keep existing `NAV_ITEMS`, `WHY_CERTIFIED_MAC`, `SUPPORT_FAQS`, `POLICY_CONTENT` valid (expand in CM02.2–CM02.5) |
| `src/utils/routes.ts` | Prepare strict route entries for new ecosystem hubs (`/iphone`, `/ipad`, `/watch`, `/airpods`, `/vision`, `/tv-home`, `/refurbished`, `/refurbished/grade-a`, `/refurbished/grade-b`) *only as pages are added*, maintaining exact segment & prototype-key rules | All 30 existing routes remain 100% valid (`CM01.3-A02`) |
| `src/utils/cart.ts` | Include canonical `family`, `condition`, `refurbishedGrade` in `resolveCanonicalCartItem` and composite key helper (preserving legacy key when `condition === 'new'`) | All `CM01.3-A03` invariants & `MAX_ITEM_QUANTITY = 10` preserved |
| `src/components/footer/Footer.tsx` | Display confirmed Shirdi location, clickable WhatsApp `+91 84218 82741`, and honest `Email: Pending` | Preserve existing legal disclaimers & layout |
| `src/pages/EditorialPages.tsx` | Update Contact page with Shirdi location, WhatsApp button, `Email: Pending`, and Pan-India PIN helper | Preserve existing inquiry preview form |
| `public/assets/README.md` | Expand drop-in manifest table with slots for `iPhone`, `iPad`, `Apple Watch`, `AirPods`, `Vision`, `TV & Home`, `Genuine Accessories`, and `Refurbished` unit photo guidelines | Preserve all 22 existing Mac slots |

### 2.3 Navigation Blueprint (Consolidated 9-Slot Header for `1024px`–`1920px`)
```text
[BrandMark]  Store▾  Mac▾  iPhone▾  iPad▾  Watch▾  AirPods▾  Vision & Home▾  Accessories  Refurbished   [Search] [Bag] [Menu]
```
- **Store▾:** All Products, New Arrivals, Selected Offers, Compare Models, Pan-India Enquiry, Support & FAQ, About, Contact.
- **Mac▾:** MacBook Air, MacBook Pro, iMac, Mac mini, Mac Studio, Mac Pro, Compare Mac.
- **iPhone▾:** Explore iPhone, iPhone Pro, Standard iPhone, Refurbished iPhones, Cases & MagSafe.
- **iPad▾:** Explore iPad, iPad Pro, iPad Air, iPad, iPad mini, Apple Pencil & Keyboards.
- **Watch▾:** Explore Watch, Watch Ultra, Watch Series, Watch SE, Bands & Chargers.
- **AirPods▾:** Explore AirPods, AirPods Pro, AirPods, AirPods Max.
- **Vision & Home▾:** Apple Vision, Apple TV 4K, HomePod, HomePod mini.
- **Accessories:** Direct link to `/accessories` (sub-filtered by device compatibility & type).
- **Refurbished:** Direct link to `/refurbished` (Grade A & Grade B transparent hub).

---

## 3. Verification & Automated Invariant Plan (For Future CM02.1 Execution)

When CM02.1 begins, execute and pass all checks before moving to CM02.2:
1. **Backwards-compatibility snapshot:** Confirm all `30` baseline routes resolve identically and all `10` baseline products preserve exact `id`, `slug`, `basePriceINR`, configurations, and finishes.
2. **CM01.3 regression re-run:** Re-execute all `A01` phone, `A02` route, and `A03` cart integrity assertions + new `isValidIndianPincode` assertions.
3. **New utility tests:** `whatsapp.ts` message encoding/truncation/no-injection, `catalog.ts` family/condition/grade filtering & price bounds (`< ₹20,000` accessories included), `compatibility.ts` bidirectional lookups, `cart.ts` New vs Refurbished Grade A vs Grade B isolation.
4. **Build & bundle budget:** `tsc --noEmit` + `vite build` zero warnings, every chunk `< 500 kB`, `bun audit` clean, original `6` JPEGs and `18` WebPs preserved.

---

## 4. Risk Register & Mitigations

| Risk | Severity | Mitigation |
| :--- | :---: | :--- |
| **Bundle growth from large multi-family catalogue** | Medium | Split data into domain modules (`src/data/catalog/*.ts`), keep secondary pages lazy via `React.lazy`, evaluate `framer-motion` `LazyMotion` and optional dynamic catalogue loading in CM04 |
| **Header crowding at `1024px` exact width** | High | Cap top nav strictly at `9` slots with concise labels (`Vision & Home`), test live at `1024×768` and `1280×720` in CM02.5 |
| **Refurbished misrepresentation / legal risk** | High | Never use `"Apple Certified Refurbished"` or fake MRPs/warranties; require explicit unit-verification note & owner-approved warranty text before publishing live refurbished stock |
| **Missing authentic photography for new families** | High | Keep clean architectural `EcosystemArt` vector fallbacks + honest manifest entries in `public/assets/README.md`; zero hotlinking/scraping from `apple.com` |
| **Popup blocker breaking WhatsApp click-to-chat** | Low | Use standard `<a href="https://wa.me/..." target="_blank" rel="noopener noreferrer">` instead of `window.open()` + include copy-message clipboard fallback |
| **Unverified email placeholder confusion** | Low | Render `"Email: Pending"` plainly; do not create a dead `mailto:` link until owner supplies the verified address |
| **Comparing incompatible product categories** | Medium | Scope `ComparePage` slots strictly by selected `ProductFamily` using aligned `comparableKey` rows |
| **WhatsApp URL length truncation on large bags** | Low | Format concise multi-item summary + cap URL payload safely, prompting clipboard copy if a large bag exceeds threshold |

---

## 5. Pre-Implementation Owner Approval Checklist

Before authorizing **CM02.1** implementation, please confirm:

1. **CM01.4 Closure:** Confirm when the external CM01.4 Final Independent Runtime Closure Audit passes against commit `5f826ed873f5765a95e1d9dff8df9e858e602242`.
2. **Verified Business Email:** Supply official email address when ready (or confirm keeping `"Email: Pending"` for CM02.1).
3. **Refurbished Grading & Warranty Terms:** Confirm exact battery-health threshold % (e.g., Grade A vs Grade B), store warranty period, and return/replacement window wording to replace placeholders.
4. **Catalogue Scope Confirmation:** Confirm initial model list per family (e.g., current-gen vs previous-gen iPhone/iPad/Watch/AirPods/Vision/TV & Home + which genuine accessory SKUs and Grade A/B refurbished SKUs to seed with indicative INR prices).
5. **WhatsApp Placement Preference:** Confirm subtle floating WhatsApp button + PDP/Cart/Checkout/Contact CTAs (luxury obsidian/slate styling vs muted emerald).
6. **Unused Template Dependencies Decision:** Confirm whether starter packages (`@google/genai`, `express`, `dotenv`, `@types/express`, `tsx`, `esbuild`, `autoprefixer`) and `metadata.json`'s `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` should remain preserved or be removed in CM02.1.
7. **Licensed Media Timeline:** Confirm whether CM02.2–CM02.4 should use architectural vector/studio fallbacks until authorized photography is placed in `public/assets/`.

---

## 6. Explicit Non-Goals (Out of Scope for CM02.1 Planning)
- Zero application source code edits.
- Zero new product pages or catalogue items created yet.
- Zero CM02.2–CM05 execution.
- Zero backend, database, real payment gateway, or live courier API integration.
- Zero modification to historical audit reports (`CM01`, `CM01.1`, `CM01.3`).
- Zero commits, pushes, or deployments.

---

**CERTIFIEDMAC V2.1 — MASTER UPGRADE PLANNING COMPLETE, PENDING CM01.4 INDEPENDENT CLOSURE AND OWNER APPROVAL.**
