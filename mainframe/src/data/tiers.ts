export type TierRank =
  | 'HT1'
  | 'LT1'
  | 'HT2'
  | 'LT2'
  | 'HT3'
  | 'LT3'
  | 'HT4'
  | 'LT4'
  | 'HT5'
  | 'LT5'
  | 'Retired'
  | 'Unranked';

export type GamemodeCategory = '1.21+ Kits' | 'Classic';

export type KitId =
  | 'vanilla'
  | 'sword'
  | 'nethop'
  | 'pot'
  | 'axe'
  | 'uhc'
  | 'smp'
  | 'mace'
  | 'bedwars';

export interface GamemodeTier {
  id: KitId;
  name: string;
  shortLabel: string;
  category: GamemodeCategory;
  tier: TierRank;
  peakTier: TierRank;
  points: number;
  matches: number;
  winRate: number;
  server: string;
  loadout: string;
  notes: string;
  lastTested: string;
}

export interface PlayerProfile {
  ign: string;
  region: string;
  discord: string;
  primaryServer: string;
  overallRank: string;
}

export interface MatchRecord {
  id: string;
  mode: string;
  opponent: string;
  score: string;
  result: 'Win' | 'Loss';
  server: string;
  date: string;
}

export const TIER_OPTIONS: TierRank[] = [
  'HT1',
  'LT1',
  'HT2',
  'LT2',
  'HT3',
  'LT3',
  'HT4',
  'LT4',
  'HT5',
  'LT5',
  'Retired',
  'Unranked',
];

export const TIER_POINTS: Record<TierRank, number> = {
  HT1: 60,
  LT1: 45,
  HT2: 30,
  LT2: 20,
  HT3: 10,
  LT3: 6,
  HT4: 4,
  LT4: 3,
  HT5: 2,
  LT5: 1,
  Retired: 0,
  Unranked: 0,
};

export const TIER_DESCRIPTIONS: Record<TierRank, string> = {
  HT1: 'High Tier 1',
  LT1: 'Low Tier 1',
  HT2: 'High Tier 2',
  LT2: 'Low Tier 2',
  HT3: 'High Tier 3',
  LT3: 'Low Tier 3',
  HT4: 'High Tier 4',
  LT4: 'Low Tier 4',
  HT5: 'High Tier 5',
  LT5: 'Low Tier 5',
  Retired: 'Retired',
  Unranked: 'Unranked',
};

export const DEFAULT_PROFILE: PlayerProfile = {
  ign: 'XNO_BEAST',
  region: 'AS',
  discord: 'xnobeast',
  primaryServer: 'mcpvp.club',
  overallRank: 'Combat Master · #14',
};

