import { FormEvent, useEffect, useState } from 'react';
import type { GamemodeTier, PlayerProfile } from '../data/tiers';

interface ShowcaseDrawerProps {
  isOpen: boolean;
  profile: PlayerProfile;
  tiers: GamemodeTier[];
  initialMode?: string;
  onClose: () => void;
}

export function ShowcaseDrawer({
  isOpen,
  profile,
  tiers,
  initialMode,
  onClose,
}: ShowcaseDrawerProps) {
  const [challengerIgn, setChallengerIgn] = useState('');
  const [challengeMode, setChallengeMode] = useState(
    initialMode || tiers[0]?.name || 'Vanilla (Crystal)'
  );
  const [challengeServer, setChallengeServer] = useState(profile.primaryServer);
  const [challengeNote, setChallengeNote] = useState('');
  const [challengeError, setChallengeError] = useState('');
  const [challengeSent, setChallengeSent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setChallengeError('');
      setChallengeSent(false);
      setChallengeServer(profile.primaryServer);
      setChallengeMode(initialMode || tiers[0]?.name || 'Vanilla (Crystal)');
    }
  }, [isOpen, profile.primaryServer, initialMode, tiers]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
        className="w-full max-w-lg h-full mc-obsidian-grid text-white px-6 sm:px-8 py-6 sm:py-8 flex flex-col justify-between overflow-y-auto border-l border-red-500/30"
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

          <div className="pt-8">
            <p className="mc-pixel text-[11px] text-red-400/90 mb-2">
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
                          {m.name}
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
        </div>

        <div className="pt-8 border-t border-white/15 text-[14px] text-white/55 flex justify-between items-center">
          <span>Discord: {profile.discord}</span>
          <span>{profile.primaryServer}</span>
        </div>
      </div>
    </div>
  );
}
