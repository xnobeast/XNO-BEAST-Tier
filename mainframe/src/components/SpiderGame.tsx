import { useCallback, useEffect, useRef, useState } from 'react';
import type { PageId } from './PageTransition';
import { SUIT_THEMES, type SuitThemeIndex } from './SpiderManBackdrop';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

interface SpiderGameProps {
  suitIndex: SuitThemeIndex;
  onNavigate: (page: PageId) => void;
}

interface AnchorPoint {
  x: number;
  y: number;
}

interface OrbItem {
  x: number;
  y: number;
  collected: boolean;
  pulse: number;
  isGolden: boolean;
}

interface DroneHazard {
  x: number;
  baseY: number;
  y: number;
  amp: number;
  freq: number;
  phase: number;
  radius: number;
  hit: boolean;
  smashed: boolean;
}

interface Building {
  x: number;
  w: number;
  h: number;
  landable: boolean;
  windows: Array<{ rx: number; ry: number; lit: boolean }>;
}

interface WebSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

interface AfterImage {
  x: number;
  y: number;
  tilt: number;
  life: number;
  maxLife: number;
}

const BEST_SCORE_KEY = 'xno_spidey_game_best';
const LOGICAL_W = 960;
const LOGICAL_H = 500;

export function SpiderGame({ suitIndex, onNavigate }: SpiderGameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    const saved = Number(window.localStorage.getItem(BEST_SCORE_KEY) || '0');
    return Number.isFinite(saved) ? saved : 0;
  });
  const [combo, setCombo] = useState(1);
  const [hearts, setHearts] = useState(3);
  const [orbsCollected, setOrbsCollected] = useState(0);
  const [dronesSmashed, setDronesSmashed] = useState(0);
  const [peakCombo, setPeakCombo] = useState(1);
  const [zipReady, setZipReady] = useState(true);
  const [overdriveActive, setOverdriveActive] = useState(false);
  const [muted, setMuted] = useState(false);

  const gameStateRef = useRef<GameState>('TITLE_MENU');
  const mutedRef = useRef(false);
  const suitIndexRef = useRef<SuitThemeIndex>(suitIndex);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    suitIndexRef.current = suitIndex;
  }, [suitIndex]);

  const simRef = useRef({
    px: 160,
    py: 200,
    vx: 290,
    vy: -80,
    camX: 0,
    grappling: false,
    onRoof: false,
    anchor: null as AnchorPoint | null,
    ropeLen: 145,
    spinAngle: 0,
    invulnTimer: 0,
    overdriveTimer: 0,
    zipCooldown: 0,
    zipBurstTimer: 0,
    shakeTimer: 0,
    shakeIntensity: 0,
    graceTimer: 1.1,
    afterImageTimer: 0,
    score: 0,
    distanceScore: 0,
    combo: 1,
    comboTimer: 0,
    peakCombo: 1,
    orbsCollected: 0,
    dronesSmashed: 0,
    hearts: 3,
    nextAnchorX: 240,
    nextBuildingX: -60,
    nextDroneX: 700,
    anchors: [] as AnchorPoint[],
    orbs: [] as OrbItem[],
    drones: [] as DroneHazard[],
    buildings: [] as Building[],
    sparks: [] as WebSpark[],
    popups: [] as FloatingText[],
    afterImages: [] as AfterImage[],
  });

  const playTone = useCallback(
    (
      freqStart: number,
      freqEnd: number,
      duration: number,
      type: OscillatorType = 'triangle',
      gainVal = 0.08
    ) => {
      if (mutedRef.current || typeof window === 'undefined') return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          void ctx.resume();
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        const now = ctx.currentTime;
        osc.frequency.setValueAtTime(freqStart, now);
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
        gain.gain.setValueAtTime(gainVal, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration);
      } catch {
        // Ignore audio errors when blocked
      }
    },
    []
  );

  const spawnSparks = (x: number, y: number, color: string, count = 10, speedMul = 1) => {
    const s = simRef.current;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.45;
      const spd = (70 + Math.random() * 165) * speedMul;
      s.sparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0,
        maxLife: 0.3 + Math.random() * 0.25,
        color,
        size: 2.5 + Math.random() * 3,
      });
    }
  };

  const spawnPopup = (x: number, y: number, text: string, color: string) => {
    simRef.current.popups.push({
      x,
      y,
      vy: -55,
      text,
      color,
      life: 0,
      maxLife: 0.85,
    });
  };

  const findBestAnchor = (s: typeof simRef.current): AnchorPoint | null => {
    let best: AnchorPoint | null = null;
    let bestScore = Infinity;

    for (const a of s.anchors) {
      const dx = a.x - s.px;
      if (dx < -30 || dx > 360) continue;
      const dy = a.y - s.py;
      if (dy > 25) continue;
      const dist = Math.hypot(dx, dy);
      const preference = dist + (dx < 25 ? 110 : 0);
      if (preference < bestScore) {
        bestScore = preference;
        best = a;
      }
    }
    return best;
  };

  const seedWorld = useCallback(() => {
    const s = simRef.current;
    s.px = 160;
    s.py = 200;
    s.vx = 290;
    s.vy = -80;
    s.camX = 0;
    s.grappling = false;
    s.onRoof = false;
    s.anchor = null;
    s.ropeLen = 145;
    s.spinAngle = 0;
    s.invulnTimer = 0;
    s.overdriveTimer = 0;
    s.zipCooldown = 0;
    s.zipBurstTimer = 0;
    s.shakeTimer = 0;
    s.shakeIntensity = 0;
    s.graceTimer = 1.1;
    s.afterImageTimer = 0;
    s.score = 0;
    s.distanceScore = 0;
    s.combo = 1;
    s.comboTimer = 0;
    s.peakCombo = 1;
    s.orbsCollected = 0;
    s.dronesSmashed = 0;
    s.hearts = 3;
    s.anchors = [];
    s.orbs = [];
    s.drones = [];
    s.buildings = [];
    s.sparks = [];
    s.popups = [];
    s.afterImages = [];
    s.nextAnchorX = 240;
    s.nextBuildingX = -60;
    s.nextDroneX = 720;

    for (let i = 0; i < 10; i++) {
      const ax = s.nextAnchorX;
      const ay = 48 + ((i * 37) % 72);
      s.anchors.push({ x: ax, y: ay });
      s.orbs.push({
        x: ax + 95,
        y: 155 + ((i * 53) % 135),
        collected: false,
        pulse: i * 0.7,
        isGolden: i === 6,
      });
      s.nextAnchorX += 215 + ((i * 29) % 55);
    }

    // Starting safety rooftop under spawn + varied skyline
    s.buildings.push({
      x: -40,
      w: 280,
      h: 130,
      landable: true,
      windows: [
        { rx: 24, ry: 22, lit: true },
        { rx: 64, ry: 22, lit: false },
        { rx: 104, ry: 22, lit: true },
        { rx: 144, ry: 22, lit: true },
      ],
    });
    s.nextBuildingX = 264;

    while (s.nextBuildingX < LOGICAL_W + 460) {
      const w = 78 + Math.floor(Math.random() * 88);
      const h = 88 + Math.floor(Math.random() * 140);
      const landable = Math.random() > 0.35;
      const windows: Building['windows'] = [];
      for (let wy = 18; wy < h - 22; wy += 22) {
        for (let wx = 12; wx < w - 16; wx += 18) {
          windows.push({ rx: wx, ry: wy, lit: Math.random() > 0.56 });
        }
      }
      s.buildings.push({ x: s.nextBuildingX, w, h, landable, windows });
      s.nextBuildingX += w + (landable ? 36 + Math.floor(Math.random() * 58) : 14);
    }

    setScore(0);
    setCombo(1);
    setHearts(3);
    setOrbsCollected(0);
    setDronesSmashed(0);
    setPeakCombo(1);
    setZipReady(true);
    setOverdriveActive(false);
  }, []);

  const engageWeb = useCallback(() => {
    if (gameStateRef.current !== 'PLAYING') return;
    const s = simRef.current;
    if (s.grappling) return;

    s.onRoof = false;
    let best = findBestAnchor(s);
    if (!best) {
      best = { x: s.px + 145, y: Math.max(46, s.py - 140) };
      s.anchors.push(best);
    }

    s.grappling = true;
    s.anchor = best;
    s.ropeLen = Math.max(82, Math.min(245, Math.hypot(s.px - best.x, s.py - best.y)));
    spawnSparks(best.x, best.y, '#ffffff', 8);
    playTone(540, 230, 0.09, 'sawtooth', 0.05);
  }, [playTone]);

  const releaseWeb = useCallback(() => {
    const s = simRef.current;
    if (!s.grappling) return;
    s.grappling = false;
    s.anchor = null;
    if (s.vy > -130) {
      s.vy -= 70;
    }
  }, []);

  const triggerWebZip = useCallback(() => {
    if (gameStateRef.current !== 'PLAYING') return;
    const s = simRef.current;
    if (s.zipCooldown > 0) return;

    s.grappling = false;
    s.anchor = null;
    s.onRoof = false;
    s.vx = Math.max(s.vx, 455);
    s.vy = -240;
    s.zipCooldown = 2.4;
    s.zipBurstTimer = 0.48;
    setZipReady(false);

    spawnSparks(s.px, s.py, '#ffffff', 16, 1.35);
    spawnPopup(s.px, s.py - 28, 'WEB-ZIP!', '#38bdf8');
    playTone(440, 980, 0.16, 'triangle', 0.08);
  }, [playTone]);

  const startGame = useCallback(() => {
    seedWorld();
    setGameState('PLAYING');
    gameStateRef.current = 'PLAYING';
    playTone(320, 680, 0.14, 'triangle', 0.07);
  }, [playTone, seedWorld]);

  const togglePause = useCallback(() => {
    setGameState((prev) => {
      if (prev === 'PLAYING') return 'PAUSED';
      if (prev === 'PAUSED') return 'PLAYING';
      return prev;
    });
  }, []);

  // Keyboard controls: Space/ArrowUp = swing, Shift/KeyE = Web-Zip Dash, P = pause
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = (document.activeElement?.tagName || '').toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') {
        return;
      }

      if (e.code === 'Space' || e.code === 'ArrowUp') {
        if (gameStateRef.current === 'PLAYING') {
          e.preventDefault();
          if (!e.repeat) engageWeb();
        }
      } else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyE') {
        if (gameStateRef.current === 'PLAYING' && !e.repeat) {
          e.preventDefault();
          triggerWebZip();
        }
      } else if (e.code === 'KeyP') {
        if (gameStateRef.current === 'PLAYING' || gameStateRef.current === 'PAUSED') {
          togglePause();
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        if (gameStateRef.current === 'PLAYING') {
          releaseWeb();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [engageWeb, releaseWeb, togglePause, triggerWebZip]);

  useEffect(() => {
    seedWorld();
  }, [seedWorld]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const drawSpiderManSprite = (
      x: number,
      y: number,
      tilt: number,
      grappling: boolean,
      onRoof: boolean,
      alpha = 1,
      isAfterImage = false,
      zipBurst = false
    ) => {
      const activeTheme = suitIndexRef.current;
      const primarySuit = isAfterImage
        ? '#ef4444'
        : activeTheme === 1
          ? '#18181b'
          : activeTheme === 2
            ? '#b91c1c'
            : '#e11d48';
      const secondarySuit = isAfterImage
        ? '#991b1b'
        : activeTheme === 1
          ? '#f4f4f5'
          : activeTheme === 2
            ? '#facc15'
            : '#0f172a';

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(tilt);

      if (!isAfterImage) {
        ctx.shadowColor = zipBurst
          ? 'rgba(56, 189, 248, 0.9)'
          : activeTheme === 1
            ? 'rgba(255,255,255,0.5)'
            : 'rgba(239,68,68,0.75)';
        ctx.shadowBlur = zipBurst ? 22 : 14;
      }

      // Dynamic legs: running stride on roof vs tucked aerial swing
      ctx.strokeStyle = secondarySuit;
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (onRoof) {
        const stride = Math.sin(performance.now() * 0.022) * 8;
        ctx.moveTo(-2, 7);
        ctx.lineTo(-9 + stride, 20);
        ctx.moveTo(3, 7);
        ctx.lineTo(10 - stride, 20);
      } else {
        ctx.moveTo(-3, 7);
        ctx.lineTo(-12, 15);
        ctx.lineTo(-4, 21);
        ctx.moveTo(4, 7);
        ctx.lineTo(11, 14);
        ctx.lineTo(16, 19);
      }
      ctx.stroke();

      // Torso
      ctx.fillStyle = primarySuit;
      ctx.beginPath();
      ctx.ellipse(0, 1, 8.2, 10.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Extended web-shooting arm
      ctx.strokeStyle = primarySuit;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(4, -3);
      ctx.lineTo(grappling ? 15 : 12, grappling ? -14 : 3);
      ctx.stroke();

      // Mask head
      ctx.fillStyle = primarySuit;
      ctx.beginPath();
      ctx.arc(1, -11, 8.8, 0, Math.PI * 2);
      ctx.fill();

      if (!isAfterImage) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(-2, -13);
        ctx.quadraticCurveTo(2, -14.2, 4.2, -10.5);
        ctx.quadraticCurveTo(0, -9, -2, -13);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(5.2, -13);
        ctx.quadraticCurveTo(8.2, -14.2, 9.2, -10.5);
        ctx.quadraticCurveTo(6.2, -9, 5.2, -13);
        ctx.fill();
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.045);
      lastTime = now;
      const s = simRef.current;

      if (gameStateRef.current === 'PLAYING') {
        const gravity = 810;

        if (s.graceTimer > 0) s.graceTimer = Math.max(0, s.graceTimer - dt);
        if (s.invulnTimer > 0) s.invulnTimer = Math.max(0, s.invulnTimer - dt);
        if (s.shakeTimer > 0) s.shakeTimer = Math.max(0, s.shakeTimer - dt);
        if (s.zipBurstTimer > 0) s.zipBurstTimer = Math.max(0, s.zipBurstTimer - dt);

        if (s.zipCooldown > 0) {
          s.zipCooldown = Math.max(0, s.zipCooldown - dt);
          if (s.zipCooldown === 0) setZipReady(true);
        }

        if (s.overdriveTimer > 0) {
          s.overdriveTimer = Math.max(0, s.overdriveTimer - dt);
          if (s.overdriveTimer === 0) setOverdriveActive(false);
        }

        if (s.comboTimer > 0) {
          s.comboTimer -= dt;
          if (s.comboTimer <= 0 && s.combo > 1) {
            s.combo = 1;
            setCombo(1);
          }
        }

        const prevY = s.py;

        if (s.grappling && s.anchor) {
          s.onRoof = false;
          s.vy += gravity * dt;
          s.vx += 145 * dt;

          s.px += s.vx * dt;
          s.py += s.vy * dt;

          const dx = s.px - s.anchor.x;
          const dy = s.py - s.anchor.y;
          const dist = Math.hypot(dx, dy) || 1;

          if (dist > s.ropeLen) {
            const nx = dx / dist;
            const ny = dy / dist;
            s.px = s.anchor.x + nx * s.ropeLen;
            s.py = s.anchor.y + ny * s.ropeLen;

            const radialVel = s.vx * nx + s.vy * ny;
            if (radialVel > 0) {
              s.vx -= radialVel * nx;
              s.vy -= radialVel * ny;
            }
          }

          s.vx = Math.max(210, Math.min(485, s.vx));
          s.spinAngle = 0;
        } else {
          // Slight grace float right at game start before falling
          const effectiveGrav = s.graceTimer > 0 ? gravity * 0.45 : gravity;
          s.vy += effectiveGrav * dt;
          s.vx = Math.max(215, Math.min(475, s.vx * (s.zipBurstTimer > 0 ? 1 : 1)));
          if (s.zipBurstTimer <= 0 && s.vx > 360) {
            s.vx -= 85 * dt;
          }
          s.px += s.vx * dt;
          s.py += s.vy * dt;
          if (!s.onRoof) {
            s.spinAngle += dt * 7.8;
          }
        }

        // Rooftop parkour landing check (when falling downward onto a landable rooftop)
        s.onRoof = false;
        if (!s.grappling && s.vy >= 0) {
          for (const b of s.buildings) {
            if (!b.landable) continue;
            const roofY = LOGICAL_H - b.h;
            const footPrev = prevY + 21;
            const footCurr = s.py + 21;
            if (s.px >= b.x - 8 && s.px <= b.x + b.w + 8 && footPrev <= roofY + 14 && footCurr >= roofY) {
              s.py = roofY - 21;
              s.vy = 0;
              s.onRoof = true;
              s.spinAngle = 0;
              // Auto-vault spark at roof edge
              if (s.px >= b.x + b.w - 14) {
                s.vy = -265;
                s.onRoof = false;
                spawnSparks(s.px, roofY, '#f87171', 6, 0.7);
              }
              break;
            }
          }
        }

        if (s.py < 24) {
          s.py = 24;
          if (s.vy < 0) s.vy = 0;
        }

        s.camX = s.px - 220;

        // Spider-Verse speed afterimages
        if (s.vx > 340 || s.zipBurstTimer > 0 || s.overdriveTimer > 0) {
          s.afterImageTimer -= dt;
          if (s.afterImageTimer <= 0) {
            s.afterImageTimer = 0.045;
            const curTilt = s.grappling ? Math.atan2(s.vy, s.vx) * 0.45 : s.spinAngle;
            s.afterImages.push({
              x: s.px,
              y: s.py,
              tilt: curTilt,
              life: 0,
              maxLife: 0.22,
            });
          }
        }

        // Distance score
        const newDistScore = Math.floor((s.px - 160) / 14);
        if (newDistScore > s.distanceScore) {
          const diff = newDistScore - s.distanceScore;
          s.distanceScore = newDistScore;
          s.score += diff;
          setScore(s.score);
        }

        // Procedural generation
        while (s.nextAnchorX < s.camX + LOGICAL_W + 440) {
          const ax = s.nextAnchorX;
          const ay = 42 + Math.random() * 82;
          s.anchors.push({ x: ax, y: ay });

          const isGolden = Math.random() < 0.14;
          s.orbs.push({
            x: ax + 85 + Math.random() * 65,
            y: 120 + Math.random() * 195,
            collected: false,
            pulse: Math.random() * Math.PI * 2,
            isGolden,
          });
          const speedGap = Math.min(55, s.distanceScore * 0.035);
          s.nextAnchorX += 205 + Math.random() * 75 + speedGap * 0.25;
        }

        while (s.nextDroneX < s.camX + LOGICAL_W + 440) {
          const baseY = 125 + Math.random() * 215;
          s.drones.push({
            x: s.nextDroneX,
            baseY,
            y: baseY,
            amp: 20 + Math.random() * 38,
            freq: 2.2 + Math.random() * 1.9,
            phase: Math.random() * Math.PI * 2,
            radius: 15,
            hit: false,
            smashed: false,
          });
          const difficultyGap = Math.max(240, 420 - s.distanceScore * 0.15);
          s.nextDroneX += difficultyGap + Math.random() * 150;
        }

        while (s.nextBuildingX < s.camX + LOGICAL_W + 360) {
          const w = 78 + Math.floor(Math.random() * 92);
          const h = 88 + Math.floor(Math.random() * 145);
          const landable = Math.random() > 0.35;
          const windows: Building['windows'] = [];
          for (let wy = 18; wy < h - 22; wy += 22) {
            for (let wx = 12; wx < w - 16; wx += 18) {
              windows.push({ rx: wx, ry: wy, lit: Math.random() > 0.58 });
            }
          }
          s.buildings.push({ x: s.nextBuildingX, w, h, landable, windows });
          s.nextBuildingX += w + (landable ? 36 + Math.floor(Math.random() * 62) : 14);
        }

        s.anchors = s.anchors.filter((a) => a.x > s.camX - 240);
        s.orbs = s.orbs.filter((o) => !o.collected && o.x > s.camX - 120);
        s.drones = s.drones.filter((d) => !d.smashed && d.x > s.camX - 120);
        s.buildings = s.buildings.filter((b) => b.x + b.w > s.camX - 200);

        // Orbs (with Overdrive magnetic pull)
        for (const o of s.orbs) {
          o.pulse += dt * 4.5;
          if (!o.collected && s.overdriveTimer > 0) {
            const dx = s.px - o.x;
            const dy = s.py - o.y;
            const d = Math.hypot(dx, dy);
            if (d < 230 && d > 1) {
              o.x += (dx / d) * 460 * dt;
              o.y += (dy / d) * 460 * dt;
            }
          }
          if (!o.collected && Math.hypot(s.px - o.x, s.py - o.y) < 32) {
            o.collected = true;
            if (o.isGolden) {
              const gained = 250 * s.combo;
              s.score += gained;
              s.overdriveTimer = 5.0;
              s.zipCooldown = 0;
              setZipReady(true);
              setOverdriveActive(true);
              spawnSparks(o.x, o.y, '#facc15', 18, 1.3);
              spawnPopup(o.x, o.y - 16, `OVERDRIVE +${gained}`, '#facc15');
              playTone(620, 1240, 0.22, 'triangle', 0.09);
            } else {
              const gained = 100 * s.combo;
              s.score += gained;
              spawnSparks(o.x, o.y, '#ef4444', 12);
              spawnPopup(o.x, o.y - 14, `+${gained}${s.combo > 1 ? ` x${s.combo}` : ''}`, '#ffffff');
              playTone(520 + s.combo * 70, 920 + s.combo * 85, 0.12, 'sine', 0.08);
            }

            s.orbsCollected += 1;
            s.combo = Math.min(8, s.combo + 1);
            s.comboTimer = 3.4;
            if (s.combo > s.peakCombo) {
              s.peakCombo = s.combo;
              setPeakCombo(s.peakCombo);
            }
            setScore(s.score);
            setCombo(s.combo);
            setOrbsCollected(s.orbsCollected);
          }
        }

        // Drones: smash through if Web-Zipping or in Golden Overdrive; otherwise take damage
        for (const d of s.drones) {
          d.y = d.baseY + Math.sin((now / 1000) * d.freq + d.phase) * d.amp;
          if (!d.hit && !d.smashed && Math.hypot(s.px - d.x, s.py - d.y) < d.radius + 16) {
            if (s.zipBurstTimer > 0 || s.overdriveTimer > 0) {
              d.smashed = true;
              const smashPts = 250 * s.combo;
              s.score += smashPts;
              s.dronesSmashed += 1;
              s.shakeTimer = 0.18;
              s.shakeIntensity = 5;
              setScore(s.score);
              setDronesSmashed(s.dronesSmashed);
              spawnSparks(d.x, d.y, '#38bdf8', 20, 1.4);
              spawnPopup(d.x, d.y - 16, `SMASH +${smashPts}`, '#38bdf8');
              playTone(300, 760, 0.14, 'square', 0.07);
            } else if (s.invulnTimer <= 0) {
              d.hit = true;
              s.hearts -= 1;
              s.combo = 1;
              s.invulnTimer = 1.25;
              s.shakeTimer = 0.28;
              s.shakeIntensity = 8;
              s.vy = -190;
              setHearts(s.hearts);
              setCombo(1);
              spawnSparks(d.x, d.y, '#f97316', 18, 1.25);
              spawnPopup(s.px, s.py - 20, 'HIT!', '#ef4444');
              playTone(190, 65, 0.22, 'sawtooth', 0.1);

              if (s.hearts <= 0) {
                s.grappling = false;
                setGameState('GAME_OVER');
                gameStateRef.current = 'GAME_OVER';
                setBestScore((prev) => {
                  const next = Math.max(prev, s.score);
                  window.localStorage.setItem(BEST_SCORE_KEY, String(next));
                  return next;
                });
              }
            }
          }
        }

        // Abyss fall -> Game Over
        if (s.py > LOGICAL_H + 22) {
          s.grappling = false;
          s.hearts = 0;
          setHearts(0);
          setGameState('GAME_OVER');
          gameStateRef.current = 'GAME_OVER';
          playTone(220, 55, 0.3, 'sawtooth', 0.1);
          setBestScore((prev) => {
            const next = Math.max(prev, s.score);
            window.localStorage.setItem(BEST_SCORE_KEY, String(next));
            return next;
          });
        }
      }

      // Sparks, popups & afterimages update
      for (let i = s.sparks.length - 1; i >= 0; i--) {
        const sp = s.sparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          s.sparks.splice(i, 1);
          continue;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
      }

      for (let i = s.popups.length - 1; i >= 0; i--) {
        const p = s.popups[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          s.popups.splice(i, 1);
          continue;
        }
        p.y += p.vy * dt;
      }

      for (let i = s.afterImages.length - 1; i >= 0; i--) {
        const ai = s.afterImages[i];
        ai.life += dt;
        if (ai.life >= ai.maxLife) {
          s.afterImages.splice(i, 1);
        }
      }

      // Draw frame
      ctx.save();
      if (s.shakeTimer > 0) {
        const sx = (Math.random() - 0.5) * s.shakeIntensity * 2;
        const sy = (Math.random() - 0.5) * s.shakeIntensity * 2;
        ctx.translate(sx, sy);
      }

      ctx.clearRect(-20, -20, LOGICAL_W + 40, LOGICAL_H + 40);

      // Deep crimson night sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      skyGrad.addColorStop(0, '#07050b');
      skyGrad.addColorStop(0.55, '#1b060d');
      skyGrad.addColorStop(1, '#08050a');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      // Spidermania Red Sun backdrop
      const activeSuit = SUIT_THEMES[suitIndexRef.current];
      const sunGrad = ctx.createRadialGradient(LOGICAL_W * 0.5, 165, 10, LOGICAL_W * 0.5, 165, 200);
      if (suitIndexRef.current === 1) {
        sunGrad.addColorStop(0, 'rgba(228,228,231,0.34)');
        sunGrad.addColorStop(0.55, 'rgba(63,63,70,0.14)');
      } else if (suitIndexRef.current === 2) {
        sunGrad.addColorStop(0, 'rgba(250,204,21,0.38)');
        sunGrad.addColorStop(0.55, 'rgba(185,28,28,0.22)');
      } else {
        sunGrad.addColorStop(0, 'rgba(239,68,68,0.48)');
        sunGrad.addColorStop(0.55, 'rgba(153,27,27,0.22)');
      }
      sunGrad.addColorStop(1, 'rgba(5,5,8,0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(LOGICAL_W * 0.5, 165, 200, 0, Math.PI * 2);
      ctx.fill();

      // Parallax skyscrapers + rooftop landing ledges
      for (const b of s.buildings) {
        const bx = b.landable ? b.x - s.camX : b.x - s.camX * 0.55;
        if (bx + b.w < -40 || bx > LOGICAL_W + 40) continue;
        const by = LOGICAL_H - b.h;
        ctx.fillStyle = b.landable ? '#120b18' : '#0b0710';
        ctx.fillRect(bx, by, b.w, b.h);
        ctx.strokeStyle = b.landable ? 'rgba(239, 68, 68, 0.34)' : 'rgba(220, 38, 38, 0.12)';
        ctx.lineWidth = b.landable ? 1.5 : 1;
        ctx.strokeRect(bx, by, b.w, b.h);

        if (b.landable) {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.72)';
          ctx.fillRect(bx, by, b.w, 3);
        }

        for (const win of b.windows) {
          ctx.fillStyle = win.lit ? 'rgba(239, 68, 68, 0.25)' : 'rgba(255, 255, 255, 0.035)';
          ctx.fillRect(bx + win.rx, by + win.ry, 7, 10);
        }
      }

      // Abyss fog
      const fogGrad = ctx.createLinearGradient(0, LOGICAL_H - 56, 0, LOGICAL_H);
      fogGrad.addColorStop(0, 'rgba(185, 28, 28, 0)');
      fogGrad.addColorStop(1, 'rgba(185, 28, 28, 0.34)');
      ctx.fillStyle = fogGrad;
      ctx.fillRect(0, LOGICAL_H - 56, LOGICAL_W, 56);

      // Highlight next auto-target anchor cleanly
      const previewAnchor = !s.grappling && gameStateRef.current === 'PLAYING' ? findBestAnchor(s) : null;

      for (const a of s.anchors) {
        const ax = a.x - s.camX;
        if (ax < -30 || ax > LOGICAL_W + 30) continue;
        const isCurrent = s.grappling && s.anchor === a;
        const isNext = previewAnchor === a;

        if (isNext) {
          ctx.save();
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.setLineDash([4, 4]);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(s.px - s.camX + 4, s.py - 8);
          ctx.lineTo(ax, a.y);
          ctx.stroke();
          ctx.restore();
        }

        ctx.strokeStyle = isCurrent ? '#ffffff' : isNext ? '#facc15' : 'rgba(239, 68, 68, 0.45)';
        ctx.lineWidth = isCurrent || isNext ? 2 : 1.3;
        ctx.beginPath();
        ctx.arc(ax, a.y, isCurrent || isNext ? 9 : 6, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = isCurrent ? '#ef4444' : isNext ? '#facc15' : 'rgba(255,255,255,0.6)';
        ctx.beginPath();
        ctx.arc(ax, a.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Taut web line
      const spScreenX = s.px - s.camX;
      if (s.grappling && s.anchor) {
        const ax = s.anchor.x - s.camX;
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
        ctx.lineWidth = 2.3;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.85)';
        ctx.shadowBlur = 9;
        ctx.beginPath();
        ctx.moveTo(spScreenX + 5, s.py - 8);
        ctx.lineTo(ax, s.anchor.y);
        ctx.stroke();
        ctx.restore();
      }

      // Spider Orbs & Golden Overdrive Orbs
      for (const o of s.orbs) {
        if (o.collected) continue;
        const ox = o.x - s.camX;
        if (ox < -30 || ox > LOGICAL_W + 30) continue;
        const r = (o.isGolden ? 12.5 : 10) + Math.sin(o.pulse) * 1.6;

        ctx.save();
        ctx.fillStyle = o.isGolden ? '#eab308' : activeSuit.badgeColor;
        ctx.strokeStyle = o.isGolden ? '#fef08a' : '#ffffff';
        ctx.lineWidth = o.isGolden ? 2.2 : 1.6;
        ctx.shadowColor = o.isGolden ? 'rgba(250, 204, 21, 0.95)' : 'rgba(239, 68, 68, 0.85)';
        ctx.shadowBlur = o.isGolden ? 18 : 12;
        ctx.beginPath();
        ctx.arc(ox, o.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(ox - 3.2, o.y, 2.2, 1.3, -0.3, 0, Math.PI * 2);
        ctx.ellipse(ox + 3.2, o.y, 2.2, 1.3, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Hunter Drones
      for (const d of s.drones) {
        if (d.hit || d.smashed) continue;
        const dx = d.x - s.camX;
        if (dx < -40 || dx > LOGICAL_W + 40) continue;

        ctx.save();
        ctx.translate(dx, d.y);
        // Subtle danger sweep aura
        ctx.fillStyle = 'rgba(249, 115, 22, 0.14)';
        ctx.beginPath();
        ctx.arc(0, 0, 23, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#18181b';
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 2;
        ctx.shadowColor = 'rgba(249, 115, 22, 0.8)';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(15, 0);
        ctx.lineTo(0, 14);
        ctx.lineTo(-15, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Afterimages
      for (const ai of s.afterImages) {
        const alpha = (1 - ai.life / ai.maxLife) * 0.36;
        drawSpiderManSprite(ai.x - s.camX, ai.y, ai.tilt, false, false, alpha, true, false);
      }

      // Sparks
      for (const sp of s.sparks) {
        const sx = sp.x - s.camX;
        const alpha = 1 - sp.life / sp.maxLife;
        ctx.fillStyle = sp.color;
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillRect(sx - sp.size / 2, sp.y - sp.size / 2, sp.size, sp.size);
        ctx.globalAlpha = 1;
      }

      // Spider-Sense Danger Zig-Zag when falling dangerously low
      if (s.py > LOGICAL_H - 95 && gameStateRef.current === 'PLAYING') {
        ctx.save();
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(spScreenX - 18, s.py - 22);
        ctx.lineTo(spScreenX - 10, s.py - 30);
        ctx.lineTo(spScreenX - 3, s.py - 23);
        ctx.moveTo(spScreenX + 18, s.py - 22);
        ctx.lineTo(spScreenX + 10, s.py - 30);
        ctx.lineTo(spScreenX + 3, s.py - 23);
        ctx.stroke();
        ctx.restore();
      }

      // Main Spider-Man Sprite
      const blinkHide = s.invulnTimer > 0 && Math.floor(s.invulnTimer * 16) % 2 === 0;
      if (!blinkHide) {
        const mainTilt = s.grappling ? Math.atan2(s.vy, s.vx) * 0.45 : s.onRoof ? 0.14 : s.spinAngle;
        drawSpiderManSprite(
          spScreenX,
          s.py,
          mainTilt,
          s.grappling,
          s.onRoof,
          1,
          false,
          s.zipBurstTimer > 0 || s.overdriveTimer > 0
        );
      }

      // Floating Score / Combo Popups
      for (const p of s.popups) {
        const px = p.x - s.camX;
        const alpha = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.font = "bold 14px 'Anton', Impact, sans-serif";
        ctx.fillStyle = p.color;
        ctx.textAlign = 'center';
        ctx.shadowColor = 'rgba(0,0,0,0.9)';
        ctx.shadowBlur = 4;
        ctx.fillText(p.text, px, p.y);
        ctx.restore();
      }

      ctx.restore();

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playTone]);

  return (
    <section
      id="game"
      className="page-enter relative z-[2] min-h-screen bg-[#07050c] text-white pt-24 pb-20 px-5 sm:px-8 md:px-12 pr-16 sm:pr-24 flex flex-col justify-center"
    >
      <div className="max-w-5xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/15">
          <div>
            <p
              className="uppercase tracking-[0.16em] text-red-500 text-[14px] mb-2"
              style={{ fontFamily: "'Anton', Impact, sans-serif" }}
            >
              03. Mini-Game · Web-Slinger Run
            </p>
            <h2
              className="uppercase text-white leading-none"
              style={{
                fontFamily: "'Anton', Impact, sans-serif",
                fontSize: 'clamp(34px, 5vw, 56px)',
              }}
            >
              Swing Across The Skyline
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('kits')}
              className="px-4 py-2 rounded-full border border-white/25 hover:border-white text-white/80 hover:text-white text-[12px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              ↑ 02 Kits
            </button>
            <button
              type="button"
              onClick={() => onNavigate('duel')}
              className="px-4 py-2 rounded-full border border-red-500/80 bg-red-600/85 hover:bg-red-500 text-white text-[12px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              04 Direct Duel ↓
            </button>
          </div>
        </div>

        {/* Arcade Frame */}
        <div className="mt-8 rounded-2xl border border-red-500/35 bg-[#0a0710] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
          {/* Compact Top Game HUD */}
          <div className="px-4 sm:px-6 py-3 bg-black/75 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-[13px]">
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 tabular-nums">
              <span>
                Score: <strong className="text-white">{score}</strong>
              </span>
              <span className="text-white/70">
                Best: <strong className="text-red-400">{bestScore}</strong>
              </span>
              <span className="text-white/70">
                Combo: <strong className="text-amber-400">x{combo}</strong>
              </span>
              <span className="text-white/85 flex items-center gap-1.5">
                <span>HP:</span>
                <span className="tracking-widest text-red-500" aria-label={`${hearts} of 3 hearts remaining`}>
                  {'♥'.repeat(Math.max(0, hearts))}
                  <span className="text-white/25">{'♥'.repeat(Math.max(0, 3 - hearts))}</span>
                </span>
              </span>
              <span className={zipReady ? 'text-sky-400 font-medium' : 'text-white/40'}>
                {zipReady ? 'Web-Zip Ready (Shift)' : 'Recharging...'}
              </span>
              {overdriveActive && (
                <span className="text-amber-300 font-semibold uppercase tracking-wider">
                  Overdrive!
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {gameState === 'PLAYING' && (
                <button
                  type="button"
                  onClick={triggerWebZip}
                  disabled={!zipReady}
                  className={`px-3 py-1 rounded-full border text-[12px] uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                    zipReady
                      ? 'border-sky-400/70 bg-sky-500/20 hover:bg-sky-500/35 text-sky-300 cursor-pointer'
                      : 'border-white/10 text-white/30 cursor-not-allowed'
                  }`}
                >
                  Web-Zip
                </button>
              )}
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="px-3 py-1 rounded-full border border-white/20 hover:border-white/60 text-white/75 hover:text-white text-[12px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {muted ? 'Sound Off' : 'Sound On'}
              </button>
              {(gameState === 'PLAYING' || gameState === 'PAUSED') && (
                <button
                  type="button"
                  onClick={togglePause}
                  className="px-3 py-1 rounded-full border border-red-500/60 hover:bg-red-600 text-red-300 hover:text-white text-[12px] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {gameState === 'PAUSED' ? 'Resume' : 'Pause'}
                </button>
              )}
            </div>
          </div>

          {/* Interactive Game Stage */}
          <div className="relative w-full aspect-[960/500] select-none overflow-hidden bg-[#07050b]">
            <canvas
              ref={canvasRef}
              width={LOGICAL_W}
              height={LOGICAL_H}
              onContextMenu={(e) => {
                if (gameState === 'PLAYING') {
                  e.preventDefault();
                  triggerWebZip();
                }
              }}
              onPointerDown={(e) => {
                if (gameState === 'PLAYING') {
                  if (e.button === 2) {
                    triggerWebZip();
                    return;
                  }
                  try {
                    e.currentTarget.setPointerCapture(e.pointerId);
                  } catch {
                    // Ignore capture errors
                  }
                  engageWeb();
                }
              }}
              onPointerUp={() => {
                if (gameState === 'PLAYING') {
                  releaseWeb();
                }
              }}
              onPointerCancel={() => {
                if (gameState === 'PLAYING') {
                  releaseWeb();
                }
              }}
              className="w-full h-full block touch-none"
            />

            {/* Title Menu Overlay */}
            {gameState === 'TITLE_MENU' && (
              <div className="absolute inset-0 bg-black/72 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
                <p className="text-[12px] uppercase tracking-[0.2em] text-red-400 mb-2">
                  Skyline Pendulum Arcade
                </p>
                <h3
                  className="uppercase text-white leading-none mb-3"
                  style={{
                    fontFamily: "'Anton', Impact, sans-serif",
                    fontSize: 'clamp(32px, 5vw, 52px)',
                  }}
                >
                  Web-Slinger Run
                </h3>
                <p className="text-[14px] sm:text-[15px] text-white/75 max-w-lg mb-6 leading-relaxed">
                  Hold Click, Touch, or Spacebar to grapple golden target anchors and swing. Press Shift / Right-Click for Web-Zip Dash to smash Hunter Drones, land on crimson rooftops, and grab Golden Overdrive Orbs.
                </p>
                <button
                  type="button"
                  onClick={startGame}
                  className="px-7 py-3 rounded-full bg-red-600 hover:bg-red-500 border border-red-400 text-white uppercase tracking-wider text-[16px] shadow-[0_0_28px_rgba(220,38,38,0.5)] transition-all cursor-pointer whitespace-nowrap shrink-0"
                  style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                >
                  Start Game
                </button>
              </div>
            )}

            {/* Pause Overlay */}
            {gameState === 'PAUSED' && (
              <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
                <h3
                  className="uppercase text-white text-[36px] leading-none mb-4"
                  style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                >
                  Game Paused
                </h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={togglePause}
                    className="px-6 py-2.5 rounded-full bg-red-600 hover:bg-red-500 text-white uppercase tracking-wider text-[14px] cursor-pointer whitespace-nowrap shrink-0"
                    style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                  >
                    Resume
                  </button>
                  <button
                    type="button"
                    onClick={startGame}
                    className="px-5 py-2.5 rounded-full border border-white/25 hover:border-white text-white/80 hover:text-white uppercase tracking-wider text-[13px] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Restart
                  </button>
                </div>
              </div>
            )}

            {/* Game Over Overlay */}
            {gameState === 'GAME_OVER' && (
              <div className="absolute inset-0 bg-black/78 backdrop-blur-[3px] flex flex-col items-center justify-center p-6 text-center">
                <p className="text-[12px] uppercase tracking-[0.2em] text-red-400 mb-1">
                  Run Ended
                </p>
                <h3
                  className="uppercase text-white leading-none mb-4"
                  style={{
                    fontFamily: "'Anton', Impact, sans-serif",
                    fontSize: 'clamp(32px, 5vw, 48px)',
                  }}
                >
                  Score: {score}
                </h3>
                <div className="flex flex-wrap items-center justify-center gap-4 text-[13px] text-white/75 mb-6 tabular-nums">
                  <span>Best: {bestScore}</span>
                  <span aria-hidden="true">·</span>
                  <span>Orbs: {orbsCollected}</span>
                  <span aria-hidden="true">·</span>
                  <span>Drones Smashed: {dronesSmashed}</span>
                  <span aria-hidden="true">·</span>
                  <span>Peak Combo: x{peakCombo}</span>
                </div>
                <button
                  type="button"
                  onClick={startGame}
                  className="px-7 py-2.5 rounded-full bg-red-600 hover:bg-red-500 border border-red-400 text-white uppercase tracking-wider text-[15px] shadow-[0_0_24px_rgba(220,38,38,0.45)] transition-all cursor-pointer whitespace-nowrap shrink-0"
                  style={{ fontFamily: "'Anton', Impact, sans-serif" }}
                >
                  Play Again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
