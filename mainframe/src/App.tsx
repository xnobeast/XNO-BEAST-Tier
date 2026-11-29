import { useCallback, useEffect, useRef, useState } from 'react';
import { ArenaShowcase } from './components/ArenaShowcase';
import { DirectDuelPage } from './components/DirectDuelPage';
import { Hero } from './components/Hero';
import { MinecraftParticles } from './components/MinecraftParticles';
import { Navbar } from './components/Navbar';
import { PageRail } from './components/PageRail';
import { PageTransition, type PageId } from './components/PageTransition';
import { Preloader } from './components/Preloader';
import { SpiderCursor } from './components/SpiderCursor';
import { SpiderGame } from './components/SpiderGame';
import { SpiderManBackdrop, type SuitThemeIndex } from './components/SpiderManBackdrop';
import { GAMEMODE_TIERS, PLAYER_PROFILE } from './data/tiers';

const PAGE_ORDER: PageId[] = ['arena', 'kits', 'game', 'duel'];

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activePage, setActivePage] = useState<PageId>('arena');
  const [transitionPhase, setTransitionPhase] = useState<'idle' | 'entering' | 'exiting'>('idle');
  const [suitIndex, setSuitIndex] = useState<SuitThemeIndex>(0);
  const [pulseKey, setPulseKey] = useState(0);
  const [selectedKit, setSelectedKit] = useState<string | undefined>(undefined);

  const containerRef = useRef<HTMLElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const phaseRef = useRef<'idle' | 'entering' | 'exiting'>('idle');
  const activePageRef = useRef<PageId>('arena');
  const cooldownUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const touchOnCanvasRef = useRef(false);

  useEffect(() => {
    phaseRef.current = transitionPhase;
  }, [transitionPhase]);

  useEffect(() => {
    activePageRef.current = activePage;
  }, [activePage]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const handleCycleSuit = useCallback(() => {
    setSuitIndex((prev) => ((prev + 1) % 3) as SuitThemeIndex);
    setPulseKey((k) => k + 1);
  }, []);

  const navigateToPage = useCallback((nextPage: PageId, kitName?: string) => {
    if (kitName) {
      setSelectedKit(kitName);
    }

    if (nextPage === activePageRef.current && phaseRef.current === 'idle') {
      containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (phaseRef.current !== 'idle') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    wheelAccumRef.current = 0;

    if (prefersReduced) {
      setActivePage(nextPage);
      activePageRef.current = nextPage;
      containerRef.current?.scrollTo({ top: 0 });
      setTransitionPhase('idle');
      phaseRef.current = 'idle';
      return;
    }

    setTransitionPhase('entering');
    phaseRef.current = 'entering';

    // Close shutters cleanly onto the center red seam, hold briefly, swap page, then open
    const swapTimer = window.setTimeout(() => {
      setActivePage(nextPage);
      activePageRef.current = nextPage;
      if (containerRef.current) {
        containerRef.current.scrollTop = 0;
      }
      setTransitionPhase('exiting');
      phaseRef.current = 'exiting';
    }, 420);

    const doneTimer = window.setTimeout(() => {
      setTransitionPhase('idle');
      phaseRef.current = 'idle';
      cooldownUntilRef.current = performance.now() + 360;
      wheelAccumRef.current = 0;
    }, 810);

    timersRef.current = [swapTimer, doneTimer];
  }, []);

  const stepPage = useCallback(
    (direction: 1 | -1) => {
      const idx = PAGE_ORDER.indexOf(activePageRef.current);
      const nextIdx = idx + direction;
      if (nextIdx < 0 || nextIdx >= PAGE_ORDER.length) return;
      navigateToPage(PAGE_ORDER[nextIdx]);
    },
    [navigateToPage]
  );

  // Scroll-wheel, touch-swipe, and keyboard page transitions with shutter close/open
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const atTop = () => el.scrollTop <= 3;
    const atBottom = () => el.scrollTop + el.clientHeight >= el.scrollHeight - 3;

    const onWheel = (e: WheelEvent) => {
      if (!preloaderDone) return;
      if (phaseRef.current !== 'idle' || performance.now() < cooldownUntilRef.current) {
        e.preventDefault();
        return;
      }

      if (Math.abs(e.deltaY) < 4) return;

      if (e.deltaY > 0 && atBottom()) {
        const idx = PAGE_ORDER.indexOf(activePageRef.current);
        if (idx < PAGE_ORDER.length - 1) {
          e.preventDefault();
          wheelAccumRef.current += e.deltaY;
          if (wheelAccumRef.current >= 28) {
            wheelAccumRef.current = 0;
            stepPage(1);
          }
        }
      } else if (e.deltaY < 0 && atTop()) {
        const idx = PAGE_ORDER.indexOf(activePageRef.current);
        if (idx > 0) {
          e.preventDefault();
          wheelAccumRef.current += e.deltaY;
          if (wheelAccumRef.current <= -28) {
            wheelAccumRef.current = 0;
            stepPage(-1);
          }
        }
      } else {
        wheelAccumRef.current = 0;
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
      const target = e.target as HTMLElement | null;
      touchOnCanvasRef.current = Boolean(target?.closest('#game canvas'));
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!preloaderDone || touchOnCanvasRef.current) return;
      if (phaseRef.current !== 'idle' || performance.now() < cooldownUntilRef.current) return;
      if (touchStartYRef.current === null) return;

      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const diff = touchStartYRef.current - endY;
      touchStartYRef.current = null;

      if (diff > 48 && atBottom()) {
        stepPage(1);
      } else if (diff < -48 && atTop()) {
        stepPage(-1);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!preloaderDone || phaseRef.current !== 'idle') return;
      const activeTag = (document.activeElement?.tagName || '').toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') {
        return;
      }
      if (activePageRef.current === 'game' && (e.code === 'ArrowUp' || e.code === 'Space')) {
        return;
      }

      if ((e.code === 'PageDown' || e.code === 'ArrowDown') && atBottom()) {
        e.preventDefault();
        stepPage(1);
      } else if ((e.code === 'PageUp' || e.code === 'ArrowUp') && atTop()) {
        e.preventDefault();
        stepPage(-1);
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [preloaderDone, stepPage]);

  const handleNavbarTop = useCallback(() => {
    navigateToPage('arena');
  }, [navigateToPage]);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#050508]">
      <SpiderCursor suitIndex={suitIndex} />
      <Preloader text={PLAYER_PROFILE.ign} onComplete={handlePreloaderComplete} />
      <MinecraftParticles enabled={preloaderDone} />
      {activePage === 'arena' && (
        <SpiderManBackdrop suitIndex={suitIndex} pulseKey={pulseKey} />
      )}
      <Navbar profile={PLAYER_PROFILE} onScrollToSection={handleNavbarTop} />
      <PageRail activePage={activePage} onSelectPage={(page) => navigateToPage(page)} />
      <PageTransition phase={transitionPhase} suitIndex={suitIndex} />

      <main
        ref={containerRef}
        className="relative z-[1] h-screen w-full overflow-y-auto overflow-x-hidden"
      >
        {activePage === 'arena' && (
          <Hero
            key="page-arena"
            profile={PLAYER_PROFILE}
            ready={preloaderDone}
            suitIndex={suitIndex}
            pulseKey={pulseKey}
            onCycleSuit={handleCycleSuit}
            onOpenChallenge={() => navigateToPage('duel')}
            onScrollToKits={() => navigateToPage('kits')}
            onOpenGame={() => navigateToPage('game')}
          />
        )}

        {activePage === 'kits' && (
          <ArenaShowcase
            key="page-kits"
            profile={PLAYER_PROFILE}
            kits={GAMEMODE_TIERS}
            onChallengeKit={(kitName) => navigateToPage('duel', kitName)}
            onNavigate={(page) => navigateToPage(page)}
          />
        )}

        {activePage === 'game' && (
          <SpiderGame
            key="page-game"
            suitIndex={suitIndex}
            onNavigate={(page) => navigateToPage(page)}
          />
        )}

        {activePage === 'duel' && (
          <DirectDuelPage
            key="page-duel"
            profile={PLAYER_PROFILE}
            kits={GAMEMODE_TIERS}
            initialMode={selectedKit}
            onNavigate={(page) => navigateToPage(page)}
          />
        )}
      </main>
    </div>
  );
}
