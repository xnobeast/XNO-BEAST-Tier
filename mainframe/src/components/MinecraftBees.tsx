interface BeeConfig {
  id: string;
  className: string;
  sizeClass: string;
  duration: string;
  delay: string;
  reverse?: boolean;
  flip?: boolean;
}

const HERO_BEES: BeeConfig[] = [
  {
    id: 'bee-1',
    className: 'top-[22%] right-[32%] sm:right-[28%]',
    sizeClass: 'w-9 h-9 sm:w-11 sm:h-11',
    duration: '4.6s',
    delay: '0s',
    flip: true,
  },
  {
    id: 'bee-2',
    className: 'top-[38%] right-[22%] hidden sm:block',
    sizeClass: 'w-8 h-8',
    duration: '5.4s',
    delay: '-1.6s',
    reverse: true,
    flip: true,
  },
  {
    id: 'bee-3',
    className: 'bottom-[24%] right-[12%] sm:right-[18%]',
    sizeClass: 'w-7 h-7 sm:w-9 sm:h-9',
    duration: '4.9s',
    delay: '-2.8s',
    reverse: true,
  },
];

function PixelBee({ flip = false, className }: { flip?: boolean; className: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {/* Translucent fluttering wings */}
      <g
        className="mc-bee-wing"
        style={{
          transformOrigin: '8px 5px',
          animation: 'beeWing 0.16s steps(2, end) infinite',
        }}
      >
        <rect x="4" y="2" width="3" height="3" fill="#E0F2FE" fillOpacity="0.85" />
        <rect x="5" y="1" width="2" height="1" fill="#FFFFFF" fillOpacity="0.9" />
        <rect x="8" y="2" width="3" height="3" fill="#BAE6FD" fillOpacity="0.8" />
        <rect x="8" y="1" width="2" height="1" fill="#FFFFFF" fillOpacity="0.85" />
      </g>

      {/* Antennae */}
      <rect x="12" y="4" width="1" height="2" fill="#1C1917" />
      <rect x="14" y="4" width="1" height="2" fill="#1C1917" />

      {/* Bee body outline & golden stripes */}
      <rect x="3" y="5" width="9" height="1" fill="#292524" />
      <rect x="2" y="6" width="11" height="5" fill="#FACC15" />
      <rect x="3" y="11" width="9" height="1" fill="#292524" />

      {/* Dark brown/black stripes */}
      <rect x="2" y="7" width="1" height="3" fill="#292524" />
      <rect x="4" y="6" width="2" height="5" fill="#292524" />
      <rect x="8" y="6" width="2" height="5" fill="#292524" />

      {/* Top highlight */}
      <rect x="6" y="6" width="2" height="1" fill="#FEF08A" />
      <rect x="10" y="6" width="2" height="1" fill="#FEF08A" />

      {/* Bottom warm shadow */}
      <rect x="6" y="10" width="2" height="1" fill="#CA8A04" />
      <rect x="10" y="10" width="2" height="1" fill="#CA8A04" />

      {/* Cute cyan Minecraft bee eyes */}
      <rect x="12" y="7" width="1" height="2" fill="#38BDF8" />
      <rect x="12" y="7" width="1" height="1" fill="#BAE6FD" />
      <rect x="10" y="7" width="1" height="2" fill="#38BDF8" />
      <rect x="10" y="7" width="1" height="1" fill="#BAE6FD" />

      {/* Stinger & tiny legs */}
      <rect x="1" y="8" width="1" height="1" fill="#1C1917" />
      <rect x="5" y="12" width="1" height="1" fill="#1C1917" />
      <rect x="8" y="12" width="1" height="1" fill="#1C1917" />
      <rect x="10" y="12" width="1" height="1" fill="#1C1917" />
    </svg>
  );
}

export function MinecraftBees() {
  return (
    <div
      className="pointer-events-none select-none absolute inset-0 z-[2] overflow-hidden"
      aria-hidden="true"
    >
      {HERO_BEES.map((bee) => (
        <div
          key={bee.id}
          className={`mc-bee-float absolute opacity-90 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] ${bee.className}`}
          style={{
            animation: `${bee.reverse ? 'beeFloatReverse' : 'beeFloat'} ${bee.duration} ease-in-out ${bee.delay} infinite`,
          }}
        >
          <PixelBee flip={bee.flip} className={bee.sizeClass} />
        </div>
      ))}
    </div>
  );
}
