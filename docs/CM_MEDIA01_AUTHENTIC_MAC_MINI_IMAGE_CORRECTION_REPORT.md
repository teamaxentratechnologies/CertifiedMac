# CertifiedMac — CM-MEDIA01 Authentic Mac mini M4 Image Correction & Reconciliation Report

- **Project:** CertifiedMac (`CERTIFIED MAC`)
- **Organization:** Axentra Technologies
- **Repository:** `https://github.com/teamaxentratechnologies/CertifiedMac`
- **Phase:** `CM-MEDIA01` Reconciliation (read-only inspection & documentation)
- **Status:** Media replacement implemented and verified locally at asset/build/type-check level; **external browser QA and independent closure remain pending.**
- **Reconciliation Mode:** Read-only — zero application source files, media files, or dependencies modified during this reconciliation.

---

## 1. Executive Summary

This report formally verifies, documents, and reconciles the completed **Mac mini (M4, 2024)** product image correction (`CM-MEDIA01`), registers the replacement as an **explicitly authorized exception** to the original CM01 protected-media baseline, verifies the current implementation status of **CM01.5-A01** and **CM01.5-A02**, and establishes the baseline for **CertifiedMac V2.2** planning.

- **Local Git repository:** Absent (`.git` not present in this container). No commit SHA, `git diff`, commit, or push was performed or fabricated.
- **Browser / Playwright runtime:** Unavailable in this container; live multi-viewport DOM/image-load testing could **not** be executed locally.

---

## 2. Source Photograph & CC BY 4.0 Licensing Evidence

Queried live from the Wikimedia Commons MediaWiki API (`commons.wikimedia.org/w/api.php`) during this reconciliation:

| Field | Verified Value |
| :--- | :--- |
| **Commons File Title** | `File:Mac mini 2024.jpg` |
| **Original Dimensions** | `2843 × 2924` px (8-bit sRGB JPEG) |
| **EXIF Capture Metadata** | Apple iPhone 15 Pro, `2024-11-09 09:37:46` *(stripped in production copy)* |
| **Photographer / Author** | `Seasider53` (`Own work`) |
| **Source URL** | `https://commons.wikimedia.org/wiki/File:Mac_mini_2024.jpg` |
| **License** | Creative Commons Attribution 4.0 International (**CC BY 4.0**) |
| **License URL** | `https://creativecommons.org/licenses/by/4.0/` |
| **Commercial Use & Adaptation** | Permitted under CC BY 4.0 with attribution and disclosure of modifications (no ShareAlike requirement) |

### Required Attribution & Disclosure of Modifications
1. **`docs/ASSET_ATTRIBUTION.md`** (verified present, 16 lines / 1,319 bytes): Contains **all** required CC BY 4.0 elements — subject, original file name, author (`Seasider53`), source URL, license name and URL (`https://creativecommons.org/licenses/by/4.0/`), explicit modification disclosure (EXIF/GPS stripped, cropped `2843×1587` `+0+640`, Lanczos resized to `1376×768`, converted to WebP quality 84 method 6 at `640×357`, `1024×572`, `1376×768`, and subtle CSS color grading `saturate(0.68) contrast(1.06)` inside `MacFamilyFilms.tsx`), and backup location.
2. **`src/components/footer/Footer.tsx:67–69`**: Displays visible on-page attribution:
   > `Mac mini (M4, 2024) photo by Seasider53 via Wikimedia Commons (CC BY 4.0), cropped, resized, and converted to WebP.`
   - **Minor follow-up recommendation (non-blocking, deferred to preserve zero source edits in this phase):** Convert the author/source and `CC BY 4.0` text in `Footer.tsx` into clickable hyperlinks (`https://commons.wikimedia.org/wiki/File:Mac_mini_2024.jpg` and `https://creativecommons.org/licenses/by/4.0/`) during the next authorized code phase so on-page attribution satisfies CC BY 4.0 Section 3(a)(1) URI best practice.

---

## 3. Asset Inventory, Dimensions, Backups & SHA-256 Hashes

### 3.1 New Authentic Mac mini M4 Assets (Authorized CM-MEDIA01 Addition)

| Path | Dimensions | Size (Bytes) | SHA-256 |
| :--- | :---: | :---: | :--- |
| `src/assets/images/mac_mini_m4_authentic.jpg` | `1376 × 768` | `206,320` | `88fe7ebd2f3996a88e8b67744a250e46cd6806bde621606923ab0a6adc0feabc` |
| `src/assets/images/opt/mac_mini_m4_authentic-640.webp` | `640 × 357` | `23,776` | `e7d9b097602563cc03160f47cef71bc40cbff29ecc515ffb3224c3344d44a191` |
| `src/assets/images/opt/mac_mini_m4_authentic-1024.webp` | `1024 × 572` | `56,356` | `ed70d79e0ad203fae6d4255e5ba9cff102229dcd2f88c813448e4558d55f82ec` |
| `src/assets/images/opt/mac_mini_m4_authentic-1376.webp` | `1376 × 768` | `97,778` | `fc5cd45d704a45f7515239769a30f8190a3d798b8af42fb1c13120b75371fe07` |

