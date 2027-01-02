/**
 * Centralized media registry.
 * Bundled renders in /src/assets/images/ act as reliable studio visuals so the
 * preview renders with zero broken URLs. Replace individual entries with your
 * authorized, licensed photography placed under /public/assets/ (see README.md).
 */
export const MEDIA_ASSETS = {
  heroMacbookDark: '/src/assets/images/hero_macbook_dark_1798705415047.jpg',
  macbookProShowcase: '/src/assets/images/macbook_pro_showcase_1798705414804.jpg',
  macbookAirLight: '/src/assets/images/macbook_air_light_1798705414740.jpg',
  imacStudioDisplay: '/src/assets/images/imac_studio_display_1798705417115.jpg',
  macMiniDark: '/src/assets/images/mac_mini_dark_1798705417193.jpg',
  macMiniM4: '/src/assets/images/mac_mini_m4_authentic.jpg',
  macStudioPro: '/src/assets/images/mac_studio_pro_1798705418072.jpg',
} as const;

export const STUDIO_MEDIA_WIDTH = 1376;
export const STUDIO_MEDIA_HEIGHT = 768;

const WEBP_VARIANT_URLS = import.meta.glob('/src/assets/images/opt/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

/**
 * Generates responsive WebP srcset for bundled studio JPEG assets while
 * leaving future authorized /public/assets/* URLs untouched.
 * Uses import.meta.glob so production builds match Vite-hashed preload URLs.
 */
export function getResponsiveWebpSrcSet(src: string): string | null {
  const match = src.match(/^\/src\/assets\/images\/([^/]+)\.jpg$/);
  if (!match) return null;
  const base = match[1];
  const entries = [640, 1024, 1376]
    .map((width) => {
      const key = `/src/assets/images/opt/${base}-${width}.webp`;
      const resolved = WEBP_VARIANT_URLS[key] || key;
      return `${resolved} ${width}w`;
    });
  return entries.join(', ');
}

/**
 * Optional licensed video backdrop slot. Leave null until an authorized MP4
 * asset is placed in /public/assets/hero-mac-loop.mp4.
 */
export const OPTIONAL_VIDEO_ASSETS: {
  heroLoopMp4: string | null;
  heroPoster: string;
} = {
  heroLoopMp4: null,
  heroPoster: MEDIA_ASSETS.heroMacbookDark,
};
