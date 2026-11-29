export type SuitId = 'finale' | 'upgraded' | 'integrated' | 'inside-out';

export type EyeAperture = 'standard' | 'narrow' | 'wide';
export type FabricFinish = 'glossy' | 'tactical';

export interface SpiderSuit {
  id: SuitId;
  name: string;
  subtitle: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  emblemColor: string;
  webLineColor: string;
  glowRgba: string;
  description: string;
  specs: {
    fabric: string;
    emblem: string;
    durability: number;
    stealth: number;
    mobility: number;
  };
}

export interface WebShooterAlloy {
  id: string;
  name: string;
  bodyColor: string;
  trimColor: string;
  weightGrams: number;
}

export interface WebShooterNozzle {
  id: string;
  name: string;
  desc: string;
  pattern: 'single' | 'burst' | 'taser' | 'split';
  fluidColor: string;
}

export const SPIDER_SUITS: SpiderSuit[] = [
  {
    id: 'finale',
    name: 'New Red & Blue',
    subtitle: 'Hand-Stitched Finale Suit',
    primaryColor: '#e11d2a',
    secondaryColor: '#1d4ed8',
    accentColor: '#60a5fa',
    emblemColor: '#0b0b0f',
    webLineColor: '#111116',
    glowRgba: 'rgba(225, 29, 42, 0.34)',
    description:
      'Freshly sewn glossy blue fabric paired with bright crimson panels and a razor-clean classic chest emblem.',
    specs: {
      fabric: 'Glossy Spandex Weave',
      emblem: 'Classic Sharp Spider',
      durability: 78,
      stealth: 64,
      mobility: 98,
    },
  },
  {
    id: 'upgraded',
    name: 'Upgraded Suit',
    subtitle: 'Red & Stealth Black',
    primaryColor: '#dc2626',
    secondaryColor: '#17171c',
    accentColor: '#f87171',
    emblemColor: '#e5e7eb',
    webLineColor: '#09090d',
    glowRgba: 'rgba(220, 38, 38, 0.30)',
    description:
      'Matte charcoal reinforcement panels with recessed dual-trigger wrist cuffs and kinetic impact padding.',
    specs: {
      fabric: 'Tactical Carbon Knit',
      emblem: 'White-Trimmed Back & Chest',
      durability: 89,
      stealth: 82,
      mobility: 91,
    },
  },
  {
    id: 'integrated',
    name: 'Integrated Suit',
    subtitle: 'Crimson & Nanotech Gold',
    primaryColor: '#b91c1c',
    secondaryColor: '#141318',
    accentColor: '#f59e0b',
    emblemColor: '#fbbf24',
    webLineColor: '#0a090d',
    glowRgba: 'rgba(245, 158, 11, 0.30)',
    description:
      'High-output golden chest spider routing energy conduits directly into dual forearm web-shooters.',
    specs: {
      fabric: 'Nano-Fused Polymer',
      emblem: 'Metallic Gold Spider',
      durability: 96,
      stealth: 70,
      mobility: 88,
    },
  },
  {
    id: 'inside-out',
    name: 'Black & Gold',
    subtitle: 'Inside-Out Tech Lining',
    primaryColor: '#18181f',
    secondaryColor: '#0c0c10',
    accentColor: '#eab308',
    emblemColor: '#facc15',
    webLineColor: '#ca8a04',
    glowRgba: 'rgba(234, 179, 8, 0.28)',
    description:
      'Reversed suit architecture exposing copper-gold circuitry, high-voltage web routing, and stealth matte armor.',
    specs: {
      fabric: 'Exposed Gold Circuit',
      emblem: 'Wired Gold Emblem',
      durability: 86,
      stealth: 96,
      mobility: 90,
    },
  },
];

export const WEBSHOOTER_ALLOYS: WebShooterAlloy[] = [
  {
    id: 'aluminum',
    name: 'Brushed Alloy',
    bodyColor: '#64748b',
    trimColor: '#cbd5e1',
    weightGrams: 112,
  },
  {
    id: 'carbon',
    name: 'Stealth Carbon',
    bodyColor: '#1f2937',
    trimColor: '#ef4444',
    weightGrams: 88,
  },
  {
    id: 'gold-nano',
    name: 'Gold Conduit',
    bodyColor: '#272018',
    trimColor: '#f59e0b',
    weightGrams: 126,
  },
];

export const WEBSHOOTER_NOZZLES: WebShooterNozzle[] = [
  {
    id: 'single',
    name: 'Swing Line',
    desc: 'High-tensile single cable built for rooftop momentum.',
    pattern: 'single',
    fluidColor: '#f8fafc',
  },
  {
    id: 'burst',
    name: 'Web Grenade',
    desc: 'Wide radial spread that pins multiple targets on impact.',
    pattern: 'burst',
    fluidColor: '#e2e8f0',
  },
  {
    id: 'taser',
    name: 'Taser Web',
    desc: 'Electrified gold-arc filament for instant stun feedback.',
    pattern: 'taser',
    fluidColor: '#fde047',
  },
  {
    id: 'split',
    name: 'Rapid Splitter',
    desc: 'Triple micro-stream fire for rapid wrist-flick combos.',
    pattern: 'split',
    fluidColor: '#bae6fd',
  },
];