### 3.2 Preserved Original Mac mini Assets & Backups (Byte-for-Byte Verified via `cmp -s`)

All 4 original Mac mini assets remain preserved intact both at their original paths and inside `src/assets/images/backups/` (`4/4` `cmp -s` matches confirmed):

| Original Path / Backup Path | Dimensions | Size (Bytes) | SHA-256 | Backup Match |
| :--- | :---: | :---: | :--- | :---: |
| `mac_mini_dark_1798705417193.jpg` | `1376 × 768` | `551,854` | `522616fed4c52e1564bd5de2236ebd9786646e33db128567fe431a019152871b` | `OK` |
| `mac_mini_dark_1798705417193-640.webp` | `640 × 357` | `16,046` | `906931b208306dfdce5ed0bc7805653faad59a7b4ca59b7f485d907e970bd67b` | `OK` |
| `mac_mini_dark_1798705417193-1024.webp` | `1024 × 572` | `35,622` | `1d277eb0c39535cd50b6e34b8b54b772e18b1429e35fbafca674e986aac8967b` | `OK` |
| `mac_mini_dark_1798705417193-1376.webp` | `1376 × 768` | `54,422` | `610ece35b7fb981e7aec9528e4e1c16087e85c9141c84e70290c3e55f68149c4` | `OK` |

### 3.3 Unchanged Protected Product Media Baseline (5 Other JPEGs + 15 Other WebPs = 20 Files)

All non–Mac mini assets remain **100% unchanged byte-for-byte** against the CM01 baseline:

| Path | Dimensions | Size (Bytes) | SHA-256 |
| :--- | :---: | :---: | :--- |
| `src/assets/images/hero_macbook_dark_1798705415047.jpg` | `1376 × 768` | `423,766` | `b9bbc5150a57a47abd30586eec66e27ff7098ac44ecc9ff361e98e0749c3ce89` |
| `src/assets/images/imac_studio_display_1798705417115.jpg` | `1376 × 768` | `626,414` | `ce30a7cfc08b47b841277b44758f08195b59622b5223a00d1785ee022d40e8c5` |
| `src/assets/images/macbook_air_light_1798705414740.jpg` | `1376 × 768` | `494,474` | `ed7e2d1be4a54e41989feb3d78043f3b5c2029bb39b8c1cd34ee12bd9308192b` |
| `src/assets/images/macbook_pro_showcase_1798705414804.jpg` | `1376 × 768` | `622,078` | `ec615300e10dcb815e373f035057f6b5ea32b73f6f3cd697bf8ae10f80d10fdc` |
| `src/assets/images/mac_studio_pro_1798705418072.jpg` | `1376 × 768` | `541,826` | `eaba82de71c188e4f8c50f79a37e638a0bd1cffa93bbcf26dd78e62002edc4d0` |
| `src/assets/images/opt/hero_macbook_dark_1798705415047-640.webp` | `640 × 357` | `4,932` | `01b35550f66934f8091ed1d058e8a1e9d9750d6d50e4f2c61ac43cb340c4aee8` |
| `src/assets/images/opt/hero_macbook_dark_1798705415047-1024.webp` | `1024 × 572` | `10,128` | `3df6cc85b65a64fe54675cf5c9da91a19a8da38b94b49b51cad39b325aa69252` |
| `src/assets/images/opt/hero_macbook_dark_1798705415047-1376.webp` | `1376 × 768` | `15,848` | `0259d12ae45e1035ae625bbb17235b2b45fc1f9f2cd4eed48f5f877514b67338` |
| `src/assets/images/opt/imac_studio_display_1798705417115-640.webp` | `640 × 357` | `16,160` | `39b08e5b1794cc39040f84b5eb57c78e37be8c780dec66163b6e4bd9b8fe82bc` |
| `src/assets/images/opt/imac_studio_display_1798705417115-1024.webp` | `1024 × 572` | `32,756` | `d2d15d17b3f512d082c30cf4151fd16b827a4ad342a8e82c42d4edb1f1a48299` |
| `src/assets/images/opt/imac_studio_display_1798705417115-1376.webp` | `1376 × 768` | `47,880` | `11f1f7580cf3a13bc6ecf7583c536238b34c41dc8347120ced4c619d43d4ea06` |
| `src/assets/images/opt/macbook_air_light_1798705414740-640.webp` | `640 × 357` | `2,796` | `14f0d096a7c0aa3948c4d22980f09c09a93719db50aa8c960860ee55725e4d55` |
| `src/assets/images/opt/macbook_air_light_1798705414740-1024.webp` | `1024 × 572` | `6,140` | `e1ad596319ef3f30690c3dfc93e812bae66dc7ead785ff6fc6ef169a76675d18` |
| `src/assets/images/opt/macbook_air_light_1798705414740-1376.webp` | `1376 × 768` | `9,532` | `b89f54f985b9cda4ad1fdf3260def51fbbbb63558ebdb8add310c5410b0bbd0c` |
| `src/assets/images/opt/macbook_pro_showcase_1798705414804-640.webp` | `640 × 357` | `13,612` | `a43c3dcc4de69938d5606d9314a0babbad2bee104ee2bd9f2f66ca0041d719cc` |
| `src/assets/images/opt/macbook_pro_showcase_1798705414804-1024.webp` | `1024 × 572` | `29,060` | `3fd4cb042de0596a8ea8d4590fe342420f9c77483b46323159514e662d1098f2` |
| `src/assets/images/opt/macbook_pro_showcase_1798705414804-1376.webp` | `1376 × 768` | `45,048` | `ffa43c67dfd9d9ced714ab370242922ba59e34c81c1dbb187cda8da2fad64763` |
| `src/assets/images/opt/mac_studio_pro_1798705418072-640.webp` | `640 × 357` | `10,060` | `9b7dbb88b6b8d32b0506d191276887ceffb205acf4bfb3c80d5765e3129152d3` |
| `src/assets/images/opt/mac_studio_pro_1798705418072-1024.webp` | `1024 × 572` | `26,028` | `25cc232fb6381fda70b671230944693219e37c1090ddad18a3166518f53c9b78` |
| `src/assets/images/opt/mac_studio_pro_1798705418072-1376.webp` | `1376 × 768` | `42,188` | `c6297a85043398d44843609b491b4e0879bfda5a41f764b64ab4eef5500cdc3a` |

