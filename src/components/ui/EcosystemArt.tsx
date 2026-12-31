interface EcosystemArtProps {
  artType: 'iphone' | 'ipad' | 'watch' | 'airpods' | 'accessories';
}

/**
 * Architectural studio silhouettes rendered in pure vector SVG + subtle gradients
 * for ecosystem showcase slots beyond the 6 photorealistic generated renders.
 */
export function EcosystemArt({ artType }: EcosystemArtProps) {
  if (artType === 'iphone') {
    return (
      <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_50%_30%,#272A36_0%,#0C0C0F_68%)]">
        <svg viewBox="0 0 220 220" className="w-44 h-44 drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)]" aria-hidden="true">
          <defs>
            <linearGradient id="ipFrame" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6D727E" />
              <stop offset="45%" stopColor="#26282E" />
              <stop offset="100%" stopColor="#4A4E59" />
            </linearGradient>
            <linearGradient id="ipScreen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#162947" />
              <stop offset="50%" stopColor="#0E1525" />
              <stop offset="100%" stopColor="#06080D" />
            </linearGradient>
          </defs>
          <rect x="68" y="18" width="84" height="176" rx="16" fill="url(#ipFrame)" />
          <rect x="72" y="22" width="76" height="168" rx="13" fill="url(#ipScreen)" />
          <rect x="96" y="30" width="28" height="7" rx="3.5" fill="#040507" />
          <ellipse cx="110" cy="112" rx="30" ry="44" fill="#2A5B9F" opacity="0.28" />
          <path d="M74 140 Q110 105 146 132 L146 184 L74 184 Z" fill="#1D447B" opacity="0.35" />
        </svg>
      </div>
    );
  }

  if (artType === 'ipad') {
    return (
      <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_50%_28%,#FFFFFF_0%,#E8E9EE_75%)]">
        <svg viewBox="0 0 260 200" className="w-56 h-44 drop-shadow-[0_20px_30px_rgba(0,0,0,0.12)]" aria-hidden="true">
          <defs>
            <linearGradient id="padFrame" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D7D9DF" />
              <stop offset="100%" stopColor="#9DA1AA" />
            </linearGradient>
            <linearGradient id="padScreen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0B2240" />
              <stop offset="55%" stopColor="#1B5699" />
              <stop offset="100%" stopColor="#5FA0DC" />
            </linearGradient>
          </defs>
          <rect x="34" y="28" width="192" height="136" rx="14" fill="url(#padFrame)" />
          <rect x="40" y="34" width="180" height="124" rx="10" fill="url(#padScreen)" />
          <circle cx="155" cy="96" r="46" fill="#FFFFFF" opacity="0.14" />
          <rect x="190" y="168" width="52" height="5" rx="2.5" fill="#BFC2C9" transform="rotate(-8 190 168)" />
        </svg>
      </div>
    );
  }

  if (artType === 'watch') {
    return (
      <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#1F222A_0%,#08080A_70%)]">
        <svg viewBox="0 0 200 220" className="w-40 h-44 drop-shadow-[0_22px_36px_rgba(0,0,0,0.7)]" aria-hidden="true">
          <rect x="74" y="12" width="52" height="56" rx="10" fill="#1C1E24" />
          <rect x="74" y="152" width="52" height="56" rx="10" fill="#1C1E24" />
          <rect x="54" y="54" width="92" height="112" rx="26" fill="#464A54" />
          <rect x="59" y="59" width="82" height="102" rx="22" fill="#090A0D" />
          <rect x="145" y="88" width="7" height="22" rx="3" fill="#5D626E" />
          <circle cx="100" cy="110" r="30" stroke="#2D313B" strokeWidth="2.5" fill="none" />
          <path d="M100 84 A26 26 0 1 1 78 124" stroke="#0071E3" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <line x1="100" y1="110" x2="100" y2="91" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="100" y1="110" x2="115" y2="118" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (artType === 'airpods') {
    return (
      <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_50%_30%,#FFFFFF_0%,#ECECF1_76%)]">
        <svg viewBox="0 0 220 200" className="w-44 h-40 drop-shadow-[0_18px_28px_rgba(0,0,0,0.1)]" aria-hidden="true">
          <defs>
            <linearGradient id="podCase" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="70%" stopColor="#E6E7EC" />
              <stop offset="100%" stopColor="#D1D3DB" />
            </linearGradient>
          </defs>
          <rect x="52" y="48" width="116" height="106" rx="38" fill="url(#podCase)" stroke="#D7D9E0" strokeWidth="1" />
          <line x1="54" y1="86" x2="166" y2="86" stroke="#C5C7D0" strokeWidth="1.5" />
          <rect x="92" y="82" width="36" height="8" rx="4" fill="#BDC0C9" />
          <circle cx="110" cy="112" r="2.2" fill="#8C8F99" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#22242C_0%,#0A0A0D_74%)]">
      <svg viewBox="0 0 260 190" className="w-56 h-40 drop-shadow-[0_20px_30px_rgba(0,0,0,0.55)]" aria-hidden="true">
        <rect x="28" y="80" width="142" height="58" rx="8" fill="#1E2026" stroke="#454954" strokeWidth="1.5" />
        <g fill="#2C2F38">
          <rect x="38" y="90" width="14" height="10" rx="2" />
          <rect x="56" y="90" width="14" height="10" rx="2" />
          <rect x="74" y="90" width="14" height="10" rx="2" />
          <rect x="92" y="90" width="14" height="10" rx="2" />
          <rect x="110" y="90" width="14" height="10" rx="2" />
          <rect x="128" y="90" width="14" height="10" rx="2" />
          <rect x="146" y="90" width="14" height="10" rx="2" />
          <rect x="38" y="104" width="22" height="10" rx="2" />
          <rect x="64" y="104" width="14" height="10" rx="2" />
          <rect x="82" y="104" width="14" height="10" rx="2" />
          <rect x="100" y="104" width="14" height="10" rx="2" />
          <rect x="118" y="104" width="14" height="10" rx="2" />
          <rect x="136" y="104" width="24" height="10" rx="2" />
          <rect x="54" y="118" width="76" height="10" rx="2" />
        </g>
        <rect x="184" y="76" width="46" height="66" rx="23" fill="#23262E" stroke="#4C505C" strokeWidth="1.5" />
        <line x1="207" y1="88" x2="207" y2="104" stroke="#6F7482" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
