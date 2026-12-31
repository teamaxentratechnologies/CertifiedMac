# Authorized Apple Product Media — Drop-in Asset Manifest

CERTIFIED MAC does **not** hotlink, scrape, or redistribute copyrighted photography or promotional videos from `apple.com`. Until you place authorized distributor / licensed media into this directory (`public/assets/`), the storefront uses bundled studio-lit hardware renders stored under `src/assets/images/` with zero broken links.

Replace any slot below by placing an authorized, high-resolution file (WebP/AVIF/JPG/MP4) at the exact path listed and flipping its URL inside `src/data/assets.ts`.

## Required Product Photography Slots

| File Path | Product & Angle | Recommended Ratio | Status |
| :--- | :--- | :--- | :--- |
| `public/assets/macbook-hero-dark.jpg` | Hero MacBook floating on pure black | 16:9 (2560×1440+) | Missing authorized file (using studio render fallback) |
| `public/assets/macbook-pro-closed.jpg` | MacBook Pro closed Space Black rim-lit | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/macbook-pro-open.jpg` | MacBook Pro open display front 3/4 | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/macbook-pro-ports.jpg` | MacBook Pro macro keyboard & Thunderbolt/HDMI ports | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/macbook-air-silver.jpg` | MacBook Air 13"/15" Silver profile | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/macbook-air-starlight.jpg` | MacBook Air Starlight finish | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/macbook-air-skyblue.jpg` | MacBook Air Sky Blue finish | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/macbook-air-midnight.jpg` | MacBook Air Midnight finish | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/imac-blue.jpg` | iMac 24" Blue finish | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/imac-silver.jpg` | iMac 24" Silver finish | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/imac-green.jpg` | iMac 24" Green finish | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/imac-pink.jpg` | iMac 24" Pink finish | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/imac-purple.jpg` | iMac 24" Purple finish | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/mac-mini-hero.jpg` | Mac mini front/rear aluminum studio shot | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/mac-studio-hero.jpg` | Mac Studio workstation front/side | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/mac-pro-hero.jpg` | Mac Pro modular tower | 16:9 | Missing authorized file (using studio render fallback) |
| `public/assets/iphone.jpg` | iPhone current generation cutout | 4:3 | Missing authorized file (using vector silhouette fallback) |
| `public/assets/ipad.jpg` | iPad current generation cutout | 4:3 | Missing authorized file (using vector silhouette fallback) |
| `public/assets/apple-watch.jpg` | Apple Watch studio cutout | 4:3 | Missing authorized file (using vector silhouette fallback) |
| `public/assets/airpods.jpg` | AirPods studio cutout | 4:3 | Missing authorized file (using vector silhouette fallback) |
| `public/assets/magic-keyboard.jpg` | Magic Keyboard top/3/4 shot | 4:3 | Missing authorized file (using vector silhouette fallback) |
| `public/assets/magic-mouse.jpg` | Magic Mouse side/top shot | 4:3 | Missing authorized file (using vector silhouette fallback) |

## Optional Licensed Video Slot

| File Path | Usage | Spec |
| :--- | :--- | :--- |
| `public/assets/hero-mac-loop.mp4` | Optional Hero background loop | H.264/MP4 muted, ≤ 6 MB, 1080p, playsinline |
