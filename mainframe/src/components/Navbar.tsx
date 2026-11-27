import type { PlayerProfile } from '../data/tiers';

interface NavbarProps {
  profile: PlayerProfile;
  onScrollToSection: (sectionId: string) => void;
  onOpenChallenge: () => void;
}

export function Navbar({ profile, onScrollToSection, onOpenChallenge }: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-10 w-full px-5 sm:px-8 py-4 sm:py-5 flex flex-row justify-between items-center bg-gradient-to-b from-black/45 via-black/15 to-transparent">
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          onScrollToSection('top');
        }}
        className="flex flex-row items-center gap-3 shrink-0"
      >
        <span
          className="text-[21px] sm:text-[26px] tracking-tight text-white whitespace-nowrap"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {profile.ign}
        </span>
        <span
          className="text-[25px] sm:text-[30px] text-white select-none leading-none"
          style={{ letterSpacing: '-0.02em' }}
          aria-hidden="true"
        >
          ✳︎
        </span>
      </a>

      <button
        type="button"
        onClick={onOpenChallenge}
        className="text-[19px] sm:text-[23px] text-white underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
      >
        Challenge
      </button>
    </header>
  );
}
