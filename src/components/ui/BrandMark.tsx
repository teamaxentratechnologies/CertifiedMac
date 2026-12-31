interface BrandMarkProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Original minimal geometric emblem for CERTIFIED MAC — precision machined square
 * aperture inspired by unibody aluminum architecture (no third-party trademarks).
 */
export function BrandMark({ tone = 'light', compact = false }: BrandMarkProps) {
  const stroke = tone === 'light' ? '#FFFFFF' : '#1D1D1F';
  const textClass = tone === 'light' ? 'text-white' : 'text-[#1D1D1F]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="3" y="3" width="18" height="18" rx="4.5" stroke={stroke} strokeWidth="1.75" />
        <path
          d="M8.25 14.75L10.75 9.25L13.25 14.75M15.75 9.25V14.75"
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {!compact && (
        <span className={`font-display text-[13px] font-semibold tracking-[0.14em] uppercase ${textClass}`}>
          Certified Mac
        </span>
      )}
    </span>
  );
}
