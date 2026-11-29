export type SuitThemeIndex = 0 | 1 | 2;

export const SUIT_THEMES: Array<{
  code: string;
  label: string;
  glow: string;
  circleBg: string;
  circleShadow: string;
  figureFilter: string;
  badgeColor: string;
}> = [
  {
    code: '01',
    label: 'Upgraded Suit',
    glow:
      'radial-gradient(circle at 50% 34%, rgba(215, 14, 14, 0.32) 0%, rgba(45, 6, 10, 0.5) 42%, rgba(5, 5, 8, 1) 78%)',
    circleBg:
      'radial-gradient(circle at 50% 42%, #ff1e18 0%, #e10806 68%, #ae0404 100%)',
    circleShadow:
      '0 0 85px rgba(235, 14, 10, 0.55), 0 0 180px rgba(190, 8, 8, 0.28)',
    figureFilter: 'contrast(1.04) saturate(1.08) drop-shadow(0 22px 40px rgba(0,0,0,0.9))',
    badgeColor: '#dc0d0d',
  },
  {
    code: '02',
    label: 'Symbiote Black',
    glow:
      'radial-gradient(circle at 50% 34%, rgba(226, 232, 240, 0.18) 0%, rgba(20, 22, 30, 0.54) 42%, rgba(5, 5, 8, 1) 78%)',
    circleBg:
      'radial-gradient(circle at 50% 42%, #52525b 0%, #18181b 68%, #09090b 100%)',
    circleShadow:
      '0 0 85px rgba(255, 255, 255, 0.25), 0 0 160px rgba(148, 163, 184, 0.16)',
    figureFilter:
      'grayscale(0.92) contrast(1.22) brightness(0.92) drop-shadow(0 22px 40px rgba(0,0,0,0.95))',
    badgeColor: '#27272a',
  },
  {
    code: '03',
    label: 'Iron Crimson',
    glow:
      'radial-gradient(circle at 50% 34%, rgba(234, 88, 12, 0.3) 0%, rgba(65, 18, 8, 0.5) 42%, rgba(5, 5, 8, 1) 78%)',
    circleBg:
      'radial-gradient(circle at 50% 42%, #facc15 0%, #dc2626 62%, #7f1d1d 100%)',
    circleShadow:
      '0 0 85px rgba(245, 158, 11, 0.45), 0 0 175px rgba(220, 38, 38, 0.3)',
    figureFilter:
      'contrast(1.08) saturate(1.22) sepia(0.14) drop-shadow(0 22px 40px rgba(0,0,0,0.9))',
    badgeColor: '#b91c1c',
  },
];

