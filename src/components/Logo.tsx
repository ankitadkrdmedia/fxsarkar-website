type LogoProps = {
  className?: string;
  withTagline?: boolean;
};

/**
 * FXSarKar wordmark: gold italic "FX", white italic "SarKar",
 * a rising gold curve and a small candlestick mark.
 * Sizes are driven by the parent font-size (em based).
 */
export function Logo({ className = "", withTagline = false }: LogoProps) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="flex items-end gap-[0.16em]">
        <span className="font-serif font-bold italic tracking-[-0.03em]">
          <span className="text-gold-gradient">FX</span>
          <span className="text-[#f2f2f2]">SarKar</span>
        </span>

        <svg
          viewBox="0 0 38 44"
          aria-hidden="true"
          className="mb-[0.14em] h-[0.72em] w-auto shrink-0"
        >
          <defs>
            <linearGradient id="logo-candle" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#A0680C" />
              <stop offset="55%" stopColor="#EBBC4F" />
              <stop offset="100%" stopColor="#F6DE8A" />
            </linearGradient>
          </defs>
          <g fill="url(#logo-candle)">
            <rect x="3" y="24" width="6" height="12" rx="0.8" />
            <rect x="15" y="16" width="6" height="20" rx="0.8" />
            <rect x="27" y="7" width="6" height="29" rx="0.8" />
          </g>
          <g stroke="url(#logo-candle)" strokeWidth="1.5" strokeLinecap="round">
            <line x1="6" y1="19" x2="6" y2="40" />
            <line x1="18" y1="10" x2="18" y2="40" />
            <line x1="30" y1="1" x2="30" y2="40" />
          </g>
          <path
            d="M1 42 C 10 38, 20 30, 36 12"
            fill="none"
            stroke="#EBBC4F"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>
      </span>

      <svg
        viewBox="0 0 300 10"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="mt-[0.14em] h-[0.11em] w-full overflow-visible"
      >
        <defs>
          <linearGradient id="logo-swoosh" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#EBBC4F" stopOpacity="0.25" />
            <stop offset="35%" stopColor="#EBBC4F" />
            <stop offset="100%" stopColor="#F6DE8A" />
          </linearGradient>
        </defs>
        <path
          d="M1 8 C 80 8, 170 4, 292 2"
          fill="none"
          stroke="url(#logo-swoosh)"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="295" cy="2" r="2.4" fill="#EBBC4F" />
      </svg>

      {withTagline && (
        <span className="mt-[0.6em] font-sans text-[0.27em] font-medium uppercase tracking-[0.32em] text-[#cfc8b9]">
          Trade with precision, win with patience
        </span>
      )}
    </span>
  );
}

/** Compact monogram for favicons, watermarks and small spaces. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="mark-gold" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#A0680C" />
          <stop offset="55%" stopColor="#EBBC4F" />
          <stop offset="100%" stopColor="#F6DE8A" />
        </linearGradient>
      </defs>
      <text
        x="8"
        y="66"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="62"
        fontWeight="700"
        fontStyle="italic"
        fill="url(#mark-gold)"
      >
        FX
      </text>
      <g fill="url(#mark-gold)">
        <rect x="63" y="56" width="5" height="12" rx="0.7" />
        <rect x="72" y="47" width="5" height="19" rx="0.7" />
        <rect x="81" y="36" width="5" height="27" rx="0.7" />
      </g>
      <g stroke="url(#mark-gold)" strokeWidth="1.3" strokeLinecap="round">
        <line x1="65.5" y1="51" x2="65.5" y2="73" />
        <line x1="74.5" y1="41" x2="74.5" y2="73" />
        <line x1="83.5" y1="30" x2="83.5" y2="73" />
      </g>
      <path
        d="M4 80 C 26 76, 52 64, 92 42"
        fill="none"
        stroke="#EBBC4F"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
