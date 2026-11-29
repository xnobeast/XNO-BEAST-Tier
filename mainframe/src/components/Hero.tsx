import { useEffect, useState } from 'react';
import type { PlayerProfile } from '../data/tiers';
import { useTypewriter } from '../hooks/useTypewriter';
import { HangingSpiderMan } from './HangingSpiderMan';
import { SUIT_THEMES, type SuitThemeIndex } from './SpiderManBackdrop';

interface HeroProps {
  profile: PlayerProfile;
  ready: boolean;
  suitIndex: SuitThemeIndex;
  pulseKey: number;
  onCycleSuit: () => void;
  onOpenChallenge: () => void;
  onScrollToKits: () => void;
  onOpenGame: () => void;
}

const TYPEWRITER_TEXT =
  'Step behind the mask into XNO_BEAST’s arena on mcpvp.club. Precision duels, swift movement, and zero mercy.';

export function Hero({
  profile,
  ready,
  suitIndex,
  pulseKey,
  onCycleSuit,
  onOpenChallenge,
  onScrollToKits,
  onOpenGame,
}: HeroProps) {
  const { displayed, done } = useTypewriter(TYPEWRITER_TEXT, 28, 220, ready);
  const [controlsVisible, setControlsVisible] = useState(false);
  const [copiedIgn, setCopiedIgn] = useState(false);
  const [showSuitToast, setShowSuitToast] = useState(false);

  const activeSuit = SUIT_THEMES[suitIndex];

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => {
      setControlsVisible(true);
    }, 200);

    return () => clearTimeout(timer);
  }, [ready]);

  useEffect(() => {
    if (pulseKey === 0) return;
    setShowSuitToast(true);
    const t = window.setTimeout(() => setShowSuitToast(false), 1800);
    return () => window.clearTimeout(t);
  }, [pulseKey]);

  const handleCopyIgn = async () => {
    try {
      await navigator.clipboard.writeText(profile.ign);
      setCopiedIgn(true);
      setTimeout(() => setCopiedIgn(false), 2000);
    } catch {
      onOpenChallenge();
    }
  };

  return (
    <section
      id="top"
      className="relative z-[1] h-screen flex flex-col justify-end pb-8 sm:pb-11 px-5 sm:px-8 md:px-10 pr-14 sm:pr-20 overflow-hidden"
    >
      {/* Interactive hit target over the centered Red Sun circle */}
      <button
        type="button"
        onClick={onCycleSuit}
        aria-label={`Click red circle to switch Spider-Man suit (${activeSuit.code} ${activeSuit.label})`}
        title={`Switch Suit (${activeSuit.code} · ${activeSuit.label})`}
        className="absolute top-[19%] sm:top-[21%] md:top-[23%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] w-[215px] h-[215px] sm:w-[310px] sm:h-[310px] md:w-[390px] md:h-[390px] rounded-full bg-transparent border-0 cursor-pointer focus:outline-none"
      />

      {/* Bottom cinematic scrim matching spidermania.in poster readability */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/95 via-black/55 to-transparent"
        aria-hidden="true"
      />
      <HangingSpiderMan />

      <div
        className="relative z-10 w-full will-change-transform"
        style={{
          opacity: 'calc(1 - clamp(0, var(--hero-p, 0) * 1.35, 1))',
          transform: 'translate3d(0, calc(var(--hero-p, 0) * -28px), 0)',
        }}
      >
        <div
          className="w-full flex flex-col md:flex-row md:items-end justify-between gap-6"
          style={{
            opacity: controlsVisible ? 1 : 0,
            transform: controlsVisible ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 0.45s ease, transform 0.45s ease',
          }}
        >
        {/* Bottom-left editorial copy block matching spidermania.in */}
        <div className="max-w-sm lg:max-w-md">
          <p
            className="uppercase text-red-500 tracking-wide leading-none mb-2"
            style={{
              fontFamily: "'Anton', Impact, sans-serif",
              fontSize: 'clamp(16px, 2.4vw, 22px)',
            }}
          >
            THE {profile.ign} ARENA
          </p>

          <p
            className="uppercase text-white/90 tracking-wide mb-3.5"
            style={{
              fontFamily: "'Anton', Impact, sans-serif",
              fontSize: 'clamp(12px, 1.5vw, 15px)',
              lineHeight: 1.35,
              minHeight: '42px',
            }}
          >
            {displayed}
            {!done && (
              <span
                className="inline-block w-[2px] h-[1em] bg-red-500 align-middle ml-1"
                style={{ animation: 'blink 1s step-end infinite' }}
                aria-hidden="true"
              />
            )}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyIgn}
              className="inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] uppercase tracking-wider text-white/80 hover:text-white border border-white/25 hover:border-white/60 bg-black/50 backdrop-blur-sm rounded-full px-3.5 py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{copiedIgn ? 'Copied IGN' : `IGN: ${profile.ign}`}</span>
            </button>
            <button
              type="button"
              onClick={onScrollToKits}
              className="inline-flex items-center gap-1 text-[11px] sm:text-[12px] uppercase tracking-wider text-white/75 hover:text-white border border-white/20 hover:border-red-400 bg-black/50 backdrop-blur-sm rounded-full px-3.5 py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore Kits ↓</span>
            </button>
            <button
              type="button"
              onClick={onOpenGame}
              className="inline-flex items-center gap-1 text-[11px] sm:text-[12px] uppercase tracking-wider text-red-300 hover:text-white border border-red-500/50 hover:border-red-400 hover:bg-red-600/80 bg-black/55 backdrop-blur-sm rounded-full px-3.5 py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Play Game →</span>
            </button>
          </div>
        </div>

        {/* Bottom-right action cluster matching spidermania.in ("BOOK NOW ↗" + "01" + Red Spider Circle) */}
        <div className="relative flex items-center gap-3 sm:gap-4 self-start md:self-end">
          {showSuitToast && (
            <div
              className="pointer-events-none absolute -top-9 right-0 whitespace-nowrap rounded-full bg-red-600/95 border border-red-400 px-3 py-0.5 text-[11px] uppercase tracking-wider text-white shadow-[0_0_18px_rgba(220,38,38,0.65)]"
              style={{ fontFamily: "'Anton', Impact, sans-serif" }}
            >
              {activeSuit.code} · {activeSuit.label}
            </div>
          )}

          <button
            type="button"
            onClick={onOpenChallenge}
            className="group inline-flex items-center gap-2.5 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full border border-red-500/85 bg-black/65 backdrop-blur-sm text-red-400 hover:bg-red-600 hover:text-white hover:border-red-500 transition-all duration-200 cursor-pointer shadow-[0_0_24px_rgba(220,38,38,0.28)] whitespace-nowrap shrink-0"
          >
            <span
              className="uppercase tracking-wider text-[14px] sm:text-[16px] leading-none"
              style={{ fontFamily: "'Anton', Impact, sans-serif" }}
            >
              Challenge Now
            </span>
            <span className="text-[14px] leading-none transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </button>

          <button
            type="button"
            onClick={onCycleSuit}
            title={`Click red circle to switch suit (${activeSuit.label})`}
            aria-label={`Current suit theme ${activeSuit.code}: ${activeSuit.label}. Click to cycle theme.`}
            className="relative flex items-center gap-2 group cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
          >
            <span className="w-8 h-8 rounded-full border border-white/25 bg-black/65 text-white/80 text-[11px] font-bold flex items-center justify-center group-hover:border-red-400 group-hover:text-white transition-colors tabular-nums">
              {activeSuit.code}
            </span>
            <span
              className="relative w-11 h-11 rounded-full border border-red-500/80 bg-black/80 flex items-center justify-center shadow-[0_0_22px_rgba(220,38,38,0.5)] group-hover:scale-110 active:scale-95 transition-transform"
              style={{
                background: 'radial-gradient(circle, rgba(220,38,38,0.42) 0%, rgba(10,8,14,0.95) 72%)',
              }}
            >
              {pulseKey > 0 && (
                <span
                  key={`btn-pulse-${pulseKey}`}
                  className="red-circle-pulse pointer-events-none absolute top-1/2 left-1/2 w-11 h-11 rounded-full border-2 border-red-400"
                />
              )}
              <svg viewBox="0 0 36 36" className="w-7 h-7" aria-hidden="true">
                <circle cx="18" cy="18" r="14" fill={activeSuit.badgeColor} stroke="#09080c" strokeWidth="1.5" />
                <path
                  d="M7.5 14 C10 13.5, 14.5 15.5, 16.2 20 C13.2 21.8, 9 20.2, 7.5 14 Z"
                  fill="#ffffff"
                  stroke="#09080c"
                  strokeWidth="1.5"
                />
                <path
                  d="M28.5 14 C26 13.5, 21.5 15.5, 19.8 20 C22.8 21.8, 27 20.2, 28.5 14 Z"
                  fill="#ffffff"
                  stroke="#09080c"
                  strokeWidth="1.5"
                />
              </svg>
            </span>
          </button>
          </div>
        </div>
      </div>
    </section>
  );
}
