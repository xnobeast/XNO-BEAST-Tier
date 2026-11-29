import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  SPIDER_SUITS,
  WEBSHOOTER_ALLOYS,
  WEBSHOOTER_NOZZLES,
  type EyeAperture,
  type FabricFinish,
  type SpiderSuit,
  type SuitId,
  type WebShooterAlloy,
  type WebShooterNozzle,
} from '../data/suits';

interface SpiderWorkbenchProps {
  selectedSuit: SpiderSuit;
  onSelectSuit: (suitId: SuitId) => void;
  onOpenChallenge: () => void;
  onBackToTop: () => void;
}

type DragPayload =
  | { kind: 'suit'; suit: SpiderSuit }
  | { kind: 'lens'; mode: EyeAperture; label: string }
  | { kind: 'finish'; mode: FabricFinish; label: string }
  | { kind: 'alloy'; alloy: WebShooterAlloy }
  | { kind: 'cartridge' }
  | { kind: 'nozzle'; nozzle: WebShooterNozzle };

interface ActiveDragState {
  payload: DragPayload;
  x: number;
  y: number;
  tiltDeg: number;
  overSuitBay: boolean;
  overShooterBay: boolean;
}

function isPointInsideRect(
  x: number,
  y: number,
  rect: DOMRect | undefined,
  padding = 20
): boolean {
  if (!rect) return false;
  return (
    x >= rect.left - padding &&
    x <= rect.right + padding &&
    y >= rect.top - padding &&
    y <= rect.bottom + padding
  );
}

function DragChipPayloadMeta(payload: DragPayload): {
  title: string;
  subtitle: string;
  accent: string;
  target: 'suit' | 'shooter';
} {
  switch (payload.kind) {
    case 'suit':
      return {
        title: payload.suit.name,
        subtitle: 'Suit Core Module',
        accent: payload.suit.accentColor,
        target: 'suit',
      };
    case 'lens':
      return {
        title: `${payload.label} Aperture`,
        subtitle: 'Optical Mask Lenses',
        accent: '#38bdf8',
        target: 'suit',
      };
    case 'finish':
      return {
        title: `${payload.label} Weave`,
        subtitle: 'Suit Surface Layer',
        accent: '#f87171',
        target: 'suit',
      };
    case 'alloy':
      return {
        title: payload.alloy.name,
        subtitle: 'Wrist Cuff Chassis',
        accent: payload.alloy.trimColor,
        target: 'shooter',
      };
    case 'cartridge':
      return {
        title: 'Web-Fluid Canister',
        subtitle: 'Pressurized Cartridge',
        accent: '#38bdf8',
        target: 'shooter',
      };
    case 'nozzle':
      return {
        title: payload.nozzle.name,
        subtitle: 'Emitter Nozzle Head',
        accent: payload.nozzle.fluidColor,
        target: 'shooter',
      };
  }
}

