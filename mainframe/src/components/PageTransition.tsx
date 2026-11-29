import type { SuitThemeIndex } from './SpiderManBackdrop';

export type PageId = 'arena' | 'kits' | 'game' | 'duel';

interface PageTransitionProps {
  phase: 'idle' | 'entering' | 'exiting';
  suitIndex?: SuitThemeIndex;
}

export function PageTransition({
  phase,
  suitIndex = 0,
}: PageTransitionProps) {
  if (phase === 'idle') return null;

  const isClosing = phase === 'entering';
  const seamColor =
    suitIndex === 1 ? '#e4e4e7' : suitIndex === 2 ? '#f59e0b' : '#dc2626';
  const seamGlow =
    suitIndex === 1
      ? '0 0 14px rgba(244, 244, 245, 0.7)'
      : suitIndex === 2
        ? '0 0 14px rgba(245, 158, 11, 0.8)'
        : '0 0 14px rgba(239, 68, 68, 0.85)';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[60] pointer-events-none overflow-hidden"
    >
      {/* Top Shutter Panel */}
      <div
        className={`absolute top-0 left-0 right-0 h-1/2 bg-[#06060b] will-change-transform ${
          isClosing ? 'shutter-top-close' : 'shutter-top-open'
        }`}
      >
        {/* Glowing horizontal red seam line at meeting edge */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[1.5px]"
          style={{
            backgroundColor: seamColor,
            boxShadow: seamGlow,
          }}
        />
      </div>

      {/* Bottom Shutter Panel */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-1/2 bg-[#06060b] will-change-transform ${
          isClosing ? 'shutter-bottom-close' : 'shutter-bottom-open'
        }`}
      >
        {/* Matching glowing horizontal red seam line at top edge */}
        <div
          className="absolute top-0 left-0 right-0 h-[1.5px]"
          style={{
            backgroundColor: seamColor,
            boxShadow: seamGlow,
          }}
        />
      </div>
    </div>
  );
}
