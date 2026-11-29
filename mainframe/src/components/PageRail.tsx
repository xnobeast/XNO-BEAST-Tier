import type { PageId } from './PageTransition';

interface PageRailProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
}

const PAGES: Array<{ id: PageId; code: string; label: string }> = [
  { id: 'arena', code: '01', label: 'Arena' },
  { id: 'kits', code: '02', label: 'Combat Arsenal' },
  { id: 'game', code: '03', label: 'Mini-Game' },
  { id: 'duel', code: '04', label: 'Direct Duel' },
];

function WebRailSpider() {
  return (
    <svg
      viewBox="0 0 28 28"
      className="w-5 h-5 drop-shadow-[0_0_8px_rgba(255,255,255,0.85)]"
      aria-hidden="true"
    >
      {/* Upper legs */}
      <path
        d="M12 11 L7.5 6.5 L8 3 M12 13 L5.5 10 L5 5.5 M16 11 L20.5 6.5 L20 3 M16 13 L22.5 10 L23 5.5"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Lower legs */}
      <path
        d="M12 15.5 L6 18 L5.5 23 M12.5 17.5 L8.5 21.5 L8.5 26 M16 15.5 L22 18 L22.5 23 M15.5 17.5 L19.5 21.5 L19.5 26"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Spider torso */}
      <path
        d="M14 9.5 L15.6 11.8 L15 14 L16.2 16.5 L15.2 20.5 L14 22.5 L12.8 20.5 L11.8 16.5 L13 14 L12.4 11.8 Z"
        fill="#ffffff"
      />
    </svg>
  );
}

export function PageRail({ activePage, onSelectPage }: PageRailProps) {
  const activeIndex = Math.max(
    0,
    PAGES.findIndex((p) => p.id === activePage)
  );
  const progressPct =
    PAGES.length > 1 ? (activeIndex / (PAGES.length - 1)) * 100 : 0;

  return (
    <nav
      aria-label="Page navigation"
      className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
    >
      <div className="relative flex flex-col items-center justify-between gap-9 py-1">
        {/* Continuous thin vertical web line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-px bg-white/25"
        />

        {/* Illuminated web thread down to the active spider */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 w-px bg-white/75 transition-all duration-500 ease-out"
          style={{
            height: `calc((100% - 16px) * ${progressPct / 100})`,
          }}
        />

        {PAGES.map((page) => {
          const isActive = activePage === page.id;
          return (
            <button
              key={page.id}
              type="button"
              onClick={() => onSelectPage(page.id)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={`Switch to ${page.code} ${page.label}`}
              className="group relative flex items-center justify-center w-6 h-6 cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
            >
              {/* Subtle hover label */}
              <span
                className="pointer-events-none hidden sm:inline-block absolute right-8 whitespace-nowrap uppercase tracking-wider text-[11px] text-white/90 bg-black/75 border border-white/15 px-2 py-0.5 rounded opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                style={{ fontFamily: "'Anton', Impact, sans-serif" }}
              >
                {page.code} · {page.label}
              </span>

              {isActive ? (
                <span className="relative z-10 flex items-center justify-center transition-transform duration-300 scale-105">
                  <WebRailSpider />
                </span>
              ) : (
                <span className="relative z-10 w-2.5 h-2.5 rounded-full bg-white/35 group-hover:bg-white/85 group-hover:scale-125 transition-all duration-200" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
