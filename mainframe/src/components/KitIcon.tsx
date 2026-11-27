import type { KitId } from '../data/tiers';

interface KitIconProps {
  kit: KitId;
  className?: string;
}

export function KitIcon({ kit, className = 'w-6 h-6' }: KitIconProps) {
  switch (kit) {
    case 'vanilla':
      return (
        <svg
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Obsidian base */}
          <rect x="4" y="13" width="8" height="2" fill="#23192D" />
          <rect x="5" y="12" width="6" height="1" fill="#3D2C52" />
          {/* Outer crystal glass frame */}
          <rect x="7" y="1" width="2" height="1" fill="#E0F7FF" />
          <rect x="6" y="2" width="1" height="1" fill="#BAE6FD" />
          <rect x="9" y="2" width="1" height="1" fill="#BAE6FD" />
          <rect x="5" y="3" width="1" height="1" fill="#FFFFFF" />
          <rect x="10" y="3" width="1" height="1" fill="#7DD3FC" />
          <rect x="4" y="4" width="1" height="2" fill="#E0F7FF" />
          <rect x="11" y="4" width="1" height="2" fill="#7DD3FC" />
          <rect x="3" y="6" width="1" height="2" fill="#FFFFFF" />
          <rect x="12" y="6" width="1" height="2" fill="#7DD3FC" />
          <rect x="4" y="8" width="1" height="2" fill="#BAE6FD" />
          <rect x="11" y="8" width="1" height="2" fill="#38BDF8" />
          <rect x="5" y="10" width="1" height="1" fill="#7DD3FC" />
          <rect x="10" y="10" width="1" height="1" fill="#38BDF8" />
          <rect x="6" y="11" width="4" height="1" fill="#7DD3FC" />
          {/* Inner glowing magenta core */}
          <rect x="7" y="3" width="2" height="1" fill="#F5D0FE" />
          <rect x="6" y="4" width="4" height="2" fill="#E879F9" />
          <rect x="5" y="6" width="6" height="2" fill="#D946EF" />
          <rect x="6" y="8" width="4" height="2" fill="#A21CAF" />
          <rect x="7" y="10" width="2" height="1" fill="#86198F" />
          <rect x="6" y="5" width="1" height="2" fill="#FAE8FF" />
        </svg>
      );

    case 'sword':
      return (
        <svg
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Blade outline & cyan fill */}
          <rect x="13" y="1" width="2" height="2" fill="#A5F3FC" />
          <rect x="12" y="2" width="1" height="1" fill="#E0F2FE" />
          <rect x="11" y="3" width="2" height="2" fill="#2DD4BF" />
          <rect x="12" y="3" width="1" height="1" fill="#99F6E4" />
          <rect x="10" y="4" width="2" height="2" fill="#14B8A6" />
          <rect x="10" y="4" width="1" height="1" fill="#5EEAD4" />
          <rect x="9" y="5" width="2" height="2" fill="#2DD4BF" />
          <rect x="8" y="6" width="2" height="2" fill="#14B8A6" />
          <rect x="8" y="6" width="1" height="1" fill="#99F6E4" />
          <rect x="7" y="7" width="2" height="2" fill="#2DD4BF" />
          <rect x="6" y="8" width="2" height="2" fill="#0D9488" />
          {/* Crossguard */}
          <rect x="3" y="8" width="2" height="1" fill="#115E59" />
          <rect x="4" y="9" width="2" height="1" fill="#14B8A6" />
          <rect x="5" y="10" width="2" height="1" fill="#0F766E" />
          <rect x="6" y="11" width="2" height="2" fill="#115E59" />
          {/* Hilt */}
          <rect x="3" y="11" width="2" height="1" fill="#92400E" />
          <rect x="2" y="12" width="2" height="1" fill="#78350F" />
          {/* Pommel */}
          <rect x="1" y="13" width="2" height="2" fill="#14B8A6" />
          <rect x="1" y="13" width="1" height="1" fill="#5EEAD4" />
        </svg>
      );

    case 'nethop':
      return (
        <svg
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Netherite Helmet silhouette */}
          <rect x="4" y="2" width="8" height="1" fill="#57534E" />
          <rect x="3" y="3" width="10" height="2" fill="#44403C" />
          <rect x="4" y="3" width="3" height="1" fill="#78716C" />
          <rect x="2" y="5" width="12" height="3" fill="#292524" />
          <rect x="3" y="5" width="2" height="2" fill="#44403C" />
          {/* Cheek guards */}
          <rect x="2" y="8" width="3" height="5" fill="#292524" />
          <rect x="11" y="8" width="3" height="5" fill="#292524" />
          <rect x="3" y="8" width="1" height="4" fill="#44403C" />
          <rect x="12" y="8" width="1" height="4" fill="#44403C" />
          {/* Nose bridge */}
          <rect x="7" y="7" width="2" height="3" fill="#44403C" />
          {/* Enchantment glint */}
          <rect x="8" y="3" width="2" height="1" fill="#C084FC" />
          <rect x="9" y="5" width="2" height="1" fill="#A855F7" />
          <rect x="12" y="9" width="1" height="2" fill="#C084FC" />
        </svg>
      );

    case 'pot':
      return (
        <svg
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Cork & neck */}
          <rect x="6" y="1" width="4" height="2" fill="#B45309" />
          <rect x="7" y="1" width="2" height="1" fill="#D97706" />
          <rect x="5" y="3" width="6" height="1" fill="#E0F2FE" />
          <rect x="6" y="4" width="4" height="1" fill="#BAE6FD" />
          {/* Glass flask outline */}
          <rect x="4" y="5" width="8" height="1" fill="#E0F2FE" />
          <rect x="3" y="6" width="10" height="6" fill="#BAE6FD" />
          <rect x="4" y="12" width="8" height="2" fill="#7DD3FC" />
          {/* Healing liquid inside */}
          <rect x="4" y="7" width="8" height="5" fill="#F43F5E" />
          <rect x="5" y="12" width="6" height="1" fill="#E11D48" />
          <rect x="4" y="8" width="2" height="3" fill="#FB7185" />
          <rect x="9" y="9" width="2" height="2" fill="#BE123C" />
          {/* Specular glass gleam */}
          <rect x="5" y="6" width="1" height="3" fill="#FFFFFF" />
        </svg>
      );

    case 'axe':
      return (
        <svg
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Wooden handle */}
          <rect x="2" y="13" width="2" height="2" fill="#78350F" />
          <rect x="3" y="12" width="2" height="1" fill="#92400E" />
          <rect x="4" y="11" width="2" height="1" fill="#78350F" />
          <rect x="5" y="10" width="2" height="1" fill="#92400E" />
          <rect x="6" y="9" width="2" height="1" fill="#78350F" />
          <rect x="7" y="8" width="2" height="1" fill="#92400E" />
          <rect x="8" y="7" width="2" height="1" fill="#78350F" />
          <rect x="9" y="6" width="2" height="1" fill="#92400E" />
          <rect x="11" y="4" width="2" height="2" fill="#78350F" />
          {/* Diamond axe head */}
          <rect x="7" y="2" width="5" height="2" fill="#2DD4BF" />
          <rect x="6" y="3" width="4" height="3" fill="#14B8A6" />
          <rect x="5" y="4" width="3" height="3" fill="#5EEAD4" />
          <rect x="5" y="6" width="2" height="2" fill="#0D9488" />
          <rect x="11" y="2" width="2" height="2" fill="#99F6E4" />
          <rect x="12" y="4" width="2" height="3" fill="#14B8A6" />
          <rect x="10" y="6" width="3" height="2" fill="#0F766E" />
        </svg>
      );

    case 'uhc':
      return (
        <svg
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Stem & leaf */}
          <rect x="7" y="1" width="1" height="3" fill="#78350F" />
          <rect x="8" y="2" width="2" height="1" fill="#4ADE80" />
          <rect x="9" y="1" width="1" height="1" fill="#22C55E" />
          {/* Golden apple body */}
          <rect x="4" y="4" width="3" height="1" fill="#FDE047" />
          <rect x="9" y="4" width="3" height="1" fill="#FACC15" />
          <rect x="3" y="5" width="10" height="7" fill="#FACC15" />
          <rect x="4" y="12" width="8" height="2" fill="#EAB308" />
          <rect x="5" y="14" width="6" height="1" fill="#CA8A04" />
          {/* Shading & highlight */}
          <rect x="4" y="6" width="2" height="3" fill="#FEF9C3" />
          <rect x="5" y="5" width="1" height="1" fill="#FFFFFF" />
          <rect x="11" y="7" width="2" height="4" fill="#CA8A04" />
          <rect x="9" y="12" width="2" height="1" fill="#A16207" />
        </svg>
      );

    case 'smp':
      return (
        <svg
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Ender Pearl outer rim */}
          <rect x="5" y="2" width="6" height="1" fill="#064E3B" />
          <rect x="3" y="3" width="10" height="2" fill="#065F46" />
          <rect x="2" y="5" width="12" height="6" fill="#0D9488" />
          <rect x="3" y="11" width="10" height="2" fill="#065F46" />
          <rect x="5" y="13" width="6" height="1" fill="#064E3B" />
          {/* Glowing emerald core */}
          <rect x="5" y="4" width="6" height="8" fill="#14B8A6" />
          <rect x="4" y="5" width="8" height="6" fill="#2DD4BF" />
          <rect x="6" y="6" width="4" height="4" fill="#5EEAD4" />
          <rect x="5" y="5" width="2" height="2" fill="#CCFBF1" />
          <rect x="9" y="9" width="2" height="2" fill="#0F766E" />
        </svg>
      );

    case 'mace':
      return (
        <svg
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Breeze rod handle */}
          <rect x="2" y="13" width="2" height="2" fill="#38BDF8" />
          <rect x="3" y="12" width="2" height="1" fill="#BAE6FD" />
          <rect x="4" y="11" width="2" height="1" fill="#7DD3FC" />
          <rect x="5" y="10" width="2" height="1" fill="#E0F2FE" />
          <rect x="6" y="9" width="2" height="1" fill="#38BDF8" />
          {/* Heavy core rectangular head */}
          <rect x="7" y="2" width="7" height="7" fill="#475569" />
          <rect x="8" y="3" width="5" height="5" fill="#64748B" />
          <rect x="8" y="2" width="5" height="1" fill="#94A3B8" />
          <rect x="7" y="3" width="1" height="4" fill="#94A3B8" />
          {/* Copper studs & gleam */}
          <rect x="9" y="4" width="3" height="3" fill="#CBD5E1" />
          <rect x="7" y="2" width="1" height="1" fill="#D97706" />
          <rect x="13" y="2" width="1" height="1" fill="#D97706" />
          <rect x="13" y="8" width="1" height="1" fill="#B45309" />
        </svg>
      );

    case 'bedwars':
      return (
        <svg
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Pillow */}
          <rect x="2" y="6" width="4" height="3" fill="#F8FAFC" />
          <rect x="2" y="8" width="4" height="1" fill="#CBD5E1" />
          {/* Red blanket */}
          <rect x="6" y="6" width="8" height="4" fill="#EF4444" />
          <rect x="6" y="6" width="8" height="1" fill="#F87171" />
          <rect x="6" y="9" width="8" height="1" fill="#DC2626" />
          <rect x="2" y="9" width="4" height="1" fill="#EF4444" />
          {/* Oak frame & legs */}
          <rect x="2" y="10" width="12" height="2" fill="#92400E" />
          <rect x="3" y="10" width="10" height="1" fill="#B45309" />
          <rect x="2" y="12" width="2" height="2" fill="#78350F" />
          <rect x="12" y="12" width="2" height="2" fill="#78350F" />
        </svg>
      );
  }
}
