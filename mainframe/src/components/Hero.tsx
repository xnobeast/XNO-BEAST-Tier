import { useEffect, useState } from 'react';
import type { GamemodeTier, PlayerProfile } from '../data/tiers';
import { useTypewriter } from '../hooks/useTypewriter';
import { KitIcon } from './KitIcon';
import type { DrawerMode } from './Navbar';

interface HeroProps {
  profile: PlayerProfile;
  tiers: GamemodeTier[];
  onViewAllTiers: () => void;
  onViewTierOne: () => void;
  onOpenDrawer: (drawer: DrawerMode) => void;
}

const TYPEWRITER_TEXT =
  'Every Minecraft gamemode tested, ranked, and verified. Scroll down to inspect my full tier list or pick a kit below.';

export function Hero({
  profile,
  tiers,
  onViewAllTiers,
  onViewTierOne,
  onOpenDrawer,
}: HeroProps) {
  const { displayed, done } = useTypewriter(TYPEWRITER_TEXT, 36, 500);
  const [pillsVisible, setPillsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPillsVisible(true);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  const handleCopyIgn = async () => {
    try {
      await navigator.clipboard.writeText(profile.ign);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onOpenDrawer({ type: 'challenge' });
    }
  };

  return (
    <section
      id="top"
      className="relative z-[1] h-screen flex flex-col justify-end pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-xl relative z-10">
        <div
          className="pointer-events-none select-none mb-5 sm:mb-6"
          style={{
            fontSize: 'clamp(18px, 4vw, 26px)',
            lineHeight: 1.3,
            fontWeight: 400,
            color: '#fff',
            filter: 'blur(4px)',
          }}
        >
          Welcome to {profile.ign}&apos;s tier card,
          <br />
          {profile.overallRank} · {profile.region}
        </div>

        <p
          className="text-white mb-5 sm:mb-6"
          style={{
            fontSize: 'clamp(18px, 4vw, 26px)',
            lineHeight: 1.35,
            fontWeight: 400,
            minHeight: '54px',
          }}
        >
          {displayed}
          {!done && (
            <span
              className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px]"
              style={{ animation: 'blink 1s step-end infinite' }}
              aria-hidden="true"
            />
          )}
        </p>

        <div
          className="flex flex-wrap gap-2 mb-5"
          style={{
            opacity: pillsVisible ? 1 : 0,
            transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.4s ease, transform 0.4s ease',
          }}
        >
          {tiers.map((mode) => (
            <button
              key={mode.id}
              type="button"
              title={`${mode.name} — ${mode.tier}`}
              onClick={() => onOpenDrawer({ type: 'kit', kitId: mode.id })}
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-black/45 border border-white/20 backdrop-blur-sm text-white hover:bg-white/15 hover:border-white/50 transition-colors duration-200 cursor-pointer"
            >
              <KitIcon kit={mode.id} className="w-5 h-5 shrink-0" />
              <span
                className="text-[13px] tracking-tight tabular-nums leading-none"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {mode.tier}
              </span>
            </button>
          ))}
        </div>

        <div
          className="flex flex-wrap gap-y-1"
          style={{
            opacity: pillsVisible ? 1 : 0,
            transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.4s ease, transform 0.4s ease',
          }}
        >
          <button
            type="button"
            onClick={onViewAllTiers}
            className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
          >
            View all tiers
          </button>

          <button
            type="button"
            onClick={onViewTierOne}
            className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Tier 1 kits
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawer({ type: 'edit-profile' })}
            className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Edit my tiers
          </button>

          <button
            type="button"
            onClick={() => onOpenDrawer({ type: 'challenge' })}
            className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Challenge to a duel
          </button>

          <button
            type="button"
            onClick={handleCopyIgn}
            aria-label={`Copy ${profile.ign} Minecraft IGN`}
            className="inline-flex items-center justify-center text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap gap-2 sm:gap-3 hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
          >
            <span>
              {copied ? 'Copied IGN: ' : 'IGN: '}
              <span className="underline underline-offset-1">{profile.ign}</span>
            </span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="4"
                width="6.5"
                height="6.5"
                rx="1"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M8 4V2.5C8 1.94772 7.55228 1.5 7 1.5H2.5C1.94772 1.5 1.5 1.94772 1.5 2.5V7C1.5 7.55228 1.94772 8 2.5 8H4"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
