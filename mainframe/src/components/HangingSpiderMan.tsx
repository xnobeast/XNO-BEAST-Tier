import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const SPIDERMAN_SRC = '/assets/aistudio/image_53c361c4.png';
const SWING_DURATION_MS = 5200;

interface ProcessedSpiderMan {
  url: string;
  anchorPercent: number;
}

interface RestMetrics {
  restX: number;
  restY: number;
  restWidth: number;
  restHeight: number;
  vw: number;
  vh: number;
}

interface KeyPoint {
  t: number;
  px: number;
  py: number;
  ax: number;
  scale: number;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function catmullRom(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

function sampleKeyPoints(points: KeyPoint[], t: number) {
  if (t <= 0) {
    const p = points[0];
    return { px: p.px, py: p.py, ax: p.ax, scale: p.scale };
  }
  if (t >= 1) {
    const p = points[points.length - 1];
    return { px: p.px, py: p.py, ax: p.ax, scale: p.scale };
  }

  let seg = 0;
  for (let i = 0; i < points.length - 1; i++) {
    if (t >= points[i].t && t <= points[i + 1].t) {
      seg = i;
      break;
    }
  }

  const p1 = points[seg];
  const p2 = points[seg + 1];
  const p0 = points[Math.max(0, seg - 1)];
  const p3 = points[Math.min(points.length - 1, seg + 2)];
  const localT = (t - p1.t) / Math.max(0.0001, p2.t - p1.t);

  return {
    px: catmullRom(p0.px, p1.px, p2.px, p3.px, localT),
    py: Math.max(4, catmullRom(p0.py, p1.py, p2.py, p3.py, localT)),
    ax: catmullRom(p0.ax, p1.ax, p2.ax, p3.ax, localT),
    scale: Math.max(0.95, catmullRom(p0.scale, p1.scale, p2.scale, p3.scale, localT)),
  };
}

function processSpiderManCutout(img: HTMLImageElement): ProcessedSpiderMan {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  if (!w || !h) return { url: SPIDERMAN_SRC, anchorPercent: 48 };

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return { url: SPIDERMAN_SRC, anchorPercent: 48 };

  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  // 1. Erase screenshot overlay icons in top-left and bottom-right corners
  const tlMaxX = Math.floor(w * 0.14);
  const tlMaxY = Math.floor(h * 0.12);
  for (let y = 0; y < tlMaxY; y++) {
    for (let x = 0; x < tlMaxX; x++) {
      data[(y * w + x) * 4 + 3] = 0;
    }
  }

  const brMinX = Math.floor(w * 0.855);
  const brMinY = Math.floor(h * 0.79);
  for (let y = brMinY; y < h; y++) {
    for (let x = brMinX; x < w; x++) {
      data[(y * w + x) * 4 + 3] = 0;
    }
  }

  // 2. BFS flood fill from borders + enclosed background pockets (preserving white eyes)
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const isBgWhite = (p: number) => {
    const idx = p * 4;
    if (data[idx + 3] === 0) return true;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    return min > 212 && max - min < 30;
  };

  const pushIfBg = (x: number, y: number) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const p = y * w + x;
    if (visited[p]) return;
    if (isBgWhite(p)) {
      visited[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < w; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    pushIfBg(0, y);
    pushIfBg(w - 1, y);
  }

  const pocketSeeds: Array<[number, number]> = [
    [Math.round(w * 0.397), Math.round(h * 0.304)],
    [Math.round(w * 0.559), Math.round(h * 0.311)],
    [Math.round(w * 0.621), Math.round(h * 0.825)],
  ];
  for (const [sx, sy] of pocketSeeds) {
    pushIfBg(sx, sy);
  }

  while (head < tail) {
    const p = queue[head++];
    data[p * 4 + 3] = 0;

    const x = p % w;
    const y = (p - x) / w;

    if (x > 0) pushIfBg(x - 1, y);
    if (x < w - 1) pushIfBg(x + 1, y);
    if (y > 0) pushIfBg(x, y - 1);
    if (y < h - 1) pushIfBg(x, y + 1);
  }

  let webSumX = 0;
  let webCount = 0;
  for (let y = 0; y < Math.min(8, h); y++) {
    for (let x = Math.floor(w * 0.35); x < Math.floor(w * 0.65); x++) {
      if (data[(y * w + x) * 4 + 3] > 0) {
        webSumX += x;
        webCount++;
      }
    }
  }
  const webCenterX = webCount > 0 ? webSumX / webCount : w * 0.479;

  // 3. De-halo anti-aliased neutral gray borders around transparent regions
  const edgeRing1 = new Uint8Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (data[p * 4 + 3] === 0) continue;
      if (
        data[(p - 1) * 4 + 3] === 0 ||
        data[(p + 1) * 4 + 3] === 0 ||
        data[(p - w) * 4 + 3] === 0 ||
        data[(p + w) * 4 + 3] === 0
      ) {
        edgeRing1[p] = 1;
      }
    }
  }

  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      const idx = p * 4;
      if (data[idx + 3] === 0) continue;

      const isTopWeb = y < Math.round(h * 0.085) && Math.abs(x - webCenterX) < 10;
      if (isTopWeb) continue;

      const isRing1 = edgeRing1[p] === 1;
      const isRing2 =
        !isRing1 &&
        (edgeRing1[p - 1] === 1 ||
          edgeRing1[p + 1] === 1 ||
          edgeRing1[p - w] === 1 ||
          edgeRing1[p + w] === 1);

      if (!isRing1 && !isRing2) continue;

      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const chroma = max - min;
      const lum = (r + g + b) / 3;

      if (chroma < 34) {
        if (isRing1 && lum > 85) {
          data[idx] = 15;
          data[idx + 1] = 15;
          data[idx + 2] = 19;
          data[idx + 3] = Math.max(0, Math.min(255, Math.round((232 - lum) * 1.6)));
        } else if (isRing2 && lum > 155) {
          data[idx] = 18;
          data[idx + 1] = 18;
          data[idx + 2] = 22;
          data[idx + 3] = Math.max(110, Math.min(255, Math.round((250 - lum) * 2.2)));
        }
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);

  // 4. Compute tight bounding box and crop padding
  let minX = w;
  const minY = 0;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  const padX = 4;
  const padBottom = 4;
  const cropX = Math.max(0, minX - padX);
  const cropW = Math.min(w - cropX, maxX - cropX + 1 + padX);
  const cropH = Math.min(h - minY, maxY - minY + 1 + padBottom);

  const cropped = document.createElement('canvas');
  cropped.width = cropW;
  cropped.height = cropH;
  const cCtx = cropped.getContext('2d');
  if (!cCtx) {
    return { url: canvas.toDataURL('image/png'), anchorPercent: (webCenterX / w) * 100 };
  }

  cCtx.drawImage(canvas, cropX, minY, cropW, cropH, 0, 0, cropW, cropH);
  const anchorPercent = ((webCenterX - cropX) / cropW) * 100;

  return {
    url: cropped.toDataURL('image/png'),
    anchorPercent: Number(anchorPercent.toFixed(2)),
  };
}

export function HangingSpiderMan() {
  const [cutout, setCutout] = useState<ProcessedSpiderMan | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const restImgGuideRef = useRef<HTMLImageElement>(null);

  const spideyBtnRef = useRef<HTMLButtonElement>(null);
  const spideyImgRef = useRef<HTMLImageElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const webAnchorRef = useRef<SVGGElement>(null);
  const webBorderRef = useRef<SVGLineElement>(null);
  const webCoreRef = useRef<SVGLineElement>(null);

  const metricsRef = useRef<RestMetrics | null>(null);
  const hoveredRef = useRef(false);
  const hoverLevelRef = useRef(0);
  const swingStateRef = useRef<{
    active: boolean;
    startTime: number;
    keyPoints: KeyPoint[];
  }>({
    active: false,
    startTime: 0,
    keyPoints: [],
  });
  const idleOriginTimeRef = useRef<number>(performance.now());

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = SPIDERMAN_SRC;
    img.onload = () => {
      if (!active) return;
      try {
        setCutout(processSpiderManCutout(img));
      } catch {
        setCutout({ url: SPIDERMAN_SRC, anchorPercent: 48 });
      }
    };
    return () => {
      active = false;
    };
  }, []);

  useLayoutEffect(() => {
    if (!cutout) return;

    const placeInitially = () => {
      const stageEl = stageRef.current;
      const guideEl = restImgGuideRef.current;
      const btn = spideyBtnRef.current;
      const img = spideyImgRef.current;
      const anchorGroup = webAnchorRef.current;
      const webBorder = webBorderRef.current;
      const webCore = webCoreRef.current;
      if (!stageEl || !guideEl) return;

      const stageRect = stageEl.getBoundingClientRect();
      const guideRect = guideEl.getBoundingClientRect();
      if (!stageRect.width || !guideRect.width) return;

      const m: RestMetrics = {
        restX:
          guideRect.left -
          stageRect.left +
          guideRect.width * (cutout.anchorPercent / 100),
        restY: Math.max(4, guideRect.top - stageRect.top),
        restWidth: guideRect.width,
        restHeight: guideRect.height,
        vw: stageRect.width,
        vh: stageRect.height,
      };
      metricsRef.current = m;

      if (!swingStateRef.current.active && btn && img) {
        btn.style.transform = `translate3d(${m.restX.toFixed(2)}px, ${m.restY.toFixed(
          2
        )}px, 0) translate(-${cutout.anchorPercent}%, 0%) rotate(0deg) scale(1)`;
        btn.style.opacity = '1';
        img.style.filter =
          'contrast(1.06) saturate(1.12) drop-shadow(0 16px 24px rgba(0,0,0,0.72)) drop-shadow(0 0 12px rgba(239,68,68,0))';
        if (anchorGroup) {
          anchorGroup.setAttribute('transform', `translate(${m.restX.toFixed(2)}, 0)`);
        }
        if (webBorder) {
          webBorder.setAttribute('x1', m.restX.toFixed(2));
          webBorder.setAttribute('y1', '0');
          webBorder.setAttribute('x2', m.restX.toFixed(2));
          webBorder.setAttribute('y2', (m.restY + 2).toFixed(2));
        }
        if (webCore) {
          webCore.setAttribute('x1', m.restX.toFixed(2));
          webCore.setAttribute('y1', '0');
          webCore.setAttribute('x2', m.restX.toFixed(2));
          webCore.setAttribute('y2', (m.restY + 2).toFixed(2));
        }
      }
    };

    placeInitially();
    const ro = new ResizeObserver(placeInitially);
    if (stageRef.current) ro.observe(stageRef.current);
    if (restImgGuideRef.current) ro.observe(restImgGuideRef.current);
    window.addEventListener('resize', placeInitially);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', placeInitially);
    };
  }, [cutout]);

  useEffect(() => {
    if (!cutout) return;

    let rafId = 0;
    let lastTime = performance.now();
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const applyVisuals = (
      px: number,
      py: number,
      ax: number,
      angleDeg: number,
      scale: number,
      nearFactor: number,
      hoverMix: number,
      bubbleMix: number,
      m: RestMetrics
    ) => {
      const btn = spideyBtnRef.current;
      const img = spideyImgRef.current;
      const bubble = bubbleRef.current;
      const anchorGroup = webAnchorRef.current;
      const webBorder = webBorderRef.current;
      const webCore = webCoreRef.current;
      if (!btn || !img) return;

      btn.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(
        2
      )}px, 0) translate(-${cutout.anchorPercent}%, 0%) rotate(${angleDeg.toFixed(
        3
      )}deg) scale(${scale.toFixed(4)})`;
      btn.style.opacity = '1';

      const glowMix = Math.max(nearFactor, hoverMix * 0.65);
      const shadowY = 16 + nearFactor * 22 + hoverMix * 4;
      const shadowBlur = 24 + nearFactor * 24 + hoverMix * 4;
      const shadowAlpha = Math.min(0.88, 0.72 + nearFactor * 0.14 + hoverMix * 0.06);
      const glowBlur = 12 + glowMix * 14;
      const glowAlpha = glowMix * 0.28;

      img.style.filter = `contrast(${(1.06 + glowMix * 0.03).toFixed(
        2
      )}) saturate(${(1.12 + glowMix * 0.05).toFixed(
        2
      )}) drop-shadow(0 ${shadowY.toFixed(1)}px ${shadowBlur.toFixed(
        1
      )}px rgba(0,0,0,${shadowAlpha.toFixed(
        2
      )})) drop-shadow(0 0 ${glowBlur.toFixed(
        1
      )}px rgba(239,68,68,${glowAlpha.toFixed(2)}))`;

      if (bubble) {
        if (bubbleMix > 0.01) {
          const halfW = (bubble.offsetWidth || 220) * 0.5 + 14;
          const bx = Math.max(halfW, Math.min(m.vw - halfW, px));
          const by = Math.min(m.vh - 76, py + m.restHeight * scale + 10);
          const popScale = 0.76 + bubbleMix * 0.24;
          bubble.style.opacity = bubbleMix.toFixed(3);
          bubble.style.transform = `translate3d(${bx.toFixed(2)}px, ${by.toFixed(
            2
          )}px, 0) translate(-50%, 0%) scale(${popScale.toFixed(3)})`;
        } else {
          bubble.style.opacity = '0';
        }
      }

      if (anchorGroup) {
        anchorGroup.setAttribute('transform', `translate(${ax.toFixed(2)}, 0)`);
      }
      if (webBorder) {
        webBorder.setAttribute('x1', ax.toFixed(2));
        webBorder.setAttribute('y1', '0');
        webBorder.setAttribute('x2', px.toFixed(2));
        webBorder.setAttribute('y2', (py + 2).toFixed(2));
        webBorder.setAttribute('stroke-width', (3.6 + nearFactor * 1.4).toFixed(2));
      }
      if (webCore) {
        webCore.setAttribute('x1', ax.toFixed(2));
        webCore.setAttribute('y1', '0');
        webCore.setAttribute('x2', px.toFixed(2));
        webCore.setAttribute('y2', (py + 2).toFixed(2));
        webCore.setAttribute('stroke-width', (1.9 + nearFactor * 0.8).toFixed(2));
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const m = metricsRef.current;
      if (m) {
        const swing = swingStateRef.current;
        const targetHover = !swing.active && hoveredRef.current ? 1 : 0;
        hoverLevelRef.current +=
          (targetHover - hoverLevelRef.current) * Math.min(1, dt * 10);

        if (swing.active) {
          const rawT = Math.min(1, (now - swing.startTime) / SWING_DURATION_MS);

          const sample = sampleKeyPoints(swing.keyPoints, rawT);
          const dx = sample.px - sample.ax;
          const dy = Math.max(24, sample.py);
          const rawAngle = (-Math.atan2(dx, dy) * 180) / Math.PI;
          const clampedAngle = Math.max(-52, Math.min(52, rawAngle));
          const launchBlend = smoothstep(0.0, 0.06, rawT);
          const landBlend = 1 - smoothstep(0.88, 1.0, rawT);
          const angleDeg = clampedAngle * launchBlend * landBlend;

          const settleBlend = smoothstep(0.92, 1.0, rawT);
          const px = sample.px + (m.restX - sample.px) * settleBlend;
          const py = sample.py + (m.restY - sample.py) * settleBlend;
          const ax = sample.ax + (m.restX - sample.ax) * settleBlend;
          const scale = sample.scale + (1.0 - sample.scale) * settleBlend;
          const nearFactor = Math.max(0, Math.min(1, scale - 1));

          let bubbleMix = 0;
          if (rawT >= 0.19 && rawT <= 0.66) {
            if (rawT < 0.24) {
              bubbleMix = smoothstep(0.19, 0.24, rawT);
            } else if (rawT > 0.60) {
              bubbleMix = 1 - smoothstep(0.60, 0.66, rawT);
            } else {
              bubbleMix = 1;
            }
          }

          applyVisuals(px, py, ax, angleDeg, scale, nearFactor, 0, bubbleMix, m);

          if (rawT >= 1) {
            swing.active = false;
            idleOriginTimeRef.current = now;
          }
        } else {
          const idleSec = (now - idleOriginTimeRef.current) / 1000;
          const swayPhase = prefersReducedMotion ? 0 : Math.sin(idleSec * 1.15);
          const idleBlend = prefersReducedMotion
            ? 0
            : Math.min(1, idleSec / 0.8);
          const angleDeg = swayPhase * 2.5 * idleBlend;
          const bobY = (1 - Math.cos(idleSec * 1.15)) * 1.2 * idleBlend;
          const scale = 1 + hoverLevelRef.current * 0.045;

          applyVisuals(
            m.restX,
            m.restY + bobY,
            m.restX,
            angleDeg,
            scale,
            0,
            hoverLevelRef.current,
            0,
            m
          );
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [cutout]);

  const handleStartSwing = () => {
    if (!cutout || swingStateRef.current.active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const m = metricsRef.current;
    if (!m) return;

    const { restX, restY, vw, vh } = m;
    swingStateRef.current = {
      active: true,
      startTime: performance.now(),
      keyPoints: [
        { t: 0.0, px: restX, py: restY, ax: restX, scale: 1.0 },
        {
          t: 0.09,
          px: restX - vw * 0.13,
          py: vh * 0.16,
          ax: vw * 0.56,
          scale: 1.24,
        },
        {
          t: 0.21,
          px: vw * 0.50,
          py: vh * 0.27,
          ax: vw * 0.49,
          scale: 1.96,
        },
        {
          t: 0.35,
          px: vw * 0.495,
          py: vh * 0.285,
          ax: vw * 0.495,
          scale: 2.02,
        },
        {
          t: 0.49,
          px: vw * 0.505,
          py: vh * 0.28,
          ax: vw * 0.495,
          scale: 2.0,
        },
        {
          t: 0.61,
          px: vw * 0.49,
          py: vh * 0.27,
          ax: vw * 0.48,
          scale: 1.92,
        },
        {
          t: 0.75,
          px: vw * 0.16,
          py: vh * 0.22,
          ax: vw * 0.44,
          scale: 1.24,
        },
        {
          t: 0.86,
          px: vw * 0.54,
          py: vh * 0.30,
          ax: vw * 0.56,
          scale: 1.44,
        },
        {
          t: 0.94,
          px: restX - vw * 0.02,
          py: restY + vh * 0.06,
          ax: restX,
          scale: 1.06,
        },
        {
          t: 0.98,
          px: restX - vw * 0.002,
          py: restY + vh * 0.008,
          ax: restX,
          scale: 1.01,
        },
        { t: 1.0, px: restX, py: restY, ax: restX, scale: 1.0 },
      ],
    };
    hoveredRef.current = false;
  };

  if (!cutout) return null;

  return (
    <div
      ref={stageRef}
      className="pointer-events-none select-none absolute inset-0 z-[12] overflow-hidden"
      aria-hidden="true"
    >
      {/* Invisible static layout guide so rest coordinates never drift or trigger reflows */}
      <div className="pointer-events-none invisible absolute top-0 right-3 sm:right-8 md:right-12">
        <div className="h-4 sm:h-5 md:h-7 w-full" />
        <img
          ref={restImgGuideRef}
          src={cutout.url}
          alt=""
          className="w-24 sm:w-28 md:w-36 lg:w-40 h-auto -mt-[2px]"
        />
      </div>

      {/* Single continuous overhead silk web SVG */}
      <svg className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <g ref={webAnchorRef}>
          <path
            d="M0 0 L-7 5 M0 0 L7 5 M0 0 L0 7"
            stroke="rgba(255,255,255,0.72)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
        <line
          ref={webBorderRef}
          stroke="rgba(12,12,16,0.84)"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <line
          ref={webCoreRef}
          stroke="#F8FAFC"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>

      {/* Comic speech bubble shown when Spider-Man pauses close to the middle */}
      <div
        ref={bubbleRef}
        className="pointer-events-none absolute top-0 left-0 z-10"
        style={{
          opacity: 0,
          transformOrigin: '50% 0%',
          willChange: 'transform, opacity',
        }}
      >
        <div className="relative bg-white text-black border-[2.5px] border-black rounded-2xl px-4 py-2 sm:px-5 sm:py-2.5 shadow-[4px_4px_0_#000] whitespace-nowrap">
          <svg
            width="18"
            height="12"
            viewBox="0 0 18 12"
            className="absolute -top-[11px] left-1/2 -translate-x-1/2"
            aria-hidden="true"
          >
            <path
              d="M2 12 L9 1 L16 12 Z"
              fill="#ffffff"
              stroke="#000000"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <rect x="3" y="10" width="12" height="3" fill="#ffffff" />
          </svg>
          <span
            className="block text-[13px] sm:text-[15px] font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            You Wanna Challenge Me ??
          </span>
        </div>
      </div>

      {/* Single persistent Spider-Man element (never remounted or swapped) */}
      <button
        ref={spideyBtnRef}
        type="button"
        tabIndex={-1}
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
        }}
        onClick={handleStartSwing}
        className="pointer-events-auto cursor-pointer absolute top-0 left-0 bg-transparent border-0 p-0 focus:outline-none"
        style={{
          opacity: 0,
          transformOrigin: `${cutout.anchorPercent}% 0%`,
          willChange: 'transform',
        }}
      >
        <img
          ref={spideyImgRef}
          src={cutout.url}
          alt=""
          draggable={false}
          className="w-24 sm:w-28 md:w-36 lg:w-40 h-auto block"
          style={{
            willChange: 'filter',
          }}
        />
      </button>
    </div>
  );
}