---

## 4. Protected-Media Baseline Exception Register (`CM-MEDIA01`)

| Exception ID | Authorized Scope | Baseline Files | Disposition |
| :--- | :--- | :--- | :--- |
| **CM-MEDIA01-EX01** | Replace inaccurate Mac mini imagery across Mac mini placements only | `mac_mini_dark_1798705417193.jpg` + 3 WebP variants | **Approved exception.** Originals retained unchanged at original paths AND duplicated in `src/assets/images/backups/`. New `mac_mini_m4_authentic.jpg` + 3 WebPs added separately. |
| **Deferred Follow-Up** | Secondary gallery item #2 on **Mac Studio** (`src/data/products.ts:632`) | Still references `MEDIA_ASSETS.macMiniDark` | **Intentionally untouched** in `CM-MEDIA01` per restriction *"Do not modify other product images."* Recommended for owner decision in CM02/CM03 (replace with Mac Studio–specific detail photography). |

---

## 5. Complete Changed-File Register (`CM-MEDIA01`)

| File | Change Summary |
| :--- | :--- |
| `src/assets/images/mac_mini_m4_authentic.jpg` | Added EXIF-stripped `1376 × 768` authentic Mac mini M4 photograph |
| `src/assets/images/opt/mac_mini_m4_authentic-640.webp` | Added `640 × 357` optimized WebP variant |
| `src/assets/images/opt/mac_mini_m4_authentic-1024.webp` | Added `1024 × 572` optimized WebP variant |
| `src/assets/images/opt/mac_mini_m4_authentic-1376.webp` | Added `1376 × 768` optimized WebP variant |
| `src/assets/images/backups/mac_mini_dark_1798705417193.jpg` | Backup copy of replaced original JPEG |
| `src/assets/images/backups/mac_mini_dark_1798705417193-{640,1024,1376}.webp` | Backup copies of replaced original WebP variants |
| `src/data/assets.ts:13` | Added `macMiniM4` entry while preserving `macMiniDark` |
| `src/components/animations/MacFamilyFilms.tsx:400` | Switched `MacMiniFilm` to `MEDIA_ASSETS.macMiniM4` with accurate alt text and `saturate(0.68) contrast(1.06)` |
| `src/pages/CategoryPage.tsx:77` | Switched `'mac-mini'` hero image to `MEDIA_ASSETS.macMiniM4` |
| `src/data/products.ts:531,532,535` | Switched `mac-mini-m4` `heroImage`, `cardImage`, and `gallery[0].src` to `MEDIA_ASSETS.macMiniM4` *(propagates automatically to Store cards, PDP, Compare, Search, HorizontalLineupGallery, CartDrawer, and Checkout)* |
| `src/components/footer/Footer.tsx:67–69` | Added visible CC BY 4.0 attribution line for `Seasider53` / Wikimedia Commons |
| `docs/ASSET_ATTRIBUTION.md` | Created complete CC BY 4.0 license & modification record |
| `docs/CM_MEDIA01_AUTHENTIC_MAC_MINI_IMAGE_CORRECTION_REPORT.md` | Created this reconciliation report |

