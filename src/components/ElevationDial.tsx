interface ElevationDialProps {
  altitude?: string;
  coordinates?: string;
  activeChapterLabel?: string;
}

export function ElevationDial({
  altitude = '656 m',
  coordinates = '37°32′36″N · 4°18′56″W',
  activeChapterLabel = 'Sierras Subbéticas · Córdoba',
}: ElevationDialProps) {
  const majorTicks = Array.from({ length: 24 }, (_, idx) => idx * 15);

  return (
    <div className="bg-[#151515] border border-[#C6A15B]/20 p-6 rounded-sm flex flex-col items-center text-center spotlight-vignette">
      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C6A15B] mb-5">
        Architectural Elevation Dial
      </p>

      <div className="relative w-52 h-52 flex items-center justify-center">
        <svg
          viewBox="0 0 220 220"
          className="w-full h-full"
          role="img"
          aria-label={`Zuheros elevation compass showing ${altitude} above sea level`}
        >
          {/* Outer fine brass ring */}
          <circle
            cx="110"
            cy="110"
            r="98"
            fill="none"
            stroke="rgba(198, 161, 91, 0.25)"
            strokeWidth="1"
          />
          <circle
            cx="110"
            cy="110"
            r="76"
            fill="none"
            stroke="rgba(201, 187, 165, 0.14)"
            strokeWidth="1"
            strokeDasharray="2 4"
          />

          {/* Radial degree ticks */}
          {majorTicks.map((deg) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const isCardinal = deg % 90 === 0;
            const innerR = isCardinal ? 82 : 90;
            const outerR = 98;
            const x1 = 110 + Math.cos(rad) * innerR;
            const y1 = 110 + Math.sin(rad) * innerR;
            const x2 = 110 + Math.cos(rad) * outerR;
            const y2 = 110 + Math.sin(rad) * outerR;
            return (
              <line
                key={deg}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isCardinal ? '#E9C178' : 'rgba(198, 161, 91, 0.35)'}
                strokeWidth={isCardinal ? '1.5' : '0.8'}
              />
            );
          })}

          {/* Cardinal degree markings */}
          <text x="110" y="25" textAnchor="middle" fill="#E9C178" fontSize="9" letterSpacing="2">
            N 0°
          </text>
          <text x="196" y="113" textAnchor="middle" fill="#C9BBA5" fontSize="8" letterSpacing="1">
            90°
          </text>
          <text x="110" y="201" textAnchor="middle" fill="#C9BBA5" fontSize="8" letterSpacing="1">
            180°
          </text>
          <text x="24" y="113" textAnchor="middle" fill="#C9BBA5" fontSize="8" letterSpacing="1">
            270°
          </text>

          {/* Limestone Ridge Horizon Contour */}
          <path
            d="M 52 126 L 76 112 L 94 118 L 112 96 L 130 108 L 148 103 L 168 126"
            fill="none"
            stroke="#A75E42"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="112" cy="96" r="3" fill="#E9C178" />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center pt-10 pointer-events-none">
          <span className="font-display text-3xl font-semibold text-[#F5EBDD] tabular-nums leading-none">
            {altitude}
          </span>
          <span className="text-[10px] uppercase tracking-[0.14em] text-[#C9BBA5]/75 mt-1.5">
            Above Sea Level
          </span>
        </div>
      </div>

      <div className="w-full border-t border-[#C6A15B]/15 pt-4 mt-4 space-y-1.5">
        <p className="text-xs font-medium text-[#F5EBDD] tabular-nums tracking-wide">
          {coordinates}
        </p>
        <p className="text-xs text-[#C9BBA5]/75">{activeChapterLabel}</p>
      </div>
    </div>
  );
}
