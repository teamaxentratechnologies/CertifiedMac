import { useEffect, useState } from 'react';
import { Laptop } from 'lucide-react';
import { getResponsiveWebpSrcSet, STUDIO_MEDIA_HEIGHT, STUDIO_MEDIA_WIDTH } from '../../data/assets';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  style?: React.CSSProperties;
  filter?: string;
  objectPosition?: string;
  scale?: number;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  theme?: 'dark' | 'light';
  fallbackTitle?: string;
}

/**
 * Zero-broken-image resilient studio image frame with responsive WebP <picture>,
 * explicit intrinsic dimensions, async decoding, and architectural fallback.
 */
export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  style,
  filter,
  objectPosition = 'center center',
  scale,
  loading = 'lazy',
  fetchPriority = 'auto',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 1376px',
  theme = 'dark',
  fallbackTitle,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-[#16161B] via-[#0B0B0E] to-[#1D1D24] text-white/70'
            : 'bg-gradient-to-br from-[#F5F5F7] via-[#ECECF0] to-[#DFDFE6] text-[#1D1D1F]/65'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <Laptop className="w-10 h-10 opacity-45" strokeWidth={1.2} />
        {fallbackTitle && (
          <span className="font-display text-xs tracking-[0.16em] uppercase opacity-70">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  const webpSrcSet = getResponsiveWebpSrcSet(src);
  const isStudioJpg = Boolean(webpSrcSet);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <picture className="block w-full h-full">
        {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
        <img
          src={src}
          alt={alt}
          width={isStudioJpg ? STUDIO_MEDIA_WIDTH : undefined}
          height={isStudioJpg ? STUDIO_MEDIA_HEIGHT : undefined}
          loading={loading}
          decoding={loading === 'eager' ? 'sync' : 'async'}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
          style={{
            objectPosition,
            filter: filter && filter !== 'none' ? filter : undefined,
            transform: scale ? `scale(${scale})` : undefined,
            ...style,
          }}
        />
      </picture>
    </div>
  );
}
