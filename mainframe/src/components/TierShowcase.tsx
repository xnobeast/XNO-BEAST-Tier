import { useState } from 'react';
import {
  RECENT_MATCHES,
  TIER_DESCRIPTIONS,
  type GamemodeTier,
  type PlayerProfile,
  type TierRank,
} from '../data/tiers';
import { KitIcon } from './KitIcon';

export type TierFilter = 'All' | 'Tier 1' | 'Tier 2' | '1.21+ Kits' | 'Classic';

interface TierShowcaseProps {
  profile: PlayerProfile;
  tiers: GamemodeTier[];
  filter: TierFilter;
  onFilterChange: (filter: TierFilter) => void;
  onOpenChallenge: () => void;
  onBackToTop: () => void;
}

const FILTER_OPTIONS: TierFilter[] = [
  'All',
  'Tier 1',
  'Tier 2',
  '1.21+ Kits',
  'Classic',
];

const XP_SEGMENTS = 18;

function getTierAccentClass(tier: TierRank): string {
  if (tier === 'HT1' || tier === 'LT1') {
    return 'text-amber-300';
  }
  if (tier === 'HT2' || tier === 'LT2') {
    return 'text-sky-300';
  }
  if (tier === 'HT3' || tier === 'LT3') {
    return 'text-emerald-300';
  }
  return 'text-white/70';
}

function getTierCardFrameClass(tier: TierRank): string {
  if (tier === 'HT1') {
    return 'border-amber-400/45 mc-enchant-sheen';
  }
  if (tier === 'LT1') {
    return 'border-amber-300/25';
  }
  if (tier === 'HT2' || tier === 'LT2') {
    return 'border-sky-400/25';
  }
  return 'border-white/15';
}

function getWinBarColorClass(tier: TierRank): string {
  if (tier === 'HT1' || tier === 'LT1') {
    return 'bg-gradient-to-r from-amber-400 to-yellow-300';
  }
  if (tier === 'HT2' || tier === 'LT2') {
    return 'bg-gradient-to-r from-sky-400 to-cyan-300';
  }
  return 'bg-emerald-400';
}

