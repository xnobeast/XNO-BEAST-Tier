import { useState } from 'react';
import {
  RECENT_MATCHES,
  TIER_DESCRIPTIONS,
  type GamemodeTier,
  type PlayerProfile,
  type TierRank,
} from '../data/tiers';
import { KitIcon } from './KitIcon';
import type { DrawerMode } from './Navbar';

export type TierFilter = 'All' | 'Tier 1' | 'Tier 2' | '1.21+ Kits' | 'Classic';

interface TierShowcaseProps {
  profile: PlayerProfile;
  tiers: GamemodeTier[];
  filter: TierFilter;
  onFilterChange: (filter: TierFilter) => void;
  onOpenDrawer: (drawer: DrawerMode) => void;
  onBackToTop: () => void;
}

const FILTER_OPTIONS: TierFilter[] = [
  'All',
  'Tier 1',
  'Tier 2',
  '1.21+ Kits',
  'Classic',
];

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

export function TierShowcase({
  profile,
  tiers,
  filter,
  onFilterChange,
  onOpenDrawer,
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
      onOpenDrawer({ type: 'challenge' });
    }
  };

  return (
    <div className="relative z-[1] bg-neutral-950/92 backdrop-blur-md text-white border-t border-white/15">
      <section
        id="tiers"
        className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 pt-20 pb-16"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div>
            <p className="text-[14px] text-white/60 mb-2">
              {profile.ign} · {profile.region} · {profile.primaryServer}
            </p>
            <h2
              className="text-[32px] sm:text-[42px] leading-tight tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Every Gamemode Tier
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenDrawer({ type: 'edit-profile' })}
              className="text-[15px] text-white/80 underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
            >
              Customize profile &amp; tiers
            </button>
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
              className="text-[28px] sm:text-[32px] tracking-tight"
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
              className="text-[28px] sm:text-[32px] tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {avgWinRate}%
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-8">
          <div
            role="tablist"
            aria-label="Filter gamemodes"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-xl"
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
                      ? 'bg-white text-black'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <p className="text-[14px] text-white/55 tabular-nums">
            Showing {filteredTiers.length} of {tiers.length} modes · Click any kit to edit
          </p>
        </div>

        {filteredTiers.length === 0 ? (
          <div className="py-16 border border-white/15 rounded-2xl text-center">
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
              <button
                key={mode.id}
                type="button"
                onClick={() => onOpenDrawer({ type: 'kit', kitId: mode.id })}
                className="group text-left border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/35 rounded-2xl p-6 transition-colors duration-200 flex flex-col justify-between gap-6 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0">
                      <KitIcon kit={mode.id} className="w-7 h-7" />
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
                      className={`block text-[26px] leading-none tracking-tight ${getTierAccentClass(
                        mode.tier
                      )}`}
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {mode.tier}
                    </span>
                    <span className="block text-[12px] text-white/55 mt-1">
                      {TIER_DESCRIPTIONS[mode.tier]}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[13px] text-white/60 tabular-nums">
                  <span>
                    Peak {mode.peakTier} · {mode.matches} Matches · {mode.winRate}% WR
                  </span>
                  <span className="text-white/80 group-hover:translate-x-0.5 transition-transform">
                    Inspect →
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      <section
        id="loadouts"
        className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-16 border-t border-white/15"
      >
        <div className="mb-10">
          <p className="text-[14px] text-white/55 mb-2">Verified Kits &amp; Servers</p>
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
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
            >
              <div className="md:col-span-3 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                  <KitIcon kit={mode.id} className="w-5 h-5" />
                </span>
                <span
                  className="text-[17px] text-white"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {mode.name}
                </span>
              </div>
              <div className="md:col-span-2 text-[14px] text-white/60 tabular-nums">
                {mode.tier} · {mode.server}
              </div>
              <div className="md:col-span-6 text-[14px] text-white/80 leading-relaxed">
                {mode.loadout}
              </div>
              <div className="md:col-span-1 md:text-right">
                <button
                  type="button"
                  onClick={() => onOpenDrawer({ type: 'kit', kitId: mode.id })}
                  className="text-[14px] text-white underline underline-offset-2 hover:opacity-65 transition-opacity cursor-pointer"
                >
                  Edit
                </button>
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
            <p className="text-[14px] text-white/55 mb-2">Recent Ranked Sets</p>
            <h2
              className="text-[28px] sm:text-[34px] leading-tight tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Verified Match Log
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenDrawer({ type: 'challenge' })}
            className="self-start sm:self-auto inline-flex items-center justify-center bg-white text-black rounded-full text-[14px] px-5 py-2 hover:opacity-85 transition-opacity cursor-pointer"
          >
            Request first-to-3 duel
          </button>
        </div>

        <div className="overflow-x-auto border border-white/15 rounded-2xl">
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
                          <KitIcon kit={matchedKit.id} className="w-4 h-4 shrink-0" />
                        )}
                        <span>{match.mode}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-5 text-white/80">{match.opponent}</td>
                    <td className="py-3.5 px-5 text-white">{match.score}</td>
                    <td
                      className={`py-3.5 px-5 ${
                        match.result === 'Win' ? 'text-emerald-300' : 'text-white/60'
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

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onOpenDrawer({ type: 'edit-profile' })}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Edit Tiers
          </button>
          <button
            type="button"
            onClick={onBackToTop}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </footer>
    </div>
  );
}
