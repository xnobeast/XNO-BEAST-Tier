import { FormEvent, useEffect, useState } from 'react';
import {
  TIER_DESCRIPTIONS,
  TIER_OPTIONS,
  TIER_POINTS,
  type GamemodeTier,
  type PlayerProfile,
  type TierRank,
} from '../data/tiers';
import { KitIcon } from './KitIcon';
import type { DrawerMode } from './Navbar';

interface ShowcaseDrawerProps {
  drawer: DrawerMode;
  profile: PlayerProfile;
  tiers: GamemodeTier[];
  onClose: () => void;
  onUpdateTier: (updated: GamemodeTier) => void;
  onUpdateProfile: (updated: PlayerProfile) => void;
  onResetDefaults: () => void;
}

export function ShowcaseDrawer({
  drawer,
  profile,
  tiers,
  onClose,
  onUpdateTier,
  onUpdateProfile,
  onResetDefaults,
}: ShowcaseDrawerProps) {
  const selectedKit =
    drawer?.type === 'kit'
      ? tiers.find((t) => t.id === drawer.kitId) ?? null
      : null;

  const [kitTier, setKitTier] = useState<TierRank>('HT1');
  const [kitPeak, setKitPeak] = useState<TierRank>('HT1');
  const [kitServer, setKitServer] = useState('');
  const [kitMatches, setKitMatches] = useState('0');
  const [kitWinRate, setKitWinRate] = useState('0');
  const [kitLoadout, setKitLoadout] = useState('');
  const [kitNotes, setKitNotes] = useState('');
  const [kitSaved, setKitSaved] = useState(false);

  const [ign, setIgn] = useState(profile.ign);
  const [region, setRegion] = useState(profile.region);
  const [discord, setDiscord] = useState(profile.discord);
  const [primaryServer, setPrimaryServer] = useState(profile.primaryServer);
  const [overallRank, setOverallRank] = useState(profile.overallRank);
  const [profileSaved, setProfileSaved] = useState(false);

  const [challengerIgn, setChallengerIgn] = useState('');
  const [challengeMode, setChallengeMode] = useState(tiers[0]?.name ?? 'Vanilla (Crystal)');
  const [challengeServer, setChallengeServer] = useState(profile.primaryServer);
  const [challengeNote, setChallengeNote] = useState('');
  const [challengeError, setChallengeError] = useState('');
  const [challengeSent, setChallengeSent] = useState(false);

  useEffect(() => {
    if (selectedKit) {
      setKitTier(selectedKit.tier);
      setKitPeak(selectedKit.peakTier);
      setKitServer(selectedKit.server);
      setKitMatches(String(selectedKit.matches));
      setKitWinRate(String(selectedKit.winRate));
      setKitLoadout(selectedKit.loadout);
      setKitNotes(selectedKit.notes);
      setKitSaved(false);
    }
  }, [selectedKit]);

  useEffect(() => {
    if (drawer?.type === 'edit-profile') {
      setIgn(profile.ign);
      setRegion(profile.region);
      setDiscord(profile.discord);
      setPrimaryServer(profile.primaryServer);
      setOverallRank(profile.overallRank);
      setProfileSaved(false);
    }
    if (drawer?.type === 'challenge') {
      setChallengeError('');
      setChallengeSent(false);
      setChallengeServer(profile.primaryServer);
    }
  }, [drawer, profile]);

  useEffect(() => {
    if (!drawer) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawer, onClose]);

  if (!drawer) return null;

  const handleSaveKit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedKit) return;
    const parsedMatches = Math.max(0, Number.parseInt(kitMatches, 10) || 0);
    const parsedWinRate = Math.min(100, Math.max(0, Number.parseInt(kitWinRate, 10) || 0));

    onUpdateTier({
      ...selectedKit,
      tier: kitTier,
      peakTier: kitPeak,
      points: TIER_POINTS[kitTier],
      matches: parsedMatches,
      winRate: parsedWinRate,
      server: kitServer.trim() || selectedKit.server,
      loadout: kitLoadout.trim() || selectedKit.loadout,
      notes: kitNotes.trim() || selectedKit.notes,
    });
    setKitSaved(true);
    setTimeout(() => setKitSaved(false), 2000);
  };

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ign: ign.trim() || profile.ign,
      region: region.trim() || profile.region,
      discord: discord.trim() || profile.discord,
      primaryServer: primaryServer.trim() || profile.primaryServer,
      overallRank: overallRank.trim() || profile.overallRank,
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const handleChallengeSubmit = (e: FormEvent) => {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-heading"
      className="fixed inset-0 z-20 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-neutral-950 text-white px-6 sm:px-8 py-6 sm:py-8 flex flex-col justify-between overflow-y-auto border-l border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-white/15">
            <span
              className="text-[18px] tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {profile.ign}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="text-[15px] underline underline-offset-2 hover:opacity-65 transition-opacity cursor-pointer"
            >
              Close
            </button>
          </div>

          {drawer.type === 'kit' && selectedKit && (
            <div className="pt-8">
              <div className="flex items-center gap-3 text-white/75 mb-4">
                <div className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0">
                  <KitIcon kit={selectedKit.id} className="w-7 h-7" />
                </div>
                <span className="text-[14px]">
                  {selectedKit.category} · Tested {selectedKit.lastTested}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-4 mb-6">
                <h2
                  id="drawer-heading"
                  className="text-[28px] sm:text-[32px] leading-tight tracking-tight"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {selectedKit.name}
                </h2>
                <span
                  className="text-[28px] text-amber-300 tabular-nums shrink-0"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {kitTier}
                </span>
              </div>

              <form onSubmit={handleSaveKit} className="space-y-4 border-t border-white/15 pt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="kit-tier" className="block text-[13px] text-white/60 mb-1.5">
                      Current Tier
                    </label>
                    <select
                      id="kit-tier"
                      value={kitTier}
                      onChange={(e) => setKitTier(e.target.value as TierRank)}
                      className="w-full px-3 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white"
                    >
                      {TIER_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt} — {TIER_DESCRIPTIONS[opt]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="kit-peak" className="block text-[13px] text-white/60 mb-1.5">
                      Peak Tier
                    </label>
                    <select
                      id="kit-peak"
                      value={kitPeak}
                      onChange={(e) => setKitPeak(e.target.value as TierRank)}
                      className="w-full px-3 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white"
                    >
                      {TIER_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="kit-matches" className="block text-[13px] text-white/60 mb-1.5">
                      Matches
                    </label>
                    <input
                      id="kit-matches"
                      type="number"
                      min={0}
                      value={kitMatches}
                      onChange={(e) => setKitMatches(e.target.value)}
                      className="w-full px-3 py-2 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="kit-winrate" className="block text-[13px] text-white/60 mb-1.5">
                      Win Rate %
                    </label>
                    <input
                      id="kit-winrate"
                      type="number"
                      min={0}
                      max={100}
                      value={kitWinRate}
                      onChange={(e) => setKitWinRate(e.target.value)}
                      className="w-full px-3 py-2 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="kit-server" className="block text-[13px] text-white/60 mb-1.5">
                      Server
                    </label>
                    <input
                      id="kit-server"
                      type="text"
                      value={kitServer}
                      onChange={(e) => setKitServer(e.target.value)}
                      className="w-full px-3 py-2 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="kit-loadout" className="block text-[13px] text-white/60 mb-1.5">
                    Kit Loadout
                  </label>
                  <input
                    id="kit-loadout"
                    type="text"
                    value={kitLoadout}
                    onChange={(e) => setKitLoadout(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label htmlFor="kit-notes" className="block text-[13px] text-white/60 mb-1.5">
                    Playstyle &amp; Verification Notes
                  </label>
                  <textarea
                    id="kit-notes"
                    rows={3}
                    value={kitNotes}
                    onChange={(e) => setKitNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white resize-none"
                  />
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-white text-black rounded-full text-[15px] px-5 py-2 hover:opacity-85 transition-opacity cursor-pointer"
                  >
                    Save kit tier
                  </button>
                  {kitSaved && (
                    <span className="text-[14px] text-emerald-300">
                      Tier updated
                    </span>
                  )}
                </div>
              </form>
            </div>
          )}

          {drawer.type === 'edit-profile' && (
            <div className="pt-8">
              <p className="text-[14px] text-white/55 mb-2">Player Card Settings</p>
              <h2
                id="drawer-heading"
                className="text-[28px] sm:text-[32px] leading-tight tracking-tight mb-6"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Customize Profile
              </h2>

              <form onSubmit={handleSaveProfile} className="space-y-4 border-t border-white/15 pt-6">
                <div>
                  <label htmlFor="prof-ign" className="block text-[13px] text-white/60 mb-1.5">
                    Minecraft IGN
                  </label>
                  <input
                    id="prof-ign"
                    type="text"
                    value={ign}
                    onChange={(e) => setIgn(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="prof-region" className="block text-[13px] text-white/60 mb-1.5">
                      Region
                    </label>
                    <input
                      id="prof-region"
                      type="text"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-server" className="block text-[13px] text-white/60 mb-1.5">
                      Primary Server
                    </label>
                    <input
                      id="prof-server"
                      type="text"
                      value={primaryServer}
                      onChange={(e) => setPrimaryServer(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="prof-rank" className="block text-[13px] text-white/60 mb-1.5">
                    Title / Overall Rank
                  </label>
                  <input
                    id="prof-rank"
                    type="text"
                    value={overallRank}
                    onChange={(e) => setOverallRank(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label htmlFor="prof-discord" className="block text-[13px] text-white/60 mb-1.5">
                    Discord Handle
                  </label>
                  <input
                    id="prof-discord"
                    type="text"
                    value={discord}
                    onChange={(e) => setDiscord(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
                  <div className="flex items-center gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center bg-white text-black rounded-full text-[15px] px-5 py-2 hover:opacity-85 transition-opacity cursor-pointer"
                    >
                      Save profile
                    </button>
                    {profileSaved && (
                      <span className="text-[14px] text-emerald-300">Saved</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onResetDefaults();
                      onClose();
                    }}
                    className="text-[14px] text-white/60 underline underline-offset-2 hover:text-white transition-colors cursor-pointer"
                  >
                    Reset all tiers
                  </button>
                </div>
              </form>
            </div>
          )}

          {drawer.type === 'challenge' && (
            <div className="pt-8">
              <p className="text-[14px] text-white/55 mb-2">
                {profile.region} · {profile.primaryServer}
              </p>
              <h2
                id="drawer-heading"
                className="text-[28px] sm:text-[32px] leading-tight tracking-tight mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Challenge {profile.ign}
              </h2>
              <p className="text-[15px] text-white/70 mb-6">
                Send a first-to-3 or first-to-5 duel request. Specify your IGN, preferred gamemode kit, and server.
              </p>

              {challengeSent ? (
                <div className="border-t border-white/15 pt-6 space-y-4">
                  <p className="text-[18px] text-white">Duel request queued.</p>
                  <p className="text-[15px] text-white/70">
                    Reach out on Discord ({profile.discord}) or queue on {challengeServer} to run the set.
                  </p>
                  <button
                    type="button"
                    onClick={() => setChallengeSent(false)}
                    className="text-[14px] underline underline-offset-2 hover:opacity-70 transition-opacity cursor-pointer"
                  >
                    Send another challenge
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleChallengeSubmit}
                  className="space-y-4 border-t border-white/15 pt-6"
                  noValidate
                >
                  <div>
                    <label htmlFor="chal-ign" className="block text-[13px] text-white/60 mb-1.5">
                      Your Minecraft IGN
                    </label>
                    <input
                      id="chal-ign"
                      type="text"
                      value={challengerIgn}
                      onChange={(e) => setChallengerIgn(e.target.value)}
                      placeholder="e.g. Notch"
                      className="w-full px-3.5 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="chal-mode" className="block text-[13px] text-white/60 mb-1.5">
                        Gamemode Kit
                      </label>
                      <select
                        id="chal-mode"
                        value={challengeMode}
                        onChange={(e) => setChallengeMode(e.target.value)}
                        className="w-full px-3 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white"
                      >
                        {tiers.map((m) => (
                          <option key={m.id} value={m.name}>
                            {m.name} ({m.tier})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="chal-srv" className="block text-[13px] text-white/60 mb-1.5">
                        Server
                      </label>
                      <input
                        id="chal-srv"
                        type="text"
                        value={challengeServer}
                        onChange={(e) => setChallengeServer(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="chal-note" className="block text-[13px] text-white/60 mb-1.5">
                      Set format / Discord tag (optional)
                    </label>
                    <textarea
                      id="chal-note"
                      rows={3}
                      value={challengeNote}
                      onChange={(e) => setChallengeNote(e.target.value)}
                      placeholder="FT3 or FT5, preferred ping region..."
                      className="w-full px-3.5 py-2.5 text-[15px] bg-neutral-900 text-white border border-white/20 rounded-lg focus:outline-none focus:border-white resize-none"
                    />
                  </div>

                  {challengeError && (
                    <p role="alert" className="text-[14px] text-rose-400">
                      {challengeError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-white text-black rounded-full text-[15px] px-5 py-2 hover:opacity-85 transition-opacity cursor-pointer"
                  >
                    Send duel challenge
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        <div className="pt-8 border-t border-white/15 text-[14px] text-white/55 flex justify-between items-center">
          <span>Discord: {profile.discord}</span>
          <span>{profile.primaryServer}</span>
        </div>
      </div>
    </div>
  );
}
