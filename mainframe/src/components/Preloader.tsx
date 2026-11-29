import { useEffect, useState } from 'react';
import { BeastTitleLogo } from './BeastTitleLogo';

interface PreloaderProps {
  text?: string;
  onComplete: () => void;
}

export function Preloader({ text = 'XNO_BEAST', onComplete }: PreloaderProps) {
  const [hiding, setHiding] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setHiding(true);
      onComplete();
      const quickTimer = setTimeout(() => setUnmounted(true), 200);
      return () => clearTimeout(quickTimer);
    }

    const fadeTimer = setTimeout(() => {
      setHiding(true);
      onComplete();
    }, 3900);

    const unmountTimer = setTimeout(() => {
      setUnmounted(true);
    }, 4900);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, [onComplete]);

  if (unmounted) return null;

  return (
    <div
      aria-hidden={hiding}
      className={`pb-preloader fixed inset-0 z-50 grid place-items-center bg-white text-black overflow-hidden transition-opacity duration-1000 ${
        hiding ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
      style={{
        animation: 'pbInvert 1s ease-out 2.55s forwards',
      }}
    >
      <div className="px-4 sm:px-6 text-center select-none">
        <BeastTitleLogo text={text} />
      </div>
    </div>
  );
}