function SpiderMaskBadge({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 shrink-0 drop-shadow-[0_2px_8px_rgba(225,10,10,0.3)]"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="20" fill={color} stroke="#09080c" strokeWidth="2.4" />
      <path
        d="M24 4 V44 M11 9 L24 24 L37 9 M6 20 L24 24 L42 20 M10 38 L24 24 L38 38"
        stroke="rgba(10, 8, 12, 0.35)"
        strokeWidth="1.1"
        fill="none"
      />
      <ellipse
        cx="24"
        cy="24"
        rx="12"
        ry="14"
        stroke="rgba(10, 8, 12, 0.25)"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M9.5 18.5 C12.5 17.5, 19 20.5, 21.5 26.5 C17.5 29, 11.5 27, 9.5 18.5 Z"
        fill="#ffffff"
        stroke="#0a090e"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M38.5 18.5 C35.5 17.5, 29 20.5, 26.5 26.5 C30.5 29, 36.5 27, 38.5 18.5 Z"
        fill="#ffffff"
        stroke="#0a090e"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const MASK_STRIP_ITEMS = Array.from({ length: 18 }, (_, i) => i);

interface SpiderManBackdropProps {
  suitIndex?: SuitThemeIndex;
  pulseKey?: number;
}

export function SpiderManBackdrop({
  suitIndex = 0,
  pulseKey = 0,
}: SpiderManBackdropProps) {
  const theme = SUIT_THEMES[suitIndex];

  return (
    <div
      className="pointer-events-none select-none fixed inset-0 z-0 bg-[#050508] overflow-hidden"
      style={{
        opacity: 'calc(1 - min(var(--hero-p, 0), 1) * 0.78)',
      }}
      aria-hidden="true"
    >
      {/* Atmospheric radial depth glow */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: theme.glow,
        }}
      />

      {/* Centered upper glowing sun circle + bold condensed white SPIDERMAN (scroll parallax) */}
      <div
        className="absolute top-[19%] sm:top-[21%] md:top-[23%] left-1/2 flex items-center justify-center will-change-transform"
        style={{
          transform:
            'translate3d(-50%, calc(-50% - var(--hero-p, 0) * 90px), 0) scale(calc(1 + var(--hero-p, 0) * 0.14))',
        }}
      >
        <div
          className="crimson-sun-pulse w-[215px] h-[215px] sm:w-[310px] sm:h-[310px] md:w-[390px] md:h-[390px] lg:w-[440px] lg:h-[440px] rounded-full transition-all duration-500"
          style={{
            background: theme.circleBg,
            boxShadow: theme.circleShadow,
          }}
        />

        {/* Expanding red-circle shockwave triggered on Red Circle click */}
        {pulseKey > 0 && (
          <div
            key={`sun-pulse-${pulseKey}`}
            className="red-circle-pulse pointer-events-none absolute top-1/2 left-1/2 w-[230px] h-[230px] sm:w-[330px] sm:h-[330px] md:w-[410px] md:h-[410px] rounded-full border-2 border-red-400/90 shadow-[0_0_55px_rgba(239,68,68,0.85)]"
          />
        )}

        <span
          className="absolute whitespace-nowrap uppercase text-white tracking-[-0.02em] leading-none will-change-transform"
          style={{
            fontFamily: "'Anton', Impact, 'Arial Narrow', sans-serif",
            fontSize: 'clamp(64px, 15.5vw, 206px)',
            transform:
              'scaleY(1.08) translate3d(0, calc(var(--hero-p, 0) * 24px), 0) scale(calc(1 + var(--hero-p, 0) * 0.08))',
            textShadow:
              '0 0 24px rgba(255, 255, 255, 0.28), 0 12px 32px rgba(0, 0, 0, 0.6)',
          }}
        >
          SPIDERMAN
        </span>
      </div>

      {/* Tilted full-bleed Spider-Man mask ribbon strip (horizontal scroll scrub) */}
      <div
        className="absolute left-[-12%] right-[-12%] top-[34%] sm:top-[37%] md:top-[41%] bg-[#09080d]/92 border-y border-white/10 py-2.5 sm:py-3 shadow-[0_14px_45px_rgba(0,0,0,0.9)] overflow-hidden will-change-transform"
        style={{
          transform:
            'rotate(-3.2deg) translate3d(calc(var(--hero-p, 0) * -170px), calc(var(--hero-p, 0) * -32px), 0)',
        }}
      >
        <div
          className="spidey-ribbon-track flex w-max items-center"
          style={{
            animation: 'maskRibbonScroll 32s linear infinite',
          }}
        >
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8 pr-4 sm:pr-6 md:pr-8">
            {MASK_STRIP_ITEMS.map((idx) => (
              <SpiderMaskBadge key={`a-${idx}`} color={theme.badgeColor} />
            ))}
          </div>
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8 pr-4 sm:pr-6 md:pr-8">
            {MASK_STRIP_ITEMS.map((idx) => (
              <SpiderMaskBadge key={`b-${idx}`} color={theme.badgeColor} />
            ))}
          </div>
        </div>
      </div>

      {/* Centered standing Spider-Man hero in front of the circle & mask ribbon */}
      <div
        className="absolute bottom-[6%] sm:bottom-0 left-1/2 flex items-end justify-center will-change-transform"
        style={{
          transform:
            'translate3d(-50%, calc(var(--hero-p, 0) * -28px), 0) scale(calc(1 + var(--hero-p, 0) * 0.06))',
        }}
      >
        <img
          src="/assets/spiderman_hero.png"
          alt="Spider-Man"
          draggable={false}
          className="relative h-[54vh] sm:h-[63vh] md:h-[69vh] lg:h-[73vh] w-auto max-w-none object-contain transition-all duration-500"
          style={{
            filter: theme.figureFilter,
          }}
        />
      </div>
    </div>
  );
}
