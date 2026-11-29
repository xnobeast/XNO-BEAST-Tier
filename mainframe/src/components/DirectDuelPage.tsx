import { FormEvent, useEffect, useState } from 'react';
import type { GamemodeTier, PlayerProfile } from '../data/tiers';
import { KitIcon } from './KitIcon';
import type { PageId } from './PageTransition';

interface DirectDuelPageProps {
  profile: PlayerProfile;
  kits: GamemodeTier[];
  initialMode?: string;
  onNavigate: (page: PageId) => void;
}

export function DirectDuelPage({
  profile,
  kits,
  initialMode,
  onNavigate,
}: DirectDuelPageProps) {
  const [challengerIgn, setChallengerIgn] = useState('');
  const [challengeMode, setChallengeMode] = useState(
    initialMode || kits[0]?.name || 'Vanilla (Crystal)'
  );
  const [challengeServer, setChallengeServer] = useState(profile.primaryServer);
  const [challengeNote, setChallengeNote] = useState('');
  const [challengeError, setChallengeError] = useState('');
  const [challengeSent, setChallengeSent] = useState(false);
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  useEffect(() => {
    if (initialMode) {
      setChallengeMode(initialMode);
    }
  }, [initialMode]);

  const activeKit = kits.find((k) => k.name === challengeMode) ?? kits[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!challengerIgn.trim()) {
      setChallengeError('Please enter your Minecraft IGN.');
      return;
    }
    if (!challengeServer.trim()) {
      setChallengeError('Please specify a duel server.');
      return;
    }
    setChallengeError('');
    setChallengeSent(true);
    setChallengerIgn('');
    setChallengeNote('');
  };

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(profile.discord);
      setCopiedDiscord(true);
      setTimeout(() => setCopiedDiscord(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section
      id="duel"
      className="page-enter relative z-[2] min-h-screen bg-[#040307] text-white pt-24 pb-20 px-5 sm:px-8 md:px-12 pr-16 sm:pr-24 flex flex-col justify-center"
    >
      <div className="max-w-5xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/15">
          <div>
            <p
              className="uppercase tracking-[0.16em] text-red-500 text-[14px] mb-2"
              style={{ fontFamily: "'Anton', Impact, sans-serif" }}
            >
              04. Direct Duel Queue · Region {profile.region}
            </p>
            <h2
              className="uppercase text-white leading-none"
              style={{
                fontFamily: "'Anton', Impact, sans-serif",
                fontSize: 'clamp(36px, 5.4vw, 64px)',
              }}
            >
              Challenge {profile.ign}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('game')}
              className="px-4 py-2 rounded-full border border-white/25 hover:border-red-400 text-white/80 hover:text-white text-[12px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              ↑ 03 Mini-Game
            </button>
            <button
              type="button"
              onClick={() => onNavigate('arena')}
              className="px-4 py-2 rounded-full border border-white/20 hover:border-white text-white/70 hover:text-white text-[12px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              01 Arena ↑
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 items-start">
          {/* Left info & selected kit summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0c0a12] border border-white/15 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-black/80 border border-red-500/45 flex items-center justify-center shrink-0">
                  {activeKit && <KitIcon kit={activeKit.id} className="w-7 h-7" />}
                </div>
                <div>
                  <p className="text-[12px] uppercase tracking-wider text-red-400">
                    Selected Battleground
                  </p>
                  <h3
                    className="uppercase text-[24px] text-white leading-tight"
                    style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                  >
                    {activeKit?.name ?? challengeMode}
                  </h3>
                </div>
              </div>
              {activeKit && (
                <p className="text-[14px] text-white/70 leading-relaxed">
                  {activeKit.loadout}
                </p>
              )}
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-3 text-[13px] text-white/60">
                <span>Primary Server: {profile.primaryServer}</span>
                <span aria-hidden="true">·</span>
                <span>Region: {profile.region}</span>
              </div>
            </div>

            <div className="bg-[#0c0a12] border border-white/15 rounded-2xl p-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-[12px] uppercase tracking-wider text-white/50 mb-1">
                  Discord Contact
                </p>
                <p className="text-[16px] text-white font-medium">{profile.discord}</p>
              </div>
              <button
                type="button"
                onClick={handleCopyDiscord}
                className="px-4 py-2 rounded-full border border-red-500/60 hover:bg-red-600 text-red-300 hover:text-white text-[12px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedDiscord ? 'Copied' : 'Copy Tag'}
              </button>
            </div>
          </div>

          {/* Right duel request form */}
          <div className="lg:col-span-7 bg-[#0c0a12] border border-white/15 rounded-2xl p-6 sm:p-8">
            {challengeSent ? (
              <div className="space-y-5 py-4">
                <p
                  className="uppercase text-[28px] text-white leading-none"
                  style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                >
                  Duel Request Queued
                </p>
                <p className="text-[15px] text-white/75 leading-relaxed">
                  Reach out on Discord ({profile.discord}) or queue on {challengeServer} to run your {challengeMode} set against {profile.ign}.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setChallengeSent(false)}
                    className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white text-[13px] uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Send Another Challenge
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('arena')}
                    className="px-5 py-2.5 rounded-full border border-white/25 hover:border-white text-white/80 hover:text-white text-[13px] uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Back to Arena
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="page-duel-ign" className="block text-[13px] text-white/65 mb-1.5">
                    Your Minecraft IGN
                  </label>
                  <input
                    id="page-duel-ign"
                    type="text"
                    value={challengerIgn}
                    onChange={(e) => setChallengerIgn(e.target.value)}
                    placeholder="e.g. Notch"
                    className="w-full px-4 py-2.5 text-[15px] bg-black/70 text-white border border-white/20 rounded-xl focus:outline-none focus:border-red-500 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="page-duel-mode" className="block text-[13px] text-white/65 mb-1.5">
                      Gamemode Kit
                    </label>
                    <select
                      id="page-duel-mode"
                      value={challengeMode}
                      onChange={(e) => setChallengeMode(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[15px] bg-black/70 text-white border border-white/20 rounded-xl focus:outline-none focus:border-red-500 transition-colors"
                    >
                      {kits.map((k) => (
                        <option key={k.id} value={k.name}>
                          {k.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="page-duel-srv" className="block text-[13px] text-white/65 mb-1.5">
                      Server
                    </label>
                    <input
                      id="page-duel-srv"
                      type="text"
                      value={challengeServer}
                      onChange={(e) => setChallengeServer(e.target.value)}
                      className="w-full px-4 py-2.5 text-[15px] bg-black/70 text-white border border-white/20 rounded-xl focus:outline-none focus:border-red-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="page-duel-note" className="block text-[13px] text-white/65 mb-1.5">
                    Set Format / Discord Tag (optional)
                  </label>
                  <textarea
                    id="page-duel-note"
                    rows={3}
                    value={challengeNote}
                    onChange={(e) => setChallengeNote(e.target.value)}
                    placeholder="FT3 or FT5, preferred ping region..."
                    className="w-full px-4 py-2.5 text-[15px] bg-black/70 text-white border border-white/20 rounded-xl focus:outline-none focus:border-red-500 transition-colors resize-none"
                  />
                </div>

                {challengeError && (
                  <p role="alert" className="text-[14px] text-rose-400">
                    {challengeError}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-red-500 bg-red-600 hover:bg-red-500 text-white uppercase tracking-wider text-[15px] transition-colors cursor-pointer shadow-[0_0_24px_rgba(220,38,38,0.35)]"
                  style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                >
                  <span>Send Duel Challenge</span>
                  <span>↗</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