export function TierShowcase({
  profile,
  tiers,
  filter,
  onFilterChange,
  onOpenChallenge,
  onBackToTop,
}: TierShowcaseProps) {
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const filteredTiers = tiers.filter((item) => {
    if (filter === 'All') return true;
    if (filter === 'Tier 1') return item.tier === 'HT1' || item.tier === 'LT1';
    if (filter === 'Tier 2') return item.tier === 'HT2' || item.tier === 'LT2';
    return item.category === filter;
  });

  const rankedModes = tiers.filter(
    (t) => t.tier !== 'Unranked' && t.tier !== 'Retired'
  );
  const tierOneCount = tiers.filter(
    (t) => t.tier === 'HT1' || t.tier === 'LT1'
  ).length;
  const totalPoints = tiers.reduce((sum, t) => sum + t.points, 0);
  const maxPoints = tiers.length * 60;
  const filledSegments = Math.round((totalPoints / maxPoints) * XP_SEGMENTS);
  const avgWinRate =
    rankedModes.length > 0
      ? Math.round(
          rankedModes.reduce((sum, t) => sum + t.winRate, 0) / rankedModes.length
        )
      : 0;

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(profile.discord);
      setCopiedDiscord(true);
      setTimeout(() => setCopiedDiscord(false), 2000);
    } catch {
      onOpenChallenge();
    }
  };

  return (
    <div className="relative z-[1] mc-obsidian-grid text-white border-t border-red-500/35">
      <section
        id="tiers"
        className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 pt-20 pb-16"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div>
            <p className="mc-pixel text-[12px] tracking-wide text-red-400/90 mb-3">
              {profile.ign} · {profile.region} · {profile.primaryServer}
            </p>
            <h2
              className="text-[32px] sm:text-[42px] leading-tight tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Every Gamemode Tier
            </h2>
          </div>

          <div className="mc-slot border border-white/15 rounded-xl px-4 py-2.5 self-start md:self-auto">
            <span className="mc-pixel text-[12px] text-amber-300">
              {profile.overallRank}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-b border-white/15 tabular-nums">
          <div>
            <p className="text-[13px] text-white/55 mb-1">Ranked Gamemodes</p>
            <p
              className="text-[28px] sm:text-[32px] tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {rankedModes.length} / {tiers.length}
            </p>
          </div>
          <div>
            <p className="text-[13px] text-white/55 mb-1">Tier 1 Placements</p>
            <p
              className="text-[28px] sm:text-[32px] tracking-tight text-amber-300"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {tierOneCount}
            </p>
          </div>
          <div>
            <p className="text-[13px] text-white/55 mb-1">Total Tier Points</p>
            <p
              className="text-[28px] sm:text-[32px] tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {totalPoints} pts
            </p>
          </div>
          <div>
            <p className="text-[13px] text-white/55 mb-1">Average Win Rate</p>
            <p
              className="text-[28px] sm:text-[32px] tracking-tight text-emerald-300"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {avgWinRate}%
            </p>
          </div>
        </div>

        {/* Minecraft XP Level Progress Bar */}
        <div className="py-5 border-b border-white/15">
          <div className="flex items-center justify-between gap-4 mb-2 tabular-nums">
            <span className="mc-pixel text-[11px] text-[#80FF20]">
              LVL {totalPoints} · COMBAT XP
            </span>
            <span className="mc-pixel text-[11px] text-white/50">
              {totalPoints} / {maxPoints} PTS
            </span>
          </div>
          <div
            className="grid gap-1 p-1 bg-black/80 border border-white/15 rounded-md"
            style={{ gridTemplateColumns: `repeat(${XP_SEGMENTS}, minmax(0, 1fr))` }}
            aria-label={`Combat XP progress: ${totalPoints} of ${maxPoints} points`}
          >
            {Array.from({ length: XP_SEGMENTS }).map((_, idx) => {
              const filled = idx < filledSegments;
              return (
                <div
                  key={idx}
                  className={`h-2 rounded-[1px] ${
                    filled
                      ? 'bg-[#80FF20] shadow-[0_0_8px_rgba(128,255,32,0.45)]'
                      : 'bg-white/[0.06]'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-8">
          <div
            role="tablist"
            aria-label="Filter gamemodes"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#121016] border border-white/15 rounded-xl"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFilterChange(option)}
                  className={`px-3.5 py-1.5 text-[14px] rounded-lg transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-black font-medium'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <p className="mc-pixel text-[11px] text-white/55 tabular-nums">
            SHOWING {filteredTiers.length} / {tiers.length} KITS
          </p>
        </div>

        {filteredTiers.length === 0 ? (
          <div className="py-16 mc-slot border border-white/15 rounded-2xl text-center">
            <p className="text-[18px] text-white/80 mb-3">
              No gamemodes match the &ldquo;{filter}&rdquo; filter.
            </p>
            <button
              type="button"
              onClick={() => onFilterChange('All')}
              className="text-[15px] underline underline-offset-4 text-white hover:opacity-70 transition-opacity cursor-pointer"
            >
              Show all gamemodes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTiers.map((mode) => (
              <div
                key={mode.id}
                className={`mc-slot text-left border rounded-2xl p-6 flex flex-col justify-between gap-5 ${getTierCardFrameClass(
                  mode.tier
                )}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-13 h-13 rounded-xl bg-[#0B0910] border border-white/15 shadow-[inset_0_2px_6px_rgba(0,0,0,0.9)] flex items-center justify-center shrink-0">
                      <KitIcon kit={mode.id} className="w-8 h-8" />
                    </div>
                    <div>
                      <h3
                        className="text-[20px] leading-snug tracking-tight text-white"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {mode.name}
                      </h3>
                      <p className="text-[14px] text-white/55 mt-0.5">
                        {mode.shortLabel}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0 tabular-nums">
                    <span
                      className={`mc-pixel block text-[22px] leading-none tracking-tight ${getTierAccentClass(
                        mode.tier
                      )}`}
                    >
                      {mode.tier}
                    </span>
                    <span className="block text-[12px] text-white/55 mt-1.5">
                      {TIER_DESCRIPTIONS[mode.tier]}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="h-1.5 w-full bg-black/80 rounded-sm overflow-hidden border border-white/10">
                    <div
                      className={`h-full ${getWinBarColorClass(mode.tier)}`}
                      style={{ width: `${mode.winRate}%` }}
                    />
                  </div>

                  <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[13px] text-white/65 tabular-nums">
                    <span>
                      Peak {mode.peakTier} · {mode.matches} Matches · {mode.winRate}% WR
                    </span>
                    <span className="mc-pixel text-[10px] text-white/50">
                      {mode.server}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section
        id="loadouts"
        className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-16 border-t border-white/15"
      >
        <div className="mb-10">
          <p className="mc-pixel text-[11px] text-red-400/90 mb-2">
            VERIFIED KITS &amp; SERVERS
          </p>
          <h2
            className="text-[28px] sm:text-[34px] leading-tight tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Loadouts &amp; Playstyle Notes
          </h2>
        </div>

        <div className="divide-y divide-white/12 border-t border-b border-white/12">
          {tiers.map((mode) => (
            <div
              key={mode.id}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center"
            >
              <div className="md:col-span-3 flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#0B0910] border border-white/15 shadow-[inset_0_2px_4px_rgba(0,0,0,0.9)] flex items-center justify-center shrink-0">
                  <KitIcon kit={mode.id} className="w-6 h-6" />
                </span>
                <span
                  className="text-[17px] text-white"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {mode.name}
                </span>
              </div>
              <div className="md:col-span-3 flex items-center gap-2 text-[13px] tabular-nums">
                <span className={`mc-pixel text-[12px] ${getTierAccentClass(mode.tier)}`}>
                  {mode.tier}
                </span>
                <span className="text-white/35">·</span>
                <span className="text-white/60">{mode.server}</span>
              </div>
              <div className="md:col-span-6 text-[14px] text-white/80 leading-relaxed">
                {mode.loadout}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="records"
        className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-16 border-t border-white/15"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="mc-pixel text-[11px] text-red-400/90 mb-2">
              RECENT RANKED SETS
            </p>
            <h2
              className="text-[28px] sm:text-[34px] leading-tight tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Verified Match Log
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenChallenge}
            className="self-start sm:self-auto inline-flex items-center justify-center bg-white text-black rounded-full text-[14px] px-5 py-2 hover:opacity-85 transition-opacity cursor-pointer"
          >
            Request first-to-3 duel
          </button>
        </div>

        <div className="mc-slot overflow-x-auto border border-white/15 rounded-2xl">
          <table className="w-full text-left border-collapse text-[14px] tabular-nums">
            <thead>
              <tr className="border-b border-white/15 text-white/55">
                <th className="py-3.5 px-5 font-normal">Gamemode</th>
                <th className="py-3.5 px-5 font-normal">Opponent</th>
                <th className="py-3.5 px-5 font-normal">Score</th>
                <th className="py-3.5 px-5 font-normal">Outcome</th>
                <th className="py-3.5 px-5 font-normal">Server</th>
                <th className="py-3.5 px-5 font-normal text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {RECENT_MATCHES.map((match) => {
                const matchedKit = tiers.find((t) => t.name === match.mode);
                return (
                  <tr key={match.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3.5 px-5 text-white">
                      <div className="flex items-center gap-2.5">
                        {matchedKit && (
                          <KitIcon kit={matchedKit.id} className="w-5 h-5 shrink-0" />
                        )}
                        <span>{match.mode}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-5 text-white/80">{match.opponent}</td>
                    <td className="py-3.5 px-5 text-white">{match.score}</td>
                    <td
                      className={`py-3.5 px-5 mc-pixel text-[12px] ${
                        match.result === 'Win' ? 'text-[#80FF20]' : 'text-white/55'
                      }`}
                    >
                      {match.result}
                    </td>
                    <td className="py-3.5 px-5 text-white/70">{match.server}</td>
                    <td className="py-3.5 px-5 text-white/60 text-right">{match.date}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-10 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[14px] text-white/60">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {profile.ign}
          </span>
          <span aria-hidden="true">·</span>
          <span>{profile.region}</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={handleCopyDiscord}
            className="underline underline-offset-2 hover:text-white transition-colors cursor-pointer"
          >
            {copiedDiscord ? `Copied Discord: ${profile.discord}` : `Discord: ${profile.discord}`}
          </button>
        </div>

        <button
          type="button"
          onClick={onBackToTop}
          className="hover:text-white transition-colors cursor-pointer"
        >
          Back to top ↑
        </button>
      </footer>
    </div>
  );
}
