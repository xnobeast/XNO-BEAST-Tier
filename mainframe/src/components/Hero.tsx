import { useEffect, useState } from 'react';
import type { GamemodeTier, PlayerProfile, TierRank } from '../data/tiers';
import { useTypewriter } from '../hooks/useTypewriter';
import { KitIcon } from './KitIcon';
import { HangingSpiderMan } from './HangingSpiderMan';
import { MinecraftBees } from './MinecraftBees';

interface HeroProps {
  profile: PlayerProfile;
  tiers: GamemodeTier[];
  ready: boolean;
  onViewAllTiers: () => void;
  onViewTierOne: () => void;
  onViewLoadouts: () => void;
  onOpenChallenge: () => void;
}

const TYPEWRITER_TEXT =
  'Every Minecraft gamemode tested, ranked, and verified. Scroll down to view my full tier list.';

function getHotbarSlotClass(tier: TierRank): string {
  if (tier === 'HT1') {
    return 'border-amber-400/55 mc-enchant-sheen';
  }
  if (tier === 'LT1') {
    return 'border-amber-300/35';
  }
  if (tier === 'HT2' || tier === 'LT2') {
    return 'border-sky-400/35';
  }
  return 'border-white/20';
}

function getHotbarTierColor(tier: TierRank): string {
  if (tier === 'HT1' || tier === 'LT1') return 'text-amber-300';
  if (tier === 'HT2' || tier === 'LT2') return 'text-sky-300';
  return 'text-white/80';
}

export function Hero({
  profile,
  tiers,
  ready,
  onViewAllTiers,
  onViewTierOne,
  onViewLoadouts,
  onOpenChallenge,
}: HeroProps) {
  const { displayed, done } = useTypewriter(TYPEWRITER_TEXT, 34, 250, ready);
  const [pillsVisible, setPillsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => {
      setPillsVisible(true);
    }, 200);

    return () => clearTimeout(timer);
  }, [ready]);

  const handleCopyIgn = async () => {
    try {
      await navigator.clipboard.writeText(profile.ign);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onOpenChallenge();
    }
  };

  return (
    <section
      id="top"
      className="relative z-[1] h-screen flex flex-col justify-end pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent"
        aria-hidden="true"
      />
      <MinecraftBees />
      <HangingSpiderMan />

      <div className="max-w-2xl relative z-10">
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
          className="text-white mb-5 sm:mb-6 max-w-xl"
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
          className="mb-5 pointer-events-none select-none"
          style={{
            opacity: pillsVisible ? 1 : 0,
            transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.4s ease, transform 0.4s ease',
          }}
        >
          <div className="mc-hotbar inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl border border-white/20 backdrop-blur-md">
            {tiers.map((mode, idx) => (
              <div
                key={mode.id}
                className={`mc-slot relative w-[58px] sm:w-[66px] pt-2.5 pb-1.5 px-1 rounded-lg border flex flex-col items-center justify-center gap-1.5 ${getHotbarSlotClass(
                  mode.tier
                )}`}
              >
                <span className="mc-pixel absolute top-1 left-1.5 text-[8px] leading-none text-white/35">
                  {idx + 1}
                </span>
                <KitIcon kit={mode.id} className="w-7 h-7 shrink-0" />
                <span
                  className={`mc-pixel text-[11px] leading-none tracking-tight tabular-nums ${getHotbarTierColor(
                    mode.tier
                  )}`}
                >
                  {mode.tier}
                </span>
              </div>
            ))}
          </div>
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
            onClick={onViewLoadouts}
            className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Verified loadouts
          </button>

          <button
            type="button"
            onClick={onOpenChallenge}
            className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Challenge to a duel
          </button>

          <button
            type="button"
            onClick={handleCopyIgn}
            aria-label={`Copy ${profile.ign} Minecraft IGN`}
            className="inline-flex items-center justify-center text-white bg-black/30 backdrop-blur-sm border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap gap-2 sm:gap-3 hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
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
