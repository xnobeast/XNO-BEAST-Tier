import { useEffect, useRef, useState } from 'react';
import type { SuitThemeIndex } from './SpiderManBackdrop';

interface TrailPoint {
  x: number;
  y: number;
  time: number;
}

interface ClickRipple {
  x: number;
  y: number;
  start: number;
}

const INTERACTIVE_SELECTOR =
  'a, button, input, select, textarea, [role="button"], label[for], .cursor-interactive';

interface SpiderCursorProps {
  suitIndex?: SuitThemeIndex;
}

export function SpiderCursor({ suitIndex = 0 }: SpiderCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const targetPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const trailRef = useRef<TrailPoint[]>([]);
  const ripplesRef = useRef<ClickRipple[]>([]);
  const visibleRef = useRef(false);
  const hoveringRef = useRef(false);
  const clickingRef = useRef(false);

  const accentColor =
    suitIndex === 1 ? '#e4e4e7' : suitIndex === 2 ? '#facc15' : '#ef4444';
  const spiderBodyFill = suitIndex === 1 ? '#ffffff' : '#0b0a10';
  const spiderStroke =
    suitIndex === 1 ? '#09080c' : suitIndex === 2 ? '#fef08a' : '#ffffff';

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const check = () => setEnabled(finePointer.matches);
    check();
    finePointer.addEventListener('change', check);
    return () => finePointer.removeEventListener('change', check);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('spidey-cursor-enabled');
      return;
    }

    document.documentElement.classList.add('spidey-cursor-enabled');

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    const syncSize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
    };
    syncSize();
    window.addEventListener('resize', syncSize, { passive: true });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handlePointerMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      targetPos.current.x = x;
      targetPos.current.y = y;

      if (!visibleRef.current) {
        ringPos.current.x = x;
        ringPos.current.y = y;
        visibleRef.current = true;
        setVisible(true);
      }

      if (!prefersReduced) {
        trailRef.current.push({ x, y, time: performance.now() });
        if (trailRef.current.length > 18) {
          trailRef.current.shift();
        }
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      if (isInteractive !== hoveringRef.current) {
        hoveringRef.current = isInteractive;
        setHovering(isInteractive);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      clickingRef.current = true;
      setClicking(true);
      if (!prefersReduced) {
        ripplesRef.current.push({
          x: e.clientX,
          y: e.clientY,
          start: performance.now(),
        });
      }
    };

    const handleMouseUp = () => {
      clickingRef.current = false;
      setClicking(false);
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;

    const render = (now: number) => {
      const tx = targetPos.current.x;
      const ty = targetPos.current.y;

      const ease = prefersReduced ? 1 : 0.22;
      ringPos.current.x += (tx - ringPos.current.x) * ease;
      ringPos.current.y += (ty - ringPos.current.y) * ease;

      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      if (canvas && ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        const trail = trailRef.current;
        const maxAge = 180;
        while (trail.length > 0 && now - trail[0].time > maxAge) {
          trail.shift();
        }

        if (trail.length > 1) {
          for (let i = 1; i < trail.length; i++) {
            const p0 = trail[i - 1];
            const p1 = trail[i];
            const age = (now - p1.time) / maxAge;
            const alpha = Math.max(0, 1 - age) * 0.42;
            const ratio = i / trail.length;

            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = hoveringRef.current
              ? `rgba(239, 68, 68, ${alpha})`
              : `rgba(255, 255, 255, ${alpha * 0.72})`;
            ctx.lineWidth = 0.65 + ratio * 1.25;
            ctx.lineCap = 'round';
            ctx.stroke();
          }
        }

        const ripples = ripplesRef.current;
        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          const elapsed = now - r.start;
          const dur = 400;
          if (elapsed >= dur) {
            ripples.splice(i, 1);
            continue;
          }
          const t = elapsed / dur;
          const eased = 1 - Math.pow(1 - t, 3);
          const radius = 8 + eased * 34;
          const alpha = (1 - t) * 0.85;

          ctx.save();
          ctx.translate(r.x, r.y);
          ctx.strokeStyle = `rgba(225, 29, 72, ${alpha})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          for (let s = 0; s < 8; s++) {
            const ang = (s * Math.PI) / 4;
            const px = Math.cos(ang) * radius;
            const py = Math.sin(ang) * radius;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();

          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.75})`;
          ctx.lineWidth = 0.9;
          for (let s = 0; s < 8; s++) {
            const ang = (s * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * (radius * 0.35), Math.sin(ang) * (radius * 0.35));
            ctx.lineTo(Math.cos(ang) * (radius * 1.15), Math.sin(ang) * (radius * 1.15));
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove('spidey-cursor-enabled');
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncSize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-[79] pointer-events-none w-full h-full"
      />

      {/* Outer smooth-following Spider-Sense ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[80] pointer-events-none will-change-transform"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.16s ease',
        }}
      >
        <div
          className="rounded-full transition-all duration-200 ease-out"
          style={{
            width: hovering ? 48 : 30,
            height: hovering ? 48 : 30,
            border: hovering
              ? `1.6px solid ${accentColor}`
              : '1px solid rgba(255, 255, 255, 0.28)',
            backgroundColor: hovering ? 'rgba(220, 13, 13, 0.16)' : 'transparent',
            boxShadow: hovering
              ? '0 0 22px rgba(225, 10, 10, 0.6)'
              : '0 0 10px rgba(225, 10, 10, 0.18)',
            transform: `translate(-50%, -50%) scale(${clicking ? 0.78 : 1})`,
          }}
        />
      </div>

      {/* Spider-Man Upgraded Suit Chest Spider Emblem Cursor (centered at pointer hotspot) */}
      <div
        ref={pointerRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[81] pointer-events-none will-change-transform"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.12s ease',
        }}
      >
        <svg
          viewBox="0 0 48 48"
          className="transition-transform duration-150 ease-out"
          style={{
            width: hovering ? 34 : 28,
            height: hovering ? 34 : 28,
            transform: `translate(-50%, -50%) scale(${clicking ? 0.8 : 1})`,
            filter: hovering
              ? `drop-shadow(0 0 10px ${accentColor}) drop-shadow(0 2px 6px rgba(0,0,0,0.95))`
              : 'drop-shadow(0 2px 6px rgba(0,0,0,0.9)) drop-shadow(0 0 6px rgba(225,10,10,0.45))',
          }}
        >
          {/* Left Upper Legs (Upgraded Suit angular geometric legs) */}
          <path
            d="M21 18 L15 11.5 L15.5 4.5"
            fill="none"
            stroke={spiderStroke}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 18 L15 11.5 L15.5 4.5"
            fill="none"
            stroke={spiderBodyFill}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M20.5 21 L11 16 L10.5 8.5"
            fill="none"
            stroke={spiderStroke}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 21 L11 16 L10.5 8.5"
            fill="none"
            stroke={spiderBodyFill}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Right Upper Legs */}
          <path
            d="M27 18 L33 11.5 L32.5 4.5"
            fill="none"
            stroke={spiderStroke}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27 18 L33 11.5 L32.5 4.5"
            fill="none"
            stroke={spiderBodyFill}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M27.5 21 L37 16 L37.5 8.5"
            fill="none"
            stroke={spiderStroke}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27.5 21 L37 16 L37.5 8.5"
            fill="none"
            stroke={spiderBodyFill}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Left Lower Legs */}
          <path
            d="M20.5 24 L11 28.5 L10 38.5"
            fill="none"
            stroke={spiderStroke}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.5 24 L11 28.5 L10 38.5"
            fill="none"
            stroke={spiderBodyFill}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M21 27 L14.5 33.5 L14.5 43.5"
            fill="none"
            stroke={spiderStroke}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 27 L14.5 33.5 L14.5 43.5"
            fill="none"
            stroke={spiderBodyFill}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Right Lower Legs */}
          <path
            d="M27.5 24 L37 28.5 L38 38.5"
            fill="none"
            stroke={spiderStroke}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27.5 24 L37 28.5 L38 38.5"
            fill="none"
            stroke={spiderBodyFill}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M27 27 L33.5 33.5 L33.5 43.5"
            fill="none"
            stroke={spiderStroke}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27 27 L33.5 33.5 L33.5 43.5"
            fill="none"
            stroke={spiderBodyFill}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Center Chest Spider Cephalothorax & Octagonal Abdomen */}
          <path
            d="M24 14.5 L26.6 17.8 L25.6 21.5 L27.6 25.2 L26.2 31.8 L24 35.5 L21.8 31.8 L20.4 25.2 L22.4 21.5 L21.4 17.8 Z"
            fill={spiderBodyFill}
            stroke={spiderStroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />

          {/* Tiny glowing center hotspot precision dot */}
          <circle
            cx="24"
            cy="24"
            r="1.4"
            fill={hovering ? accentColor : '#ef4444'}
          />
        </svg>
      </div>
    </>
  );
}