export const DEFAULT_GAMEMODES: GamemodeTier[] = [
  {
    id: 'vanilla',
    name: 'Vanilla (Crystal)',
    shortLabel: 'End Crystals & Anchors',
    category: '1.21+ Kits',
    tier: 'HT1',
    peakTier: 'HT1',
    points: 60,
    matches: 412,
    winRate: 86,
    server: 'mcpvp.club',
    loadout: 'Netherite Prot IV, 4x Totems, End Crystals, Respawn Anchors, Slow Falling',
    notes: 'Double-pop crystal chains, fast pearl-hole resets, and offhand totem consistency.',
    lastTested: 'Nov 2026',
  },
  {
    id: 'sword',
    name: 'Sword',
    shortLabel: 'Pure Melee Spacing',
    category: '1.21+ Kits',
    tier: 'LT1',
    peakTier: 'HT1',
    points: 45,
    matches: 528,
    winRate: 82,
    server: 'pvplegacy.net',
    loadout: 'Sharpness V Diamond Sword, Full Diamond Prot III, Zero Consumables',
    notes: 'Consistent 1.6s crit cadence, tight strafe reversals, and edge-reach spacing.',
    lastTested: 'Nov 2026',
  },
  {
    id: 'nethop',
    name: 'NethOP',
    shortLabel: 'Netherite Pot & Totems',
    category: '1.21+ Kits',
    tier: 'HT1',
    peakTier: 'HT1',
    points: 60,
    matches: 364,
    winRate: 84,
    server: 'mcpvp.club',
    loadout: 'Netherite Prot IV, Strength II, Speed II, Splash Healing II, 2x Totems',
    notes: 'Aggressive armor-break pressure with instant splash cycling during trades.',
    lastTested: 'Oct 2026',
  },
  {
    id: 'pot',
    name: 'Diamond Pot',
    shortLabel: 'Classic Nodebuff',
    category: 'Classic',
    tier: 'HT2',
    peakTier: 'LT1',
    points: 30,
    matches: 615,
    winRate: 78,
    server: 'minemen.club',
    loadout: 'Sharpness V Diamond Sword, Prot II Diamond, Speed II & Fire Res, 28x Splashes',
    notes: 'High CPS W-tap combos, clean pearl catches, and disciplined pot conservation.',
    lastTested: 'Oct 2026',
  },
  {
    id: 'axe',
    name: 'Axe (Shield)',
    shortLabel: 'Shield Stun & Crits',
    category: '1.21+ Kits',
    tier: 'LT1',
    peakTier: 'LT1',
    points: 45,
    matches: 289,
    winRate: 80,
    server: 'pvplegacy.net',
    loadout: 'Diamond Axe, Diamond Sword, Shield, Piercing Crossbow, Power Bow',
    notes: 'Predictive shield disables, bow-boosted punish windows, and cooldown tracking.',
    lastTested: 'Nov 2026',
  },
  {
    id: 'uhc',
    name: 'UHC',
    shortLabel: 'Rod, Lava & Gapples',
    category: 'Classic',
    tier: 'HT2',
    peakTier: 'HT2',
    points: 30,
    matches: 334,
    winRate: 76,
    server: 'minemen.club',
    loadout: 'Diamond Gear, Fishing Rod, 2x Lava Buckets, Cobwebs, 6x Golden Apples',
    notes: 'Cobweb-lava traps, drain control, and mid-range rod-to-bow pressure.',
    lastTested: 'Sep 2026',
  },
  {
    id: 'smp',
    name: 'SMP',
    shortLabel: 'Survival Kit Brawls',
    category: '1.21+ Kits',
    tier: 'LT2',
    peakTier: 'HT2',
    points: 20,
    matches: 194,
    winRate: 74,
    server: 'mcpvp.club',
    loadout: 'Netherite Kit, Shield, Wind Charges, Golden Carrots, Ender Pearls',
    notes: 'Terrain awareness, pearl-escape interceptions, and sustained resource management.',
    lastTested: 'Oct 2026',
  },
  {
    id: 'mace',
    name: 'Mace',
    shortLabel: 'Aerial Smash & Breach',
    category: '1.21+ Kits',
    tier: 'HT2',
    peakTier: 'HT2',
    points: 30,
    matches: 218,
    winRate: 79,
    server: 'mcpvp.club',
    loadout: 'Breach IV / Density V Mace, Elytra Swap, Wind Charges, Shield',
    notes: 'Clean elytra-to-mace hotbar swaps and wind-charge height resets.',
    lastTested: 'Nov 2026',
  },
  {
    id: 'bedwars',
    name: 'Bedwars',
    shortLabel: 'Bridge & Void Clutches',
    category: 'Classic',
    tier: 'LT2',
    peakTier: 'HT2',
    points: 20,
    matches: 490,
    winRate: 77,
    server: 'hypixel.net',
    loadout: 'Iron Armor, Knockback Stick, Wool Blocks, TNT, Fireballs, Ender Pearl',
    notes: 'Fast vertical bridge-fights, fireball jumps, and zero-block void saves.',
    lastTested: 'Oct 2026',
  },
];

export const RECENT_MATCHES: MatchRecord[] = [
  {
    id: 'm-1',
    mode: 'Vanilla (Crystal)',
    opponent: 'Kestrel_99',
    score: '3 - 1',
    result: 'Win',
    server: 'mcpvp.club',
    date: 'Nov 25, 2026',
  },
  {
    id: 'm-2',
    mode: 'NethOP',
    opponent: 'VortexEU',
    score: '3 - 0',
    result: 'Win',
    server: 'mcpvp.club',
    date: 'Nov 22, 2026',
  },
  {
    id: 'm-3',
    mode: 'Sword',
    opponent: 'SableBlade',
    score: '2 - 3',
    result: 'Loss',
    server: 'pvplegacy.net',
    date: 'Nov 19, 2026',
  },
  {
    id: 'm-4',
    mode: 'Mace',
    opponent: 'RiftWalker',
    score: '3 - 1',
    result: 'Win',
    server: 'mcpvp.club',
    date: 'Nov 16, 2026',
  },
  {
    id: 'm-5',
    mode: 'Axe (Shield)',
    opponent: 'ColdGuard',
    score: '3 - 2',
    result: 'Win',
    server: 'pvplegacy.net',
    date: 'Nov 12, 2026',
  },
];

const STORAGE_KEY_PROFILE = 'mainframe_mc_profile_v1';
const STORAGE_KEY_TIERS = 'mainframe_mc_tiers_v1';

export function loadStoredProfile(): PlayerProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROFILE);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
    if (parsed.ign === 'Mainframe') {
      parsed.ign = DEFAULT_PROFILE.ign;
    }
    if (parsed.discord === 'mainframe.pvp' || parsed.discord === 'xno_beast.pvp') {
      parsed.discord = DEFAULT_PROFILE.discord;
    }
    if (parsed.region === 'NA / EU') {
      parsed.region = DEFAULT_PROFILE.region;
    }
    return { ...DEFAULT_PROFILE, ...parsed };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveStoredProfile(profile: PlayerProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadStoredTiers(): GamemodeTier[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TIERS);
    if (!raw) return DEFAULT_GAMEMODES;
    const parsed = JSON.parse(raw) as GamemodeTier[];
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_GAMEMODES;
    return parsed;
  } catch {
    return DEFAULT_GAMEMODES;
  }
}

export function saveStoredTiers(tiers: GamemodeTier[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_TIERS, JSON.stringify(tiers));
  } catch {
    // Ignore storage quota errors
  }
}
