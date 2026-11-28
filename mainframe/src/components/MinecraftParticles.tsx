import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  shade: string;
  life: number;
  maxLife: number;
  angle: number;
  spin: number;
}

const PALETTES = {
  quartz: ['#FFFFFF', '#F1F5F9', '#CBD5E1', '#94A3B8'],
  gold: ['#FEF08A', '#FACC15', '#EAB308', '#CA8A04'],
  redstone: ['#FCA5A5', '#EF4444', '#DC2626', '#991B1B'],
  obsidian: ['#A855F7', '#581C87', '#3B2C52', '#1E1629'],
  emerald: ['#86EFAC', '#4ADE80', '#22C55E', '#15803D'],
};

function pickPalette(target: EventTarget | null): string[] {
  if (!(target instanceof HTMLElement)) {
    return PALETTES.redstone;
  }

  const text = (target.innerText || target.textContent || '').toLowerCase();
  const closestButton = target.closest('button, a');
  const buttonText = (closestButton?.textContent || text).toLowerCase();

  if (buttonText.includes('tier 1')) return PALETTES.gold;
  if (buttonText.includes('challenge')) return PALETTES.redstone;
  if (buttonText.includes('ign:') || buttonText.includes('discord')) return PALETTES.emerald;

  if (closestButton) {
    const style = window.getComputedStyle(closestButton);
    const bg = style.backgroundColor;
    if (bg.includes('255, 255, 255')) {
      return PALETTES.quartz;
    }
    return PALETTES.obsidian;
  }

  if (target.closest('#tiers, #loadouts, #records')) {
    return PALETTES.obsidian;
  }

  return PALETTES.redstone;
}

export function MinecraftParticles({ enabled = true }: { enabled?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
    };

    syncSize();
    window.addEventListener('resize', syncSize, { passive: true });
    return () => window.removeEventListener('resize', syncSize);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const list = particlesRef.current;
      const gravity = 980;

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          list.splice(i, 1);
          continue;
        }

        p.vy += gravity * dt;
        p.vx *= Math.pow(0.25, dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.angle += p.spin * dt;

        const progress = p.life / p.maxLife;
        const alpha = progress > 0.7 ? 1 - (progress - 0.7) / 0.3 : 1;

        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.translate(Math.round(p.x), Math.round(p.y));
        ctx.rotate(p.angle);

        const half = p.size / 2;
        ctx.fillStyle = p.color;
        ctx.fillRect(-half, -half, p.size, p.size);

        // Two-tone pixel corner detail like broken Minecraft block textures
        ctx.fillStyle = p.shade;
        ctx.fillRect(-half, 0, half, half);
        ctx.restore();
      }

      if (list.length > 0) {
        rafIdRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        rafIdRef.current = null;
      }
    };

    const spawnBurst = (x: number, y: number, palette: string[]) => {
      const count = 16;
      for (let i = 0; i < count; i++) {
        const color = palette[Math.floor(Math.random() * palette.length)];
        const shade = palette[Math.floor(Math.random() * palette.length)];
        const size = 4 + Math.floor(Math.random() * 5); // 4px - 8px crisp pixel chips
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 18,
          y: y + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 320,
          vy: -110 - Math.random() * 210,
          size,
          color,
          shade,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.35,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 10,
        });
      }

      // Cap total particles so rapid clicking stays fast
      if (particlesRef.current.length > 160) {
        particlesRef.current.splice(0, particlesRef.current.length - 160);
      }

      if (rafIdRef.current === null) {
        lastTime = performance.now();
        rafIdRef.current = requestAnimationFrame(tick);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const palette = pickPalette(e.target);
      spawnBurst(e.clientX, e.clientY, palette);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [enabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none w-full h-full"
    />
  );
}
