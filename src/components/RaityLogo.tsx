interface RaityLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md';
}

export function RaityLogo({
  variant = 'light',
  showTagline = true,
  size = 'md',
}: RaityLogoProps) {
  const isDarkBg = variant === 'dark';
  const wordColor = isDarkBg ? '#FFFFFF' : '#1B3337';
  const subtitleColor = isDarkBg ? '#EBCF88' : '#593B29';
  const accentColor = isDarkBg ? '#EBCF88' : '#899D18';
  const primaryGreen = isDarkBg ? '#899D18' : '#4C5F0C';
  const deepGreen = isDarkBg ? '#4C5F0C' : '#1B3337';

  const markSize = size === 'sm' ? 'h-9 w-10' : 'h-10 w-11';
  const textSize = size === 'sm' ? 'text-xl' : 'text-[23px]';

  return (
    <div
      className="inline-flex items-center gap-2.5 select-none shrink-0"
      role="img"
      aria-label="Raity Bolivia · Agro-Commodities"
    >
      {/* Sweeping R with leaf bowl & agricultural furrow terraces */}
      <svg
        viewBox="0 0 120 112"
        fill="none"
        className={`${markSize} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={`raityHood-${variant}`}
            x1="14"
            y1="10"
            x2="100"
            y2="104"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="52%" stopColor={primaryGreen} />
            <stop offset="100%" stopColor={deepGreen} />
          </linearGradient>
          <linearGradient
            id={`raityFurrow-${variant}`}
            x1="6"
            y1="66"
            x2="76"
            y2="105"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="100%" stopColor={primaryGreen} />
          </linearGradient>
        </defs>

        {/* Main sweeping R hood & leg */}
        <path
          d="M24 10H64C88 10 100 24 98 42C96 55 86 62 72 64C84 74 96 88 106 100L91 106C79 92 64 76 38 64C58 59 71 49 71 37C71 27 62 23 44 23C34 23 27 18 24 10Z"
          fill={`url(#raityHood-${variant})`}
        />

        {/* Leaf inside R bowl */}
        <path
          d="M12 32C28 29 48 31 65 44C49 41 30 39 14 35L12 32Z"
          fill={accentColor}
        />
        <path
          d="M13 36C29 38 49 41 64 46C46 54 24 51 13 36Z"
          fill={primaryGreen}
        />

        {/* 3 Agricultural terrace / crop furrow bands */}
        <path
          d="M16 70C31 62 50 64 67 74C52 69 34 68 18 74L16 70Z"
          fill={accentColor}
        />
        <path
          d="M8 84C23 70 49 72 78 103L65 105C44 82 24 79 9 88L8 84Z"
          fill={`url(#raityFurrow-${variant})`}
        />
        <path
          d="M6 95C19 85 37 89 55 105H6C5 101 5 98 6 95Z"
          fill={primaryGreen}
        />
      </svg>

      {/* Wordmark "Raity" with leaf dot on "i" */}
      <div className="flex flex-col leading-none" aria-hidden="true">
        <div
          className={`flex items-baseline font-extrabold tracking-tight ${textSize}`}
          style={{ color: wordColor }}
        >
          <span>Ra</span>
          <span className="relative inline-flex flex-col items-center">
            {/* Leaf replacing the dot of the "i" */}
            <svg
              viewBox="0 0 20 18"
              fill="none"
              className="absolute -top-[0.42em] -right-[0.06em] h-[0.52em] w-[0.58em]"
              aria-hidden="true"
            >
              <path
                d="M2 16C2 7 9 2 18 1C17 10 11 16 2 16Z"
                fill={accentColor}
              />
              <path
                d="M2 16C7 11 12 6 17 2"
                stroke={isDarkBg ? '#122427' : '#FFFFFF'}
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            {/* Dotless stem for "ı" */}
            <span>&#305;</span>
          </span>
          <span>ty</span>
        </div>

        {showTagline && (
          <span
            className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.18em]"
            style={{ color: subtitleColor }}
          >
            Bolivia · Agro-Commodities
          </span>
        )}
      </div>
    </div>
  );
}
