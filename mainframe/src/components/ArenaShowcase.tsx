import type { GamemodeTier, PlayerProfile } from '../data/tiers';
import { KitIcon } from './KitIcon';
import type { PageId } from './PageTransition';

interface ArenaShowcaseProps {
  profile: PlayerProfile;
  kits: GamemodeTier[];
  onChallengeKit: (kitName: string) => void;
  onNavigate: (page: PageId) => void;
}

export function ArenaShowcase({
  profile,
  kits,
  onChallengeKit,
  onNavigate,
}: ArenaShowcaseProps) {
  return (
    <section
      id="kits"
      className="page-enter relative z-[2] min-h-screen bg-[#060509] text-white pt-24 pb-20 px-5 sm:px-8 md:px-12 pr-16 sm:pr-24 flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/15">
          <div>
            <p
              className="uppercase tracking-[0.16em] text-red-500 text-[14px] mb-2"
              style={{ fontFamily: "'Anton', Impact, sans-serif" }}
            >
              02. Combat Arsenal · {profile.primaryServer}
            </p>
            <h2
              className="uppercase tracking-tight text-white leading-none"
              style={{
                fontFamily: "'Anton', Impact, sans-serif",
                fontSize: 'clamp(34px, 5vw, 58px)',
              }}
            >
              Choose Your Battleground
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('arena')}
              className="px-4 py-2 rounded-full border border-white/25 hover:border-white text-white/80 hover:text-white text-[12px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              ↑ 01 Arena
            </button>
            <button
              type="button"
              onClick={() => onNavigate('game')}
              className="px-4 py-2 rounded-full border border-red-500/80 bg-red-600/85 hover:bg-red-500 text-white text-[12px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              03 Mini-Game ↓
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-9">
          {kits.map((kit, idx) => (
            <button
              key={kit.id}
              type="button"
              onClick={() => onChallengeKit(kit.name)}
              className="group text-left bg-[#0c0a12] hover:bg-[#140d16] border border-white/12 hover:border-red-500/70 rounded-xl p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:shadow-[0_0_28px_rgba(220,38,38,0.22)] hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-lg bg-black/70 border border-white/15 group-hover:border-red-500/60 flex items-center justify-center transition-colors">
                    <KitIcon kit={kit.id} className="w-7 h-7" />
                  </div>
                  <span
                    className="text-white/30 group-hover:text-red-400 text-[16px] tracking-wider tabular-nums transition-colors"
                    style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3
                  className="uppercase text-[22px] tracking-wide text-white leading-tight mb-1"
                  style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                >
                  {kit.name}
                </h3>
                <p className="text-[13px] text-red-400/90 mb-2.5">{kit.shortLabel}</p>
                <p className="text-[13px] text-white/60 leading-relaxed">{kit.loadout}</p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[12px] uppercase tracking-wider text-white/60 group-hover:text-red-400 transition-colors">
                <span>{kit.server}</span>
                <span>Challenge ↗</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
