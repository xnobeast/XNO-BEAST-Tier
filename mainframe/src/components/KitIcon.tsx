import type { KitId } from '../data/tiers';

interface KitIconProps {
  kit: KitId;
  className?: string;
}

export function KitIcon({ kit, className = 'w-8 h-8' }: KitIconProps) {
  switch (kit) {
    case 'vanilla':
      return (
        <svg
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
          className={className}
          aria-hidden="true"
        >
          {/* Obsidian / bedrock base */}
          <rect x="4" y="13" width="8" height="2" fill="#160F24" />
          <rect x="5" y="13" width="6" height="1" fill="#2E1F47" />
          <rect x="6" y="12" width="4" height="1" fill="#433066" />
          {/* Outer glass diamond outline */}
          <rect x="7" y="1" width="2" height="1" fill="#FFFFFF" />
          <rect x="6" y="2" width="1" height="1" fill="#E0F2FE" />
          <rect x="9" y="2" width="1" height="1" fill="#BAE6FD" />
          <rect x="5" y="3" width="1" height="1" fill="#FFFFFF" />
          <rect x="10" y="3" width="1" height="1" fill="#7DD3FC" />
          <rect x="4" y="4" width="1" height="2" fill="#E0F2FE" />
          <rect x="11" y="4" width="1" height="2" fill="#38BDF8" />
          <rect x="3" y="6" width="1" height="2" fill="#FFFFFF" />
          <rect x="12" y="6" width="1" height="2" fill="#0284C7" />
          <rect x="4" y="8" width="1" height="2" fill="#BAE6FD" />
          <rect x="11" y="8" width="1" height="2" fill="#0284C7" />
          <rect x="5" y="10" width="1" height="1" fill="#7DD3FC" />
          <rect x="10" y="10" width="1" height="1" fill="#0369A1" />
          <rect x="6" y="11" width="4" height="1" fill="#38BDF8" />
          {/* Inner glowing magenta/violet core */}
          <rect x="7" y="3" width="2" height="1" fill="#FAE8FF" />
          <rect x="6" y="4" width="4" height="1" fill="#F0ABFC" />
          <rect x="5" y="5" width="6" height="2" fill="#E879F9" />
          <rect x="5" y="7" width="6" height="1" fill="#D946EF" />
          <rect x="6" y="8" width="4" height="2" fill="#A21CAF" />
          <rect x="7" y="10" width="2" height="1" fill="#701A75" />
          {/* Core specular glint */}
          <rect x="6" y="5" width="1" height="2" fill="#FFFFFF" />
          <rect x="7" y="4" width="1" height="1" fill="#FFFFFF" />
          {/* Corner energy sparkles */}
          <rect x="2" y="3" width="1" height="1" fill="#F5D0FE" />
          <rect x="13" y="3" width="1" height="1" fill="#E879F9" />
          <rect x="2" y="10" width="1" height="1" fill="#7DD3FC" />
          <rect x="13" y="10" width="1" height="1" fill="#F0ABFC" />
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
          {/* Dark teal outline around blade */}
          <rect x="13" y="1" width="2" height="1" fill="#08332E" />
          <rect x="14" y="2" width="1" height="2" fill="#08332E" />
          <rect x="12" y="1" width="1" height="1" fill="#08332E" />
          <rect x="11" y="2" width="1" height="1" fill="#08332E" />
          <rect x="13" y="4" width="1" height="1" fill="#08332E" />
          <rect x="10" y="3" width="1" height="1" fill="#08332E" />
          <rect x="12" y="5" width="1" height="1" fill="#08332E" />
          <rect x="9" y="4" width="1" height="1" fill="#08332E" />
          <rect x="11" y="6" width="1" height="1" fill="#08332E" />
          <rect x="8" y="5" width="1" height="1" fill="#08332E" />
          <rect x="10" y="7" width="1" height="1" fill="#08332E" />
          <rect x="7" y="6" width="1" height="1" fill="#08332E" />
          <rect x="9" y="8" width="1" height="1" fill="#08332E" />
          <rect x="6" y="7" width="1" height="1" fill="#08332E" />
          <rect x="8" y="9" width="1" height="1" fill="#08332E" />
          {/* Blade fill & multi-tone diamond shine */}
          <rect x="12" y="2" width="2" height="2" fill="#A5F3FC" />
          <rect x="13" y="2" width="1" height="1" fill="#FFFFFF" />
          <rect x="11" y="3" width="2" height="2" fill="#5EEAD4" />
          <rect x="11" y="3" width="1" height="1" fill="#CCFBF1" />
          <rect x="10" y="4" width="2" height="2" fill="#2DD4BF" />
          <rect x="10" y="4" width="1" height="1" fill="#99F6E4" />
          <rect x="9" y="5" width="2" height="2" fill="#14B8A6" />
          <rect x="9" y="5" width="1" height="1" fill="#5EEAD4" />
          <rect x="8" y="6" width="2" height="2" fill="#2DD4BF" />
          <rect x="8" y="6" width="1" height="1" fill="#99F6E4" />
          <rect x="7" y="7" width="2" height="2" fill="#14B8A6" />
          <rect x="6" y="8" width="2" height="2" fill="#0D9488" />
          <rect x="6" y="8" width="1" height="1" fill="#2DD4BF" />
          {/* Crossguard */}
          <rect x="3" y="7" width="2" height="1" fill="#08332E" />
          <rect x="2" y="8" width="1" height="2" fill="#08332E" />
          <rect x="3" y="8" width="2" height="1" fill="#14B8A6" />
          <rect x="4" y="9" width="2" height="1" fill="#2DD4BF" />
          <rect x="5" y="10" width="2" height="1" fill="#14B8A6" />
          <rect x="6" y="11" width="2" height="2" fill="#0F766E" />
          <rect x="8" y="11" width="1" height="2" fill="#08332E" />
          <rect x="6" y="13" width="2" height="1" fill="#08332E" />
          {/* Handle & pommel */}
          <rect x="3" y="10" width="2" height="2" fill="#78350F" />
          <rect x="4" y="10" width="1" height="1" fill="#B45309" />
          <rect x="2" y="11" width="2" height="2" fill="#451A03" />
          <rect x="3" y="11" width="1" height="1" fill="#92400E" />
          <rect x="1" y="13" width="2" height="2" fill="#0D9488" />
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
          {/* Outer obsidian border */}
          <rect x="4" y="1" width="8" height="1" fill="#141115" />
          <rect x="3" y="2" width="1" height="2" fill="#141115" />
          <rect x="12" y="2" width="1" height="2" fill="#141115" />
          <rect x="2" y="4" width="1" height="9" fill="#141115" />
          <rect x="13" y="4" width="1" height="9" fill="#141115" />
          <rect x="2" y="13" width="4" height="1" fill="#141115" />
          <rect x="10" y="13" width="4" height="1" fill="#141115" />
          {/* Netherite dome & plating */}
          <rect x="4" y="2" width="8" height="2" fill="#4B454D" />
          <rect x="5" y="2" width="4" height="1" fill="#78717C" />
          <rect x="3" y="4" width="10" height="3" fill="#3B363D" />
          <rect x="4" y="4" width="3" height="2" fill="#5E5761" />
          <rect x="10" y="4" width="2" height="2" fill="#2A262B" />
          {/* Nose guard */}
          <rect x="7" y="7" width="2" height="3" fill="#4B454D" />
          <rect x="7" y="7" width="1" height="2" fill="#6B636E" />
          {/* Cheek plates */}
          <rect x="3" y="7" width="3" height="6" fill="#2E2A30" />
          <rect x="3" y="7" width="1" height="5" fill="#4B454D" />
          <rect x="10" y="7" width="3" height="6" fill="#2E2A30" />
          <rect x="12" y="7" width="1" height="5" fill="#201D22" />
          {/* Inner visor shadow */}
          <rect x="5" y="7" width="2" height="1" fill="#181519" />
          <rect x="9" y="7" width="2" height="1" fill="#181519" />
          {/* Enchantment glint */}
          <rect x="9" y="2" width="2" height="1" fill="#E879F9" />
          <rect x="8" y="3" width="2" height="1" fill="#C084FC" />
          <rect x="10" y="5" width="2" height="1" fill="#A855F7" />
          <rect x="4" y="9" width="1" height="2" fill="#C084FC" />
          <rect x="11" y="10" width="1" height="2" fill="#D946EF" />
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
          <rect x="6" y="1" width="4" height="2" fill="#92400E" />
          <rect x="7" y="1" width="2" height="1" fill="#D97706" />
          <rect x="5" y="3" width="6" height="1" fill="#E0F2FE" />
          <rect x="6" y="4" width="4" height="1" fill="#94A3B8" />
          {/* Glass flask outline */}
          <rect x="4" y="5" width="8" height="1" fill="#E0F2FE" />
          <rect x="3" y="6" width="1" height="6" fill="#BAE6FD" />
          <rect x="12" y="6" width="1" height="6" fill="#7DD3FC" />
          <rect x="4" y="12" width="1" height="1" fill="#BAE6FD" />
          <rect x="11" y="12" width="1" height="1" fill="#38BDF8" />
          <rect x="5" y="13" width="6" height="1" fill="#7DD3FC" />
          {/* Flask interior glass */}
          <rect x="4" y="6" width="8" height="1" fill="#E0F2FE" />
          {/* Bright healing potion liquid */}
          <rect x="4" y="7" width="8" height="5" fill="#F43F5E" />
          <rect x="5" y="12" width="6" height="1" fill="#E11D48" />
          <rect x="4" y="7" width="3" height="2" fill="#FDA4AF" />
          <rect x="9" y="9" width="3" height="3" fill="#BE123C" />
          <rect x="8" y="12" width="3" height="1" fill="#9F1239" />
          {/* Specular white glass reflection */}
          <rect x="5" y="6" width="1" height="4" fill="#FFFFFF" />
          <rect x="6" y="8" width="1" height="1" fill="#FFE4E6" />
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
          {/* Wooden shaft with dark outline */}
          <rect x="2" y="13" width="2" height="2" fill="#451A03" />
          <rect x="2" y="13" width="1" height="1" fill="#92400E" />
          <rect x="3" y="12" width="2" height="1" fill="#78350F" />
          <rect x="4" y="11" width="2" height="1" fill="#92400E" />
          <rect x="5" y="10" width="2" height="1" fill="#78350F" />
          <rect x="6" y="9" width="2" height="1" fill="#92400E" />
          <rect x="7" y="8" width="2" height="1" fill="#78350F" />
          <rect x="8" y="7" width="2" height="1" fill="#92400E" />
          <rect x="9" y="6" width="2" height="1" fill="#78350F" />
          <rect x="11" y="4" width="2" height="2" fill="#451A03" />
          <rect x="11" y="4" width="1" height="1" fill="#B45309" />
          {/* Diamond axe blade dark edge */}
          <rect x="7" y="1" width="5" height="1" fill="#08332E" />
          <rect x="5" y="2" width="2" height="1" fill="#08332E" />
          <rect x="4" y="3" width="1" height="4" fill="#08332E" />
          <rect x="5" y="7" width="2" height="1" fill="#08332E" />
          <rect x="12" y="2" width="2" height="1" fill="#08332E" />
          <rect x="13" y="3" width="1" height="4" fill="#08332E" />
          {/* Cyan axe head multi-tone shading */}
          <rect x="7" y="2" width="5" height="2" fill="#5EEAD4" />
          <rect x="6" y="3" width="5" height="2" fill="#2DD4BF" />
          <rect x="5" y="3" width="2" height="4" fill="#A5F3FC" />
          <rect x="5" y="4" width="1" height="2" fill="#FFFFFF" />
          <rect x="7" y="5" width="4" height="2" fill="#14B8A6" />
          <rect x="11" y="3" width="2" height="3" fill="#0D9488" />
          <rect x="9" y="6" width="3" height="2" fill="#0F766E" />
          <rect x="6" y="6" width="2" height="1" fill="#2DD4BF" />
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
          <rect x="8" y="1" width="2" height="1" fill="#22C55E" />
          <rect x="8" y="2" width="3" height="1" fill="#4ADE80" />
          {/* Dark gold outline */}
          <rect x="4" y="3" width="3" height="1" fill="#854D0E" />
          <rect x="9" y="3" width="3" height="1" fill="#854D0E" />
          <rect x="2" y="5" width="1" height="6" fill="#854D0E" />
          <rect x="13" y="5" width="1" height="6" fill="#854D0E" />
          <rect x="3" y="11" width="1" height="2" fill="#854D0E" />
          <rect x="12" y="11" width="1" height="2" fill="#854D0E" />
          <rect x="4" y="13" width="8" height="1" fill="#854D0E" />
          {/* Apple body 4-tone gold */}
          <rect x="4" y="4" width="3" height="1" fill="#FEF08A" />
          <rect x="9" y="4" width="3" height="1" fill="#FACC15" />
          <rect x="3" y="5" width="10" height="6" fill="#FACC15" />
          <rect x="4" y="11" width="8" height="2" fill="#EAB308" />
          {/* Highlights & warm shading */}
          <rect x="4" y="5" width="3" height="3" fill="#FEF9C3" />
          <rect x="5" y="5" width="1" height="2" fill="#FFFFFF" />
          <rect x="10" y="6" width="3" height="5" fill="#CA8A04" />
          <rect x="8" y="11" width="4" height="2" fill="#CA8A04" />
          <rect x="5" y="12" width="4" height="1" fill="#D97706" />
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
          {/* Dark obsidian-emerald pearl rim */}
          <rect x="5" y="1" width="6" height="1" fill="#022C22" />
          <rect x="3" y="2" width="2" height="1" fill="#022C22" />
          <rect x="11" y="2" width="2" height="1" fill="#022C22" />
          <rect x="2" y="3" width="1" height="2" fill="#022C22" />
          <rect x="13" y="3" width="1" height="2" fill="#022C22" />
          <rect x="1" y="5" width="1" height="6" fill="#022C22" />
          <rect x="14" y="5" width="1" height="6" fill="#022C22" />
          <rect x="2" y="11" width="1" height="2" fill="#022C22" />
          <rect x="13" y="11" width="1" height="2" fill="#022C22" />
          <rect x="3" y="13" width="2" height="1" fill="#022C22" />
          <rect x="11" y="13" width="2" height="1" fill="#022C22" />
          <rect x="5" y="14" width="6" height="1" fill="#022C22" />
          {/* Deep outer orb */}
          <rect x="5" y="2" width="6" height="12" fill="#065F46" />
          <rect x="3" y="3" width="10" height="10" fill="#065F46" />
          <rect x="2" y="5" width="12" height="6" fill="#0F766E" />
          {/* Glowing teal core */}
          <rect x="4" y="4" width="8" height="8" fill="#0D9488" />
          <rect x="5" y="5" width="6" height="6" fill="#14B8A6" />
          <rect x="6" y="6" width="4" height="4" fill="#2DD4BF" />
          <rect x="7" y="7" width="2" height="2" fill="#5EEAD4" />
          {/* Specular orb shine */}
          <rect x="4" y="4" width="2" height="2" fill="#99F6E4" />
          <rect x="5" y="5" width="1" height="1" fill="#FFFFFF" />
          <rect x="9" y="10" width="3" height="2" fill="#047857" />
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
          <rect x="1" y="13" width="2" height="2" fill="#0369A1" />
          <rect x="1" y="13" width="1" height="1" fill="#7DD3FC" />
          <rect x="2" y="12" width="2" height="1" fill="#38BDF8" />
          <rect x="3" y="11" width="2" height="1" fill="#BAE6FD" />
          <rect x="4" y="10" width="2" height="1" fill="#7DD3FC" />
          <rect x="5" y="9" width="2" height="1" fill="#E0F2FE" />
          <rect x="6" y="8" width="2" height="1" fill="#38BDF8" />
          {/* Heavy core rectangular head outline */}
          <rect x="6" y="1" width="9" height="1" fill="#1E293B" />
          <rect x="6" y="2" width="1" height="7" fill="#1E293B" />
          <rect x="14" y="2" width="1" height="7" fill="#1E293B" />
          <rect x="7" y="8" width="8" height="1" fill="#1E293B" />
          {/* Heavy core steel fill */}
          <rect x="7" y="2" width="7" height="6" fill="#475569" />
          <rect x="7" y="2" width="6" height="1" fill="#94A3B8" />
          <rect x="7" y="3" width="1" height="4" fill="#94A3B8" />
          <rect x="8" y="3" width="5" height="4" fill="#64748B" />
          <rect x="9" y="4" width="3" height="2" fill="#CBD5E1" />
          <rect x="9" y="4" width="1" height="1" fill="#FFFFFF" />
          {/* Copper corner rivets */}
          <rect x="7" y="2" width="1" height="1" fill="#F59E0B" />
          <rect x="13" y="2" width="1" height="1" fill="#D97706" />
          <rect x="13" y="7" width="1" height="1" fill="#B45309" />
        </svg>
      );
  }
}
