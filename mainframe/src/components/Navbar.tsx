import { Fragment, useEffect, useState } from 'react';
import type { PlayerProfile } from '../data/tiers';

export type DrawerMode =
  | { type: 'kit'; kitId: string }
  | { type: 'edit-profile' }
  | { type: 'challenge' }
  | null;

interface NavbarProps {
  profile: PlayerProfile;
  onScrollToSection: (sectionId: string) => void;
  onOpenDrawer: (drawer: DrawerMode) => void;
}

const NAV_LINKS = [
  { label: 'Tiers', target: 'tiers' },
  { label: 'Loadouts', target: 'loadouts' },
  { label: 'Records', target: 'records' },
];

export function Navbar({ profile, onScrollToSection, onOpenDrawer }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = (target: string) => {
    setMenuOpen(false);
    onScrollToSection(target);
  };

  const handleOpenEdit = () => {
    setMenuOpen(false);
    onOpenDrawer({ type: 'edit-profile' });
  };

  const handleOpenChallenge = () => {
    setMenuOpen(false);
    onOpenDrawer({ type: 'challenge' });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-10 w-full px-5 sm:px-8 py-4 sm:py-5 flex flex-row justify-between items-center bg-gradient-to-b from-black/45 via-black/15 to-transparent">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('top');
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

        <nav
          aria-label="Primary"
          className="hidden md:flex flex-row items-center text-[23px] text-white"
        >
          {NAV_LINKS.map((item) => (
            <Fragment key={item.label}>
              <a
                href={`#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.target);
                }}
                className="hover:opacity-60 transition-opacity whitespace-nowrap"
              >
                {item.label}
              </a>
              <span aria-hidden="true">, </span>
            </Fragment>
          ))}
          <button
            type="button"
            onClick={handleOpenEdit}
            className="hover:opacity-60 transition-opacity whitespace-nowrap cursor-pointer"
          >
            Edit Tiers
          </button>
        </nav>

        <button
          type="button"
          onClick={handleOpenChallenge}
          className="hidden md:inline-block text-[23px] text-white underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          Challenge
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 cursor-pointer"
        >
          <span
            className={`w-6 h-[2px] transition-all duration-300 ${
              menuOpen ? 'bg-black' : 'bg-white'
            }`}
            style={{
              transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none',
            }}
          />
          <span
            className={`w-6 h-[2px] transition-all duration-300 ${
              menuOpen ? 'bg-black' : 'bg-white'
            }`}
            style={{
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className={`w-6 h-[2px] transition-all duration-300 ${
              menuOpen ? 'bg-black' : 'bg-white'
            }`}
            style={{
              transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none',
            }}
          />
        </button>
      </header>

      <div
        aria-hidden={!menuOpen}
        className="fixed inset-0 z-[9] bg-white/95 backdrop-blur-sm flex flex-col justify-center items-start px-8 gap-8 md:hidden transition-opacity duration-300"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
        }}
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.label}
            href={`#${item.target}`}
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(item.target);
            }}
            className="text-[32px] font-medium text-black hover:opacity-60 transition-opacity"
          >
            {item.label}
          </a>
        ))}
        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          onClick={handleOpenEdit}
          className="text-[32px] font-medium text-black hover:opacity-60 transition-opacity cursor-pointer"
        >
          Edit Tiers
        </button>
        <button
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          onClick={handleOpenChallenge}
          className="text-[32px] font-medium text-black underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer"
        >
          Challenge
        </button>
      </div>
    </>
  );
}