function SuitPreviewCanvas({
  suit,
  eyeMode,
  finish,
  isDropTargeted,
  dropLabel,
  scanCount,
  holoYawDeg,
  onStartRotate,
}: {
  suit: SpiderSuit;
  eyeMode: EyeAperture;
  finish: FabricFinish;
  isDropTargeted: boolean;
  dropLabel: string | null;
  scanCount: number;
  holoYawDeg: number;
  onStartRotate: (e: ReactPointerEvent<HTMLDivElement>) => void;
}) {
  const eyeScaleY = eyeMode === 'narrow' ? 0.62 : eyeMode === 'wide' ? 1.18 : 1;

  return (
    <div
      onPointerDown={onStartRotate}
      className={`relative rounded-xl border p-5 sm:p-6 overflow-hidden select-none touch-none cursor-grab active:cursor-grabbing transition-colors duration-200 ${
        isDropTargeted
          ? 'border-sky-400 bg-[#0d111a] shadow-[0_0_32px_rgba(56,189,248,0.25)]'
          : 'border-white/15 bg-[#09080e]'
      }`}
    >
      {/* Blueprint Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Suit ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-300"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${suit.glowRgba} 0%, transparent 68%)`,
        }}
      />

      {/* Stark corner reticle markers */}
      <div
        className={`pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 transition-colors ${
          isDropTargeted ? 'border-sky-400' : 'border-white/25'
        }`}
      />
      <div
        className={`pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 transition-colors ${
          isDropTargeted ? 'border-sky-400' : 'border-white/25'
        }`}
      />
      <div
        className={`pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 transition-colors ${
          isDropTargeted ? 'border-sky-400' : 'border-white/25'
        }`}
      />
      <div
        className={`pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 transition-colors ${
          isDropTargeted ? 'border-sky-400' : 'border-white/25'
        }`}
      />

      {/* Holographic scanline sweep triggered on suit drop */}
      {scanCount > 0 && (
        <div
          key={scanCount}
          className="holo-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-sky-400/30 to-transparent border-b border-sky-300/70"
          style={{ animation: 'holoScanSweep 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
        />
      )}

      <div className="relative flex items-center justify-between gap-3 text-[12px] text-white/60 mb-3">
        <span className="whitespace-nowrap">
          Suit Projection Bay <span className="mx-1 text-white/30">·</span>{' '}
          <span className="text-white/90 font-medium">{suit.name}</span>
        </span>
        <span className="whitespace-nowrap tabular-nums" style={{ color: suit.accentColor }}>
          {eyeMode} lenses · {finish}
        </span>
      </div>

      {/* 3D Tiltable Hologram Stage */}
      <div
        className="relative flex flex-col items-center justify-center py-1"
        style={{ perspective: '900px' }}
      >
        <svg
          viewBox="0 0 260 284"
          className="relative w-full max-w-[250px] mx-auto h-auto drop-shadow-[0_18px_32px_rgba(0,0,0,0.85)]"
          style={{
            transform: `rotateY(${holoYawDeg}deg)`,
            transition: holoYawDeg === 0 ? 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
          }}
          aria-label={`${suit.name} holographic suit preview`}
        >
          <defs>
            <linearGradient id={`suit-sheen-${suit.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop
                offset="0%"
                stopColor="#ffffff"
                stopOpacity={finish === 'glossy' ? '0.26' : '0.07'}
              />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.02" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
            </linearGradient>
          </defs>

          {/* Holographic Emitter Rings under suit */}
          <ellipse
            cx="130"
            cy="270"
            rx="86"
            ry="11"
            fill="none"
            stroke={isDropTargeted ? '#38bdf8' : suit.accentColor}
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeDasharray="6 4"
          />
          <ellipse
            cx="130"
            cy="270"
            rx="62"
            ry="7"
            fill={isDropTargeted ? 'rgba(56,189,248,0.14)' : suit.glowRgba}
            stroke={isDropTargeted ? '#38bdf8' : suit.accentColor}
            strokeOpacity="0.7"
            strokeWidth="1"
          />

          {/* Outer torso & shoulders */}
          <path
            d="M74 114 L32 136 L14 218 L54 226 L64 176 L72 264 L188 264 L196 176 L206 226 L246 218 L228 136 L186 114 L154 102 L106 102 Z"
            fill={suit.secondaryColor}
            stroke="#050508"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Primary chest, shoulders & upper sleeves */}
          <path
            d="M106 102 L154 102 L188 116 L228 138 L216 168 L184 152 L174 220 L146 264 L114 264 L86 220 L76 152 L44 168 L32 138 L72 116 Z"
            fill={suit.primaryColor}
            stroke="#050508"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Forearm primary cuffs */}
          <path
            d="M24 174 L58 182 L50 225 L15 217 Z"
            fill={suit.primaryColor}
            stroke="#050508"
            strokeWidth="2"
          />
          <path
            d="M236 174 L202 182 L210 225 L245 217 Z"
            fill={suit.primaryColor}
            stroke="#050508"
            strokeWidth="2"
          />

          {/* Subtle suit web lines across chest */}
          <g stroke={suit.webLineColor} strokeWidth="1.2" opacity="0.55" fill="none">
            <path d="M130 108 V262 M98 114 L130 165 L162 114 M74 146 L130 165 L186 146 M86 196 L130 165 L174 196" />
            <ellipse cx="130" cy="165" rx="28" ry="34" />
            <ellipse cx="130" cy="165" rx="50" ry="60" />
          </g>

          {/* Chest Spider Emblem */}
          {suit.id === 'integrated' || suit.id === 'inside-out' ? (
            <path
              d="M130 132 L138 148 L168 124 L152 154 L182 146 L146 168 L172 198 L140 176 L130 212 L120 176 L88 198 L114 168 L78 146 L108 154 L92 124 L122 148 Z"
              fill={suit.emblemColor}
              stroke="#050508"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M130 144 L136 154 L150 138 L142 158 L156 156 L140 168 L152 188 L136 174 L130 192 L124 174 L108 188 L120 168 L104 156 L118 158 L110 138 L124 154 Z"
              fill={suit.emblemColor}
              stroke={suit.id === 'upgraded' ? '#09090d' : 'none'}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          )}

          {/* Mask / Head */}
          <path
            d="M130 22 C104 22, 92 42, 94 72 C96 96, 114 114, 130 116 C146 114, 164 96, 166 72 C168 42, 156 22, 130 22 Z"
            fill={suit.primaryColor}
            stroke="#050508"
            strokeWidth="2.8"
          />

          {/* Mask web grid */}
          <g stroke={suit.webLineColor} strokeWidth="1.1" opacity="0.55" fill="none">
            <path d="M130 24 V114 M102 38 L130 76 L158 38 M95 66 L130 76 L165 66 M104 96 L130 76 L156 96" />
            <circle cx="130" cy="70" r="18" />
            <circle cx="130" cy="70" r="30" />
          </g>

          {/* Expressive white Spider-Man lenses */}
          <g
            style={{
              transform: `translate(110px, 68px) scaleY(${eyeScaleY}) translate(-110px, -68px)`,
              transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M99 57 C107 55, 118 62, 123 73 C114 78, 102 74, 99 57 Z"
              fill="#f8fafc"
              stroke="#09090d"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
          </g>
          <g
            style={{
              transform: `translate(150px, 68px) scaleY(${eyeScaleY}) translate(-150px, -68px)`,
              transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <path
              d="M161 57 C153 55, 142 62, 137 73 C146 78, 158 74, 161 57 Z"
              fill="#f8fafc"
              stroke="#09090d"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
          </g>

          {/* Sheen overlay */}
          <path
            d="M130 22 C104 22, 92 42, 94 72 C95 85, 101 96, 108 103 L72 116 L32 138 L14 218 L54 226 L64 176 L72 264 L188 264 L196 176 L206 226 L246 218 L228 138 L188 116 L152 103 C159 96, 165 85, 166 72 C168 42, 156 22, 130 22 Z"
            fill={`url(#suit-sheen-${suit.id})`}
            pointerEvents="none"
          />
        </svg>
      </div>

      {/* Drop target prompt overlay when dragging over suit bay */}
      {isDropTargeted && dropLabel && (
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-center">
          <div className="bg-sky-950/90 border border-sky-400/80 text-sky-100 text-[12px] font-medium px-4 py-1.5 rounded-lg shadow-lg">
            Release to equip {dropLabel}
          </div>
        </div>
      )}

      {!isDropTargeted && (
        <p className="relative text-center text-[12px] text-white/45 mt-1">
          Drag suit or lens modules here · Drag projection left or right to rotate
        </p>
      )}
    </div>
  );
}

function TelemetryDragBar({
  label,
  valueText,
  min,
  max,
  value,
  accentClass,
  onChange,
}: {
  label: string;
  valueText: string;
  min: number;
  max: number;
  value: number;
  accentClass: string;
  onChange: (next: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    onChange(Math.round(min + ratio * (max - min)));
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    updateFromClientX(e.clientX);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = Math.max(1, Math.round((max - min) / 20));
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      onChange(Math.min(max, value + step));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      onChange(Math.max(min, value - step));
    }
  };

  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[13px]">
        <span className="text-white/75">{label}</span>
        <span className="tabular-nums font-semibold text-white">{valueText}</span>
      </div>
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onKeyDown={handleKeyDown}
        className="relative h-7 flex items-center cursor-ew-resize touch-none select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
      >
        <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
          <div
            className={`h-full rounded-full ${accentClass}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div
          className="absolute w-4 h-4 rounded-full bg-white border-2 border-[#09080e] shadow-[0_0_10px_rgba(255,255,255,0.6)] pointer-events-none"
          style={{ left: `calc(${pct}% - 8px)` }}
        />
      </div>
    </div>
  );
}

export function SpiderWorkbench({
  selectedSuit,
  onSelectSuit,
  onOpenChallenge,
  onBackToTop,
}: SpiderWorkbenchProps) {
  const [eyeMode, setEyeMode] = useState<EyeAperture>('standard');
  const [finish, setFinish] = useState<FabricFinish>('glossy');
  const [suitScanCount, setSuitScanCount] = useState(0);
  const [holoYawDeg, setHoloYawDeg] = useState(0);

  const [alloyId, setAlloyId] = useState<string>(WEBSHOOTER_ALLOYS[1].id);
  const [nozzle, setNozzle] = useState<WebShooterNozzle>(WEBSHOOTER_NOZZLES[0]);
  const [psi, setPsi] = useState<number>(280);
  const [tensile, setTensile] = useState<number>(92);

  // Start with cuff mounted and cartridge + nozzle ready to drag-and-snap into the schematic
  const [assembledSteps, setAssembledSteps] = useState<Record<'cuff' | 'cartridge' | 'nozzle', boolean>>({
    cuff: true,
    cartridge: false,
    nozzle: false,
  });

  const [snapFlashPart, setSnapFlashPart] = useState<'cuff' | 'cartridge' | 'nozzle' | null>(null);
  const [snapFlashCount, setSnapFlashCount] = useState(0);
  const [fireCount, setFireCount] = useState(0);
  const [missingWarning, setMissingWarning] = useState(false);

  // Aimable target reticule inside the SVG test-fire range
  const [targetPos, setTargetPos] = useState({ x: 332, y: 86 });
  const [triggerPull, setTriggerPull] = useState(0); // 0..1 pull-back tension

  // Drag-and-drop system state
  const [dragState, setDragState] = useState<ActiveDragState | null>(null);
  const suitBayRef = useRef<HTMLDivElement>(null);
  const shooterBayRef = useRef<HTMLDivElement>(null);
  const shooterSvgRef = useRef<SVGSVGElement>(null);

  const selectedAlloy =
    WEBSHOOTER_ALLOYS.find((a) => a.id === alloyId) ?? WEBSHOOTER_ALLOYS[0];
  const allAssembled =
    assembledSteps.cuff && assembledSteps.cartridge && assembledSteps.nozzle;

  // Refs to keep window drag listener clean without stale state
  const onSelectSuitRef = useRef(onSelectSuit);
  onSelectSuitRef.current = onSelectSuit;

  const triggerSnapFlash = (part: 'cuff' | 'cartridge' | 'nozzle') => {
    setSnapFlashPart(part);
    setSnapFlashCount((c) => c + 1);
    setMissingWarning(false);
  };

  const applyPayloadToSuitBay = (payload: DragPayload) => {
    if (payload.kind === 'suit') {
      onSelectSuitRef.current(payload.suit.id);
      setSuitScanCount((c) => c + 1);
    } else if (payload.kind === 'lens') {
      setEyeMode(payload.mode);
      setSuitScanCount((c) => c + 1);
    } else if (payload.kind === 'finish') {
      setFinish(payload.mode);
      setSuitScanCount((c) => c + 1);
    }
  };

  const applyPayloadToShooterBay = (payload: DragPayload) => {
    if (payload.kind === 'alloy') {
      setAlloyId(payload.alloy.id);
      setAssembledSteps((prev) => ({ ...prev, cuff: true }));
      triggerSnapFlash('cuff');
    } else if (payload.kind === 'cartridge') {
      setAssembledSteps((prev) => ({ ...prev, cartridge: true }));
      triggerSnapFlash('cartridge');
    } else if (payload.kind === 'nozzle') {
      setNozzle(payload.nozzle);
      setAssembledSteps((prev) => ({ ...prev, nozzle: true }));
      triggerSnapFlash('nozzle');
    }
  };

  const startHoloDrag = (payload: DragPayload) => (e: ReactPointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();

    const startX = e.clientX;
    const startY = e.clientY;
    let lastX = startX;
    let isDragging = false;

    const handleMove = (moveEvent: PointerEvent) => {
      const dxTotal = moveEvent.clientX - startX;
      const dyTotal = moveEvent.clientY - startY;

      if (!isDragging && Math.hypot(dxTotal, dyTotal) > 6) {
        isDragging = true;
      }

      if (!isDragging) return;

      const vx = moveEvent.clientX - lastX;
      lastX = moveEvent.clientX;
      const tiltDeg = Math.max(-12, Math.min(12, vx * 0.7));

      const meta = DragChipPayloadMeta(payload);
      const suitRect = suitBayRef.current?.getBoundingClientRect();
      const shooterRect = shooterBayRef.current?.getBoundingClientRect();

      setDragState({
        payload,
        x: moveEvent.clientX,
        y: moveEvent.clientY,
        tiltDeg,
        overSuitBay:
          meta.target === 'suit' &&
          isPointInsideRect(moveEvent.clientX, moveEvent.clientY, suitRect, 24),
        overShooterBay:
          meta.target === 'shooter' &&
          isPointInsideRect(moveEvent.clientX, moveEvent.clientY, shooterRect, 24),
      });
    };

    const handleUp = (upEvent: PointerEvent) => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);

      if (!isDragging) {
        // Quick tap / click accessibility fallback still equips smoothly
        const meta = DragChipPayloadMeta(payload);
        if (meta.target === 'suit') {
          applyPayloadToSuitBay(payload);
        } else {
          applyPayloadToShooterBay(payload);
        }
        setDragState(null);
        return;
      }

      const meta = DragChipPayloadMeta(payload);
      const suitRect = suitBayRef.current?.getBoundingClientRect();
      const shooterRect = shooterBayRef.current?.getBoundingClientRect();

      if (
        meta.target === 'suit' &&
        isPointInsideRect(upEvent.clientX, upEvent.clientY, suitRect, 24)
      ) {
        applyPayloadToSuitBay(payload);
      } else if (
        meta.target === 'shooter' &&
        isPointInsideRect(upEvent.clientX, upEvent.clientY, shooterRect, 24)
      ) {
        applyPayloadToShooterBay(payload);
      }

      setDragState(null);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
  };

  const handleSuitRotateDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || dragState) return;
    const startX = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);

    const handleMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      setHoloYawDeg(Math.max(-28, Math.min(28, dx * 0.22)));
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
      setHoloYawDeg(0);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
  };

  const handleTargetDragDown = (e: ReactPointerEvent<SVGGElement>) => {
    e.stopPropagation();
    e.preventDefault();
    const svg = shooterSvgRef.current;
    if (!svg) return;

    const updateTargetFromPointer = (clientX: number, clientY: number) => {
      const rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const svgX = ((clientX - rect.left) / rect.width) * 380;
      const svgY = ((clientY - rect.top) / rect.height) * 185;
      setTargetPos({
        x: Math.round(Math.max(245, Math.min(352, svgX))),
        y: Math.round(Math.max(38, Math.min(144, svgY))),
      });
    };

    const handleMove = (moveEvent: PointerEvent) => {
      updateTargetFromPointer(moveEvent.clientX, moveEvent.clientY);
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
  };

  const fireWeb = () => {
    if (!allAssembled) {
      setMissingWarning(true);
      return;
    }
    setMissingWarning(false);
    setFireCount((c) => c + 1);
  };

  const handleTriggerPullDown = (e: ReactPointerEvent<SVGGElement>) => {
    e.stopPropagation();
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    let maxPull = 0;

    const handleMove = (moveEvent: PointerEvent) => {
      const pullDist = Math.hypot(startX - moveEvent.clientX, moveEvent.clientY - startY);
      const ratio = Math.min(1, pullDist / 48);
      maxPull = Math.max(maxPull, ratio);
      setTriggerPull(ratio);
    };

    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
      setTriggerPull(0);
      // Either pulled & released OR tapped cleanly fires the web shot
      fireWeb();
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
  };

  // Clear drag cursor style while dragging
  useEffect(() => {
    if (!dragState) return;
    document.body.style.cursor = 'grabbing';
    return () => {
      document.body.style.cursor = '';
    };
  }, [dragState]);

  const activeDragMeta = dragState ? DragChipPayloadMeta(dragState.payload) : null;
  const draggingShooterKind =
    dragState?.payload.kind === 'alloy'
      ? 'cuff'
      : dragState?.payload.kind === 'cartridge'
      ? 'cartridge'
      : dragState?.payload.kind === 'nozzle'
      ? 'nozzle'
      : null;

  return (
    <section
      id="workbench"
      className="relative z-[1] bg-[#07060b]/96 text-white border-t border-red-500/35"
    >
      {/* Floating Stark Holo-Card while dragging */}
      {dragState && activeDragMeta && (
        <div
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 select-none"
          style={{
            left: dragState.x,
            top: dragState.y,
            transform: `translate(-50%, -50%) rotate(${dragState.tiltDeg}deg) scale(1.06)`,
          }}
        >
          <div
            className="rounded-xl border px-4 py-2.5 bg-[#090d16]/92 backdrop-blur-md shadow-[0_18px_40px_rgba(0,0,0,0.75)] min-w-[175px]"
            style={{
              borderColor:
                dragState.overSuitBay || dragState.overShooterBay
                  ? '#38bdf8'
                  : activeDragMeta.accent,
            }}
          >
            <p className="text-[11px] text-sky-300/90 font-medium">{activeDragMeta.subtitle}</p>
            <p
              className="text-[15px] text-white font-semibold leading-tight mt-0.5"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {activeDragMeta.title}
            </p>
            <p className="text-[11px] text-white/60 mt-1">
              {dragState.overSuitBay || dragState.overShooterBay
                ? 'Release to lock in'
                : activeDragMeta.target === 'suit'
                ? 'Drag onto Suit Bay'
                : 'Drag onto Web-Shooter'}
            </p>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 py-16 sm:py-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/15">
          <div>
            <p className="text-[12px] tracking-[0.12em] uppercase text-red-500 font-bold mb-2">
              Holographic Suit &amp; Gear Workbench
            </p>
            <h2
              className="text-[32px] sm:text-[44px] leading-[1.04] tracking-tight"
              style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
            >
              Build Your Suit &amp; Web-Shooter
            </h2>
          </div>
          <p className="text-[14px] sm:text-[15px] text-white/65 max-w-md">
            Grab and drag suit cores, lenses, wrist cuffs, canisters, and nozzles straight onto the holographic bays—just like assembling Stark armor in mid-air.
          </p>
        </div>

        {/* Two-column holographic bays */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10">
          {/* Column 1: Suit Projection Bay + Draggable Suit/Mod Tray */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between">
              <h3
                className="text-[20px] sm:text-[22px] tracking-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                01. Suit Hologram Projector
              </h3>
              <span className="text-[13px] text-white/60">{selectedSuit.subtitle}</span>
            </div>

            <div ref={suitBayRef}>
              <SuitPreviewCanvas
                suit={selectedSuit}
                eyeMode={eyeMode}
                finish={finish}
                isDropTargeted={Boolean(dragState?.overSuitBay)}
                dropLabel={dragState?.overSuitBay && activeDragMeta ? activeDragMeta.title : null}
                scanCount={suitScanCount}
                holoYawDeg={holoYawDeg}
                onStartRotate={handleSuitRotateDown}
              />
            </div>

            {/* Draggable Suit Holo-Cores */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-white/75 font-medium">Suit Holo-Cores</span>
                <span className="text-white/45">Drag onto Suit Bay</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {SPIDER_SUITS.map((suit) => {
                  const isActive = suit.id === selectedSuit.id;
                  const isBeingDragged =
                    dragState?.payload.kind === 'suit' && dragState.payload.suit.id === suit.id;

                  return (
                    <button
                      key={suit.id}
                      type="button"
                      onPointerDown={startHoloDrag({ kind: 'suit', suit })}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          applyPayloadToSuitBay({ kind: 'suit', suit });
                        }
                      }}
                      className={`text-left rounded-xl p-3.5 border transition-all touch-none select-none cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                        isBeingDragged
                          ? 'opacity-40 scale-[0.98] border-sky-400/60 bg-sky-950/20'
                          : isActive
                          ? 'bg-white/[0.08] border-red-500 shadow-[0_0_20px_rgba(220,38,38,0.2)]'
                          : 'bg-white/[0.03] border-white/15 hover:border-white/35'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-white/25"
                            style={{ backgroundColor: suit.primaryColor }}
                          />
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-white/25"
                            style={{ backgroundColor: suit.secondaryColor }}
                          />
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-white/25"
                            style={{ backgroundColor: suit.accentColor }}
                          />
                        </div>
                        <span className="text-[11px] text-white/45 tabular-nums">
                          {isActive ? 'Projected' : 'Drag ↗'}
                        </span>
                      </div>
                      <p
                        className="text-[15px] text-white leading-tight"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {suit.name}
                      </p>
                      <p className="text-[12px] text-white/55 mt-0.5">{suit.subtitle}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Draggable Lens & Fabric Weave Modules */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <p className="text-[13px] text-white/70 leading-relaxed">
                {selectedSuit.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-[12px] text-white/50 mb-2">Drag Optical Lenses</p>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        ['standard', 'Standard'],
                        ['narrow', 'Narrow'],
                        ['wide', 'Wide'],
                      ] as const
                    ).map(([mode, label]) => (
                      <button
                        key={mode}
                        type="button"
                        onPointerDown={startHoloDrag({ kind: 'lens', mode, label })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            applyPayloadToSuitBay({ kind: 'lens', mode, label });
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[12px] border touch-none select-none cursor-grab active:cursor-grabbing whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                          eyeMode === mode
                            ? 'bg-white text-black border-white font-medium'
                            : 'bg-white/[0.04] border-white/15 text-white/80 hover:border-white/40'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[12px] text-white/50 mb-2">Drag Fabric Weave</p>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        ['glossy', 'Glossy'],
                        ['tactical', 'Tactical'],
                      ] as const
                    ).map(([mode, label]) => (
                      <button
                        key={mode}
                        type="button"
                        onPointerDown={startHoloDrag({ kind: 'finish', mode, label })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            applyPayloadToSuitBay({ kind: 'finish', mode, label });
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[12px] border touch-none select-none cursor-grab active:cursor-grabbing whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                          finish === mode
                            ? 'bg-red-600 text-white border-red-500 font-medium'
                            : 'bg-white/[0.04] border-white/15 text-white/80 hover:border-white/40'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Holographic Mk. VII Web-Shooter Assembly Bay */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <h3
                className="text-[20px] sm:text-[22px] tracking-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                02. Web-Shooter Assembly Bay
              </h3>
              <div className="flex items-center gap-3 text-[12px]">
                <span className="tabular-nums text-white/60">
                  {psi} PSI · {selectedAlloy.weightGrams}g
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (allAssembled) {
                      setAssembledSteps({ cuff: false, cartridge: false, nozzle: false });
                      setFireCount(0);
                    } else {
                      setAssembledSteps({ cuff: true, cartridge: true, nozzle: true });
                      setMissingWarning(false);
                      triggerSnapFlash('nozzle');
                    }
                  }}
                  className="text-white/70 hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {allAssembled ? 'Strip Parts' : 'Auto-Assemble'}
                </button>
              </div>
            </div>

            {/* Interactive Holographic Assembly + Firing Range */}
            <div
              ref={shooterBayRef}
              className={`relative rounded-xl border p-5 sm:p-6 overflow-hidden select-none transition-colors duration-200 ${
                dragState?.overShooterBay
                  ? 'border-sky-400 bg-[#0d111a] shadow-[0_0_32px_rgba(56,189,248,0.25)]'
                  : missingWarning
                  ? 'border-amber-400/80 bg-[#120d10]'
                  : 'border-white/15 bg-[#09080e]'
              }`}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />

              {/* Stark corner reticle markers */}
              <div
                className={`pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 transition-colors ${
                  dragState?.overShooterBay ? 'border-sky-400' : 'border-white/25'
                }`}
              />
              <div
                className={`pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 transition-colors ${
                  dragState?.overShooterBay ? 'border-sky-400' : 'border-white/25'
                }`}
              />
              <div
                className={`pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 transition-colors ${
                  dragState?.overShooterBay ? 'border-sky-400' : 'border-white/25'
                }`}
              />
              <div
                className={`pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 transition-colors ${
                  dragState?.overShooterBay ? 'border-sky-400' : 'border-white/25'
                }`}
              />

              <div className="relative flex items-center justify-between gap-2 text-[12px] text-white/60 mb-2">
                <span className="whitespace-nowrap">
                  Mk. VII Wrist Launcher{' '}
                  <span className="mx-1 text-white/30">·</span>{' '}
                  <span className={allAssembled ? 'text-emerald-300' : 'text-amber-300'}>
                    {allAssembled
                      ? 'Armed — Drag Trigger or Reticule'
                      : 'Drag missing modules into blueprint'}
                  </span>
                </span>
              </div>

              <svg
                ref={shooterSvgRef}
                viewBox="0 0 380 185"
                className="relative w-full h-auto touch-none"
                aria-label="Interactive holographic wrist web-shooter assembly bay"
              >
                {/* Blueprint Wrist Arm Guide Outline */}
                <path
                  d="M22 68 H168 C176 68, 176 112, 168 112 H22"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />

                {/* Movable Target Reticule on Right Firing Range */}
                <g
                  onPointerDown={handleTargetDragDown}
                  className="cursor-move"
                  style={{ opacity: allAssembled ? 0.92 : 0.45 }}
                >
                  <circle cx={targetPos.x} cy={targetPos.y} r="28" fill="transparent" />
                  <circle
                    cx={targetPos.x}
                    cy={targetPos.y}
                    r="21"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="1.3"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={targetPos.x}
                    cy={targetPos.y}
                    r="9"
                    fill="rgba(239,68,68,0.12)"
                    stroke="#ef4444"
                    strokeWidth="1.4"
                  />
                  <line
                    x1={targetPos.x}
                    y1={targetPos.y - 28}
                    x2={targetPos.x}
                    y2={targetPos.y + 28}
                    stroke="#ef4444"
                    strokeWidth="1.1"
                  />
                  <line
                    x1={targetPos.x - 28}
                    y1={targetPos.y}
                    x2={targetPos.x + 28}
                    y2={targetPos.y}
                    stroke="#ef4444"
                    strokeWidth="1.1"
                  />
                  <text
                    x={targetPos.x}
                    y={targetPos.y + 39}
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.45)"
                    fontSize="8.5"
                  >
                    Drag to aim
                  </text>
                </g>

                {/* Animated Web Shot toward the aimed Target */}
                {fireCount > 0 && allAssembled && (
                  <g key={fireCount}>
                    {nozzle.pattern === 'burst' ? (
                      <>
                        <line
                          x1="186"
                          y1="86"
                          x2={targetPos.x}
                          y2={targetPos.y - 18}
                          stroke={nozzle.fluidColor}
                          strokeWidth="2"
                          strokeDasharray="220"
                          className="web-shot-zip"
                          style={{ animation: 'webShotZip 0.25s ease-out forwards' }}
                        />
                        <line
                          x1="186"
                          y1="86"
                          x2={targetPos.x}
                          y2={targetPos.y}
                          stroke={nozzle.fluidColor}
                          strokeWidth="2.8"
                          strokeDasharray="220"
                          className="web-shot-zip"
                          style={{ animation: 'webShotZip 0.25s ease-out forwards' }}
                        />
                        <line
                          x1="186"
                          y1="86"
                          x2={targetPos.x}
                          y2={targetPos.y + 18}
                          stroke={nozzle.fluidColor}
                          strokeWidth="2"
                          strokeDasharray="220"
                          className="web-shot-zip"
                          style={{ animation: 'webShotZip 0.25s ease-out forwards' }}
                        />
                      </>
                    ) : nozzle.pattern === 'split' ? (
                      <>
                        <line
                          x1="186"
                          y1="84"
                          x2={targetPos.x}
                          y2={targetPos.y - 10}
                          stroke={nozzle.fluidColor}
                          strokeWidth="2"
                          strokeDasharray="220"
                          className="web-shot-zip"
                          style={{ animation: 'webShotZip 0.25s ease-out forwards' }}
                        />
                        <line
                          x1="186"
                          y1="86"
                          x2={targetPos.x}
                          y2={targetPos.y}
                          stroke={nozzle.fluidColor}
                          strokeWidth="2.4"
                          strokeDasharray="220"
                          className="web-shot-zip"
                          style={{ animation: 'webShotZip 0.25s ease-out forwards' }}
                        />
                        <line
                          x1="186"
                          y1="88"
                          x2={targetPos.x}
                          y2={targetPos.y + 10}
                          stroke={nozzle.fluidColor}
                          strokeWidth="2"
                          strokeDasharray="220"
                          className="web-shot-zip"
                          style={{ animation: 'webShotZip 0.25s ease-out forwards' }}
                        />
                      </>
                    ) : (
                      <line
                        x1="186"
                        y1="86"
                        x2={targetPos.x}
                        y2={targetPos.y}
                        stroke={nozzle.fluidColor}
                        strokeWidth={Math.max(2, (psi / 100) * 1.15)}
                        strokeDasharray={nozzle.pattern === 'taser' ? '7 3' : '220'}
                        className={nozzle.pattern === 'taser' ? undefined : 'web-shot-zip'}
                        style={
                          nozzle.pattern === 'taser'
                            ? undefined
                            : { animation: 'webShotZip 0.22s ease-out forwards' }
                        }
                      />
                    )}
                    {/* Web splat at aimed coordinates */}
                    <path
                      d={`M${targetPos.x} ${targetPos.y - 22} L${targetPos.x + 4} ${
                        targetPos.y - 6
                      } L${targetPos.x + 22} ${targetPos.y - 12} L${targetPos.x + 8} ${
                        targetPos.y
                      } L${targetPos.x + 22} ${targetPos.y + 14} L${targetPos.x + 4} ${
                        targetPos.y + 7
                      } L${targetPos.x} ${targetPos.y + 24} L${targetPos.x - 5} ${
                        targetPos.y + 7
                      } L${targetPos.x - 20} ${targetPos.y + 16} L${targetPos.x - 8} ${
                        targetPos.y
                      } L${targetPos.x - 20} ${targetPos.y - 14} L${targetPos.x - 5} ${
                        targetPos.y - 7
                      } Z`}
                      fill={nozzle.fluidColor}
                      fillOpacity="0.92"
                    />
                  </g>
                )}

                {/* SLOT 1: Wrist Cuff Socket */}
                {assembledSteps.cuff ? (
                  <g className="transition-opacity duration-200">
                    <rect
                      x="32"
                      y="62"
                      width="138"
                      height="56"
                      rx="10"
                      fill={selectedAlloy.bodyColor}
                      stroke={draggingShooterKind === 'cuff' ? '#38bdf8' : selectedAlloy.trimColor}
                      strokeWidth={draggingShooterKind === 'cuff' ? 2.6 : 2}
                    />
                    <line x1="56" y1="62" x2="56" y2="118" stroke="#09080d" strokeWidth="3" />
                    <line x1="138" y1="62" x2="138" y2="118" stroke="#09080d" strokeWidth="3" />
                  </g>
                ) : (
                  <g>
                    <rect
                      x="32"
                      y="62"
                      width="138"
                      height="56"
                      rx="10"
                      fill={draggingShooterKind === 'cuff' ? 'rgba(56,189,248,0.16)' : 'rgba(255,255,255,0.03)'}
                      stroke={draggingShooterKind === 'cuff' ? '#38bdf8' : 'rgba(255,255,255,0.35)'}
                      strokeWidth="1.6"
                      strokeDasharray="5 4"
                    />
                    <text x="101" y="94" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="10">
                      Drop Wrist Cuff
                    </text>
                  </g>
                )}

                {/* Interactive Pull-Back Palm Trigger */}
                <g
                  onPointerDown={handleTriggerPullDown}
                  className="cursor-grab active:cursor-grabbing"
                  style={{
                    transform: `translate(${-triggerPull * 16}px, ${triggerPull * 6}px)`,
                    transition: triggerPull === 0 ? 'transform 0.16s ease-out' : 'none',
                  }}
                >
                  <rect x="122" y="106" width="52" height="34" fill="transparent" />
                  <rect
                    x="130"
                    y="114"
                    width="34"
                    height="14"
                    rx="4"
                    fill={allAssembled ? '#ef4444' : '#6b7280'}
                    stroke="#09080d"
                    strokeWidth="1.4"
                  />
                  <text
                    x="147"
                    y="142"
                    textAnchor="middle"
                    fill={allAssembled ? '#fca5a5' : 'rgba(255,255,255,0.45)'}
                    fontSize="8.5"
                  >
                    {triggerPull > 0.15 ? 'Release to fire' : 'Pull back trigger'}
                  </text>
                </g>

                {/* SLOT 2: Pressurized Fluid Cartridge */}
                {assembledSteps.cartridge ? (
                  <g className="transition-opacity duration-200">
                    <rect
                      x="68"
                      y="40"
                      width="66"
                      height="24"
                      rx="6"
                      fill="#111118"
                      stroke={
                        draggingShooterKind === 'cartridge' ? '#38bdf8' : selectedAlloy.trimColor
                      }
                      strokeWidth="2"
                    />
                    <rect
                      x="74"
                      y="46"
                      width={Math.max(10, Math.round(((psi - 140) / 200) * 54))}
                      height="12"
                      rx="3"
                      fill={triggerPull > 0.1 ? '#38bdf8' : nozzle.fluidColor}
                      opacity="0.95"
                    />
                  </g>
                ) : (
                  <g>
                    <rect
                      x="68"
                      y="40"
                      width="66"
                      height="24"
                      rx="6"
                      fill={
                        draggingShooterKind === 'cartridge'
                          ? 'rgba(56,189,248,0.2)'
                          : 'rgba(255,255,255,0.03)'
                      }
                      stroke={
                        draggingShooterKind === 'cartridge' ? '#38bdf8' : 'rgba(255,255,255,0.38)'
                      }
                      strokeWidth="1.6"
                      strokeDasharray="4 3"
                    />
                    <text x="101" y="55" textAnchor="middle" fill="rgba(255,255,255,0.68)" fontSize="8.5">
                      Drop Canister
                    </text>
                  </g>
                )}

                {/* SLOT 3: Emitter Nozzle Tip */}
                {assembledSteps.nozzle ? (
                  <g className="transition-opacity duration-200">
                    <path
                      d="M148 76 L186 80 L186 92 L148 96 Z"
                      fill={selectedAlloy.trimColor}
                      stroke={draggingShooterKind === 'nozzle' ? '#38bdf8' : '#09080d'}
                      strokeWidth="2"
                    />
                    <circle cx="186" cy="86" r="5.5" fill={nozzle.fluidColor} />
                  </g>
                ) : (
                  <g>
                    <path
                      d="M148 76 L186 80 L186 92 L148 96 Z"
                      fill={
                        draggingShooterKind === 'nozzle'
                          ? 'rgba(56,189,248,0.2)'
                          : 'rgba(255,255,255,0.03)'
                      }
                      stroke={
                        draggingShooterKind === 'nozzle' ? '#38bdf8' : 'rgba(255,255,255,0.38)'
                      }
                      strokeWidth="1.6"
                      strokeDasharray="4 3"
                    />
                    <text x="214" y="90" textAnchor="start" fill="rgba(255,255,255,0.68)" fontSize="8.5">
                      Drop Nozzle
                    </text>
                  </g>
                )}

                {/* Snap Lock Ring Flash Effect when part drops into place */}
                {snapFlashPart && (
                  <circle
                    key={snapFlashCount}
                    cx={
                      snapFlashPart === 'cuff' ? 101 : snapFlashPart === 'cartridge' ? 101 : 170
                    }
                    cy={snapFlashPart === 'cartridge' ? 52 : 86}
                    r="22"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.4"
                    className="holo-snap-ring"
                    style={{
                      transformOrigin: `${
                        snapFlashPart === 'cartridge' ? '101px 52px' : snapFlashPart === 'cuff' ? '101px 86px' : '170px 86px'
                      }`,
                      animation: 'holoSnapRing 0.45s ease-out forwards',
                    }}
                  />
                )}
              </svg>

              {/* Assembly Status Strip + Quick Test Fire Button */}
              <div className="relative flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                <div className="flex flex-wrap items-center gap-3 text-[12px]">
                  <span className={assembledSteps.cuff ? 'text-emerald-300' : 'text-white/45'}>
                    {assembledSteps.cuff ? '✓ Cuff Locked' : '○ Cuff Empty'}
                  </span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span className={assembledSteps.cartridge ? 'text-emerald-300' : 'text-white/45'}>
                    {assembledSteps.cartridge ? '✓ Fluid Loaded' : '○ Canister Empty'}
                  </span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span className={assembledSteps.nozzle ? 'text-emerald-300' : 'text-white/45'}>
                    {assembledSteps.nozzle ? '✓ Nozzle Armed' : '○ Nozzle Empty'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={fireWeb}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    allAssembled
                      ? 'bg-red-600 text-white hover:bg-red-500 shadow-[0_0_16px_rgba(220,38,38,0.4)]'
                      : 'bg-white/10 text-white/60 hover:bg-white/15'
                  }`}
                >
                  {allAssembled ? 'Fire Test Web' : 'Load All Parts First'}
                </button>
              </div>
            </div>

            {/* Draggable Hardware Parts Dock */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-white/75 font-medium">Hardware Parts Dock</span>
                <span className="text-white/45">Drag modules onto launcher schematic</span>
              </div>

              {/* Fluid Canister Module */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.03] p-3.5">
                <div>
                  <p className="text-[14px] text-white font-medium">
                    Synthetic Web-Fluid Canister
                  </p>
                  <p className="text-[12px] text-white/55">
                    {assembledSteps.cartridge
                      ? 'Locked inside upper chamber'
                      : 'Drag into the upper cartridge slot'}
                  </p>
                </div>
                <button
                  type="button"
                  onPointerDown={startHoloDrag({ kind: 'cartridge' })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      applyPayloadToShooterBay({ kind: 'cartridge' });
                    }
                  }}
                  className={`px-4 py-2 rounded-lg text-[13px] font-medium border touch-none select-none cursor-grab active:cursor-grabbing whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    assembledSteps.cartridge
                      ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                      : 'bg-sky-500/15 border-sky-400 text-sky-200 hover:bg-sky-500/25'
                  }`}
                >
                  {assembledSteps.cartridge ? '✓ Fluid Loaded (Drag to Reload)' : 'Drag Canister ↗'}
                </button>
              </div>

              {/* Draggable Alloy Cuffs & Nozzle Heads */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-[12px] text-white/50">Drag Wrist Cuff Alloy</p>
                  <div className="space-y-1.5">
                    {WEBSHOOTER_ALLOYS.map((alloy) => {
                      const active = assembledSteps.cuff && alloyId === alloy.id;
                      return (
                        <button
                          key={alloy.id}
                          type="button"
                          onPointerDown={startHoloDrag({ kind: 'alloy', alloy })}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              applyPayloadToShooterBay({ kind: 'alloy', alloy });
                            }
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] border touch-none select-none cursor-grab active:cursor-grabbing transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                            active
                              ? 'bg-white/10 border-white/50 text-white'
                              : 'bg-white/[0.03] border-white/15 text-white/75 hover:border-white/35'
                          }`}
                        >
                          <span className="flex items-center gap-2 whitespace-nowrap">
                            <span
                              className="w-3 h-3 rounded-full border border-white/30"
                              style={{ backgroundColor: alloy.trimColor }}
                            />
                            {alloy.name}
                          </span>
                          <span className="text-[11px] text-white/45 tabular-nums">
                            {alloy.weightGrams}g
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[12px] text-white/50">Drag Emitter Nozzle</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {WEBSHOOTER_NOZZLES.map((item) => {
                      const active = assembledSteps.nozzle && nozzle.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onPointerDown={startHoloDrag({ kind: 'nozzle', nozzle: item })}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              applyPayloadToShooterBay({ kind: 'nozzle', nozzle: item });
                            }
                          }}
                          className={`px-2.5 py-2 rounded-lg text-[12px] text-left border touch-none select-none cursor-grab active:cursor-grabbing whitespace-nowrap truncate transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                            active
                              ? 'bg-red-600/20 border-red-500 text-white'
                              : 'bg-white/[0.03] border-white/15 text-white/75 hover:border-white/35'
                          }`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[12px] text-white/55 pt-0.5">{nozzle.desc}</p>
                </div>
              </div>
            </div>

            {/* Drag-Slidable Calibration Bars */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <TelemetryDragBar
                label="Cartridge Pressure"
                valueText={`${psi} PSI`}
                min={160}
                max={340}
                value={psi}
                accentClass="bg-red-500"
                onChange={setPsi}
              />
              <TelemetryDragBar
                label="Polymer Tensile Rating"
                valueText={`${tensile}%`}
                min={65}
                max={100}
                value={tensile}
                accentClass="bg-sky-400"
                onChange={setTensile}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[14px] text-white/60">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenChallenge}
              className="underline underline-offset-4 text-red-400 hover:text-white transition-colors cursor-pointer"
            >
              Challenge XNO_BEAST
            </button>
            <span>Discord: xnobeast</span>
          </div>
          <button
            type="button"
            onClick={onBackToTop}
            className="underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
          >
            Back to top
          </button>
        </div>
      </div>
    </section>
  );
}