---

## 6. Production Build, TypeScript & Audit Results (Executed Live)

- **`bun run lint` (`tsc --noEmit`):** Exit **`0`** (zero TypeScript errors)
- **`bun run build` (`vite build` v8.4.6):** Exit **`0`** (`2173 modules transformed`, `built in 913ms`, zero warnings, `37` files in `dist/assets/`)
  - `dist/assets/mac_mini_m4_authentic-640-CmkYBWvv.webp` (`23.77 kB`)
  - `dist/assets/mac_mini_m4_authentic-1024-Ch9HICBj.webp` (`56.35 kB`)
  - `dist/assets/mac_mini_m4_authentic-1376-ovyeeoE0.webp` (`97.77 kB`)
  - `dist/src/assets/images/mac_mini_m4_authentic.jpg` (`202K`)
  - `dist/src/assets/images/opt/mac_mini_m4_authentic-{640,1024,1376}.webp` (all 3 present)
  - Total asset counts: `SRC_JPG=7`, `SRC_WEBP=21`, `BACKUPS=4`, `DIST_WEBP_ASSETS=20` (smallest `640px` MacBook Air WebP inlined by Vite), `DIST_WEBP_OPT=21`.
- **`bun audit`:** Exit **`0`** (`No vulnerabilities found (checked 266 packages) [218.00ms]`)
- **Unavailable tests (honest disclosure):** Live Chromium/Playwright browser checks (actual network image decoding, DPR `srcset` selection, ScrollTrigger pin scrub rendering, mobile sticky bar interaction, and the 270-test route × viewport matrix) could **not** run in this container because no browser/Playwright runtime is installed.

---

## 7. CM01.5 Residual Findings Status Verification

Live code inspection confirmed both fixes are **implemented in source** and documented in `docs/CM01_5_TARGETED_RESIDUAL_CORRECTIVE_IMPLEMENTATION_REPORT.md` (131 lines, intact):

| Finding | Implemented in Source? | Live Evidence | Independent Closure? |
| :--- | :---: | :--- | :---: |
| **`CM01.5-A01`** — Malformed phone-number parentheses | **Yes — Implemented** | `src/utils/validation.ts:26–52` evaluates `STRICT_INDIAN_MOBILE_GRAMMAR` on raw trimmed string *before* any stripping, with `typeof raw !== 'string'` guards | **No — Pending external runtime audit** |
| **`CM01.5-A02`** — Double-decoded URL paths | **Yes — Implemented** | Single `decodeURIComponent` call in entire `src/` tree (`src/utils/routes.ts:95`); `resolveDecodedSegments` performs zero decoding; `useRouter.tsx` calls `resolveHashLocation` once and exposes `route`; `App.tsx` and `Navbar.tsx` no longer call `resolveRoute` | **No — Pending external runtime audit** |
| **`CM01.3-A03`** — Cart integrity (regression) | **Preserved** | `src/utils/cart.ts` untouched; documented as passing programmatic checks in CM01.5 report | **No — Pending external runtime audit** |

---

## 8. Reconciliation Summary & Next Action

- **Open follow-ups before CM02 implementation:**
  1. Complete external multi-viewport browser QA confirming `CM01.5-A01`, `CM01.5-A02`, `CM01.3-A03`, and rendered `CM-MEDIA01` Mac mini imagery across desktop and mobile.
  2. Synchronize workspace changes to GitHub externally (no `.git` directory exists in this container).
  3. Decide on the minor deferred items: clickable CC BY 4.0 URIs in `Footer.tsx`, replacing Mac Studio's secondary gallery reference (`src/data/products.ts:632`), verified business email, refurbished grading/warranty policy wording, and unused starter dependency disposition.
  4. Approve **CertifiedMac V2.2** master specification & 285+ listing roadmap (`docs/CM02_2_MASTER_SPECIFICATION_V2_2.md` and `docs/CM02_2_CATALOGUE_BLUEPRINT_285_PLUS_AND_ROADMAP.md`) before authorizing CM02.1 implementation.
