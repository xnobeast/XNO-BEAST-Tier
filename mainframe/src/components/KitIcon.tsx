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
          {/* Minecraft End Crystal item (floating faceted magenta/pink crystal + glass diamond halo) */}
          {/* Dark plum outline */}
          <rect x="7" y="0" width="2" height="1" fill="#4A044E" />
          <rect x="5" y="1" width="2" height="1" fill="#4A044E" />
          <rect x="9" y="1" width="2" height="1" fill="#4A044E" />
          <rect x="4" y="2" width="1" height="1" fill="#4A044E" />
          <rect x="11" y="2" width="1" height="1" fill="#4A044E" />
          <rect x="3" y="3" width="1" height="2" fill="#4A044E" />
          <rect x="12" y="3" width="1" height="2" fill="#4A044E" />
          <rect x="2" y="5" width="1" height="6" fill="#4A044E" />
          <rect x="13" y="5" width="1" height="6" fill="#4A044E" />
          <rect x="3" y="11" width="1" height="2" fill="#4A044E" />
          <rect x="12" y="11" width="1" height="2" fill="#4A044E" />
          <rect x="4" y="13" width="1" height="1" fill="#4A044E" />
          <rect x="11" y="13" width="1" height="1" fill="#4A044E" />
          <rect x="5" y="14" width="2" height="1" fill="#4A044E" />
          <rect x="9" y="14" width="2" height="1" fill="#4A044E" />
          <rect x="7" y="15" width="2" height="1" fill="#4A044E" />

          {/* Outer pink-white glass frame */}
          <rect x="7" y="1" width="2" height="1" fill="#FFFFFF" />
          <rect x="5" y="2" width="6" height="1" fill="#FCE7F3" />
          <rect x="4" y="3" width="8" height="2" fill="#FBCFE8" />
          <rect x="3" y="5" width="10" height="6" fill="#F9A8D4" />
          <rect x="4" y="11" width="8" height="2" fill="#F472B6" />
          <rect x="5" y="13" width="6" height="1" fill="#DB2777" />
          <rect x="7" y="14" width="2" height="1" fill="#BE185D" />

          {/* Crisp white specular glass facets */}
          <rect x="5" y="2" width="2" height="1" fill="#FFFFFF" />
          <rect x="4" y="3" width="2" height="2" fill="#FFFFFF" />
          <rect x="3" y="5" width="1" height="3" fill="#FDF2F8" />
          <rect x="11" y="4" width="1" height="3" fill="#F472B6" />
          <rect x="12" y="7" width="1" height="4" fill="#DB2777" />

          {/* Inner glowing magenta core */}
          <rect x="7" y="3" width="2" height="1" fill="#FAE8FF" />
          <rect x="6" y="4" width="4" height="2" fill="#F0ABFC" />
          <rect x="5" y="6" width="6" height="4" fill="#E879F9" />
          <rect x="6" y="10" width="4" height="2" fill="#C026D3" />
          <rect x="7" y="12" width="2" height="1" fill="#86198F" />

          {/* Bright white-magenta crystal heart */}
          <rect x="6" y="5" width="2" height="2" fill="#FFFFFF" />
          <rect x="8" y="6" width="2" height="2" fill="#F5D0FE" />
          <rect x="6" y="8" width="2" height="2" fill="#D946EF" />
          <rect x="8" y="8" width="2" height="2" fill="#A21CAF" />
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
          {/* Authentic Minecraft diamond_sword.png 16x16 pixel map */}
          {/* Tip & dark teal outline */}
          <rect x="13" y="0" width="3" height="1" fill="#0A3C38" />
          <rect x="15" y="1" width="1" height="2" fill="#0A3C38" />
          <rect x="12" y="1" width="1" height="1" fill="#0A3C38" />
          <rect x="11" y="2" width="1" height="1" fill="#0A3C38" />
          <rect x="14" y="3" width="1" height="1" fill="#0A3C38" />
          <rect x="10" y="3" width="1" height="1" fill="#0A3C38" />
          <rect x="13" y="4" width="1" height="1" fill="#0A3C38" />
          <rect x="9" y="4" width="1" height="1" fill="#0A3C38" />
          <rect x="12" y="5" width="1" height="1" fill="#0A3C38" />
          <rect x="8" y="5" width="1" height="1" fill="#0A3C38" />
          <rect x="11" y="6" width="1" height="1" fill="#0A3C38" />
          <rect x="7" y="6" width="1" height="1" fill="#0A3C38" />
          <rect x="10" y="7" width="1" height="1" fill="#0A3C38" />
          <rect x="6" y="7" width="1" height="1" fill="#0A3C38" />
          <rect x="9" y="8" width="1" height="1" fill="#0A3C38" />
          <rect x="5" y="8" width="1" height="1" fill="#0A3C38" />
          <rect x="8" y="9" width="1" height="1" fill="#0A3C38" />

          {/* Diamond blade bright edge & core */}
          <rect x="13" y="1" width="2" height="2" fill="#A8FFF4" />
          <rect x="14" y="1" width="1" height="1" fill="#FFFFFF" />
          <rect x="12" y="2" width="1" height="1" fill="#A8FFF4" />
          <rect x="13" y="3" width="1" height="1" fill="#20C5B5" />
          <rect x="11" y="3" width="2" height="1" fill="#33EBCB" />
          <rect x="12" y="4" width="1" height="1" fill="#15897E" />
          <rect x="10" y="4" width="2" height="1" fill="#A8FFF4" />
          <rect x="11" y="5" width="1" height="1" fill="#20C5B5" />
          <rect x="9" y="5" width="2" height="1" fill="#33EBCB" />
          <rect x="10" y="6" width="1" height="1" fill="#15897E" />
          <rect x="8" y="6" width="2" height="1" fill="#A8FFF4" />
          <rect x="9" y="7" width="1" height="1" fill="#20C5B5" />
          <rect x="7" y="7" width="2" height="1" fill="#33EBCB" />
          <rect x="8" y="8" width="1" height="1" fill="#15897E" />
          <rect x="6" y="8" width="2" height="1" fill="#33EBCB" />
          <rect x="7" y="9" width="1" height="1" fill="#20C5B5" />

          {/* Flared crossguard */}
          <rect x="2" y="6" width="2" height="1" fill="#0A3C38" />
          <rect x="1" y="7" width="1" height="2" fill="#0A3C38" />
          <rect x="4" y="7" width="1" height="1" fill="#0A3C38" />
          <rect x="2" y="7" width="2" height="2" fill="#20C5B5" />
          <rect x="2" y="7" width="1" height="1" fill="#33EBCB" />
          <rect x="3" y="8" width="2" height="2" fill="#15897E" />
          <rect x="5" y="9" width="2" height="2" fill="#20C5B5" />
          <rect x="6" y="10" width="2" height="2" fill="#15897E" />
          <rect x="7" y="11" width="2" height="2" fill="#20C5B5" />
          <rect x="8" y="12" width="1" height="2" fill="#0A3C38" />
          <rect x="6" y="13" width="2" height="1" fill="#0A3C38" />
          <rect x="9" y="11" width="1" height="2" fill="#0A3C38" />

          {/* Wooden handle */}
          <rect x="4" y="10" width="1" height="1" fill="#49260C" />
          <rect x="3" y="10" width="1" height="1" fill="#8B5A2B" />
          <rect x="3" y="11" width="2" height="1" fill="#6B4226" />
          <rect x="2" y="11" width="1" height="1" fill="#49260C" />
          <rect x="2" y="12" width="2" height="1" fill="#8B5A2B" />
          <rect x="4" y="12" width="1" height="1" fill="#49260C" />

          {/* Diamond pommel */}
          <rect x="0" y="13" width="1" height="3" fill="#0A3C38" />
          <rect x="1" y="15" width="2" height="1" fill="#0A3C38" />
          <rect x="1" y="13" width="2" height="2" fill="#20C5B5" />
          <rect x="1" y="13" width="1" height="1" fill="#A8FFF4" />
          <rect x="3" y="13" width="1" height="2" fill="#0A3C38" />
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
          {/* Authentic Minecraft netherite_helmet.png silhouette with warm dark bronze-charcoal palette */}
          <rect x="4" y="2" width="8" height="1" fill="#171416" />
          <rect x="3" y="3" width="1" height="2" fill="#171416" />
          <rect x="12" y="3" width="1" height="2" fill="#171416" />
          <rect x="2" y="5" width="1" height="9" fill="#171416" />
          <rect x="13" y="5" width="1" height="9" fill="#171416" />
          <rect x="3" y="13" width="3" height="1" fill="#171416" />
          <rect x="10" y="13" width="3" height="1" fill="#171416" />
          <rect x="5" y="10" width="1" height="3" fill="#171416" />
          <rect x="10" y="10" width="1" height="3" fill="#171416" />

          {/* Helmet crown & beveled brow */}
          <rect x="4" y="3" width="8" height="2" fill="#4C4146" />
          <rect x="5" y="3" width="5" height="1" fill="#6E6067" />
          <rect x="3" y="5" width="10" height="3" fill="#3B3236" />
          <rect x="4" y="5" width="4" height="2" fill="#594C52" />
          <rect x="10" y="5" width="2" height="2" fill="#2A2327" />

          {/* T-visor nose guard & cheek plates */}
          <rect x="7" y="7" width="2" height="3" fill="#594C52" />
          <rect x="7" y="8" width="1" height="2" fill="#6E6067" />
          <rect x="3" y="8" width="2" height="5" fill="#3B3236" />
          <rect x="3" y="8" width="1" height="4" fill="#594C52" />
          <rect x="11" y="8" width="2" height="5" fill="#2A2327" />
          <rect x="12" y="8" width="1" height="4" fill="#1F1A1D" />

          {/* Visor shadow cutout */}
          <rect x="5" y="8" width="2" height="1" fill="#171416" />
          <rect x="9" y="8" width="2" height="1" fill="#171416" />

          {/* Subtle Netherite enchantment shimmer */}
          <rect x="9" y="3" width="2" height="1" fill="#C084FC" />
          <rect x="8" y="4" width="2" height="1" fill="#A855F7" />
          <rect x="10" y="6" width="2" height="1" fill="#A855F7" />
          <rect x="4" y="10" width="1" height="2" fill="#C084FC" />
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
          {/* Authentic Minecraft splash_potion.png rounded flask + cork + Healing II liquid */}
          {/* Cork */}
          <rect x="6" y="1" width="4" height="2" fill="#8B5A2B" />
          <rect x="7" y="1" width="2" height="1" fill="#C0854B" />
          <rect x="6" y="2" width="1" height="1" fill="#5C3A1B" />

          {/* Flared bottle rim & neck */}
          <rect x="5" y="3" width="6" height="1" fill="#F8FAFC" />
          <rect x="5" y="3" width="1" height="1" fill="#94A3B8" />
          <rect x="10" y="3" width="1" height="1" fill="#64748B" />
          <rect x="6" y="4" width="4" height="1" fill="#CBD5E1" />

          {/* Dark slate bottle outline */}
          <rect x="4" y="5" width="8" height="1" fill="#475569" />
          <rect x="3" y="6" width="1" height="6" fill="#475569" />
          <rect x="12" y="6" width="1" height="6" fill="#334155" />
          <rect x="4" y="12" width="1" height="1" fill="#475569" />
          <rect x="11" y="12" width="1" height="1" fill="#334155" />
          <rect x="5" y="13" width="6" height="1" fill="#334155" />

          {/* Glass highlights & empty upper flask */}
          <rect x="4" y="6" width="8" height="1" fill="#E2E8F0" />
          <rect x="5" y="5" width="6" height="1" fill="#F8FAFC" />

          {/* Bright rose-crimson Healing II liquid */}
          <rect x="4" y="7" width="8" height="5" fill="#F43F5E" />
          <rect x="5" y="12" width="6" height="1" fill="#E11D48" />
          <rect x="4" y="7" width="3" height="3" fill="#FB7185" />
          <rect x="9" y="9" width="3" height="3" fill="#BE123C" />
          <rect x="7" y="11" width="4" height="2" fill="#9F1239" />

          {/* Crisp glass specular gleam */}
          <rect x="5" y="6" width="1" height="4" fill="#FFFFFF" />
          <rect x="6" y="9" width="1" height="1" fill="#FFE4E6" />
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
          {/* Authentic Minecraft diamond_axe.png: handle goes to top-right, blade hangs left/top */}
          {/* Wooden handle outline & brown wood */}
          <rect x="1" y="14" width="2" height="1" fill="#49260C" />
          <rect x="2" y="13" width="2" height="1" fill="#6B4226" />
          <rect x="3" y="12" width="2" height="1" fill="#8B5A2B" />
          <rect x="4" y="11" width="2" height="1" fill="#6B4226" />
          <rect x="5" y="10" width="2" height="1" fill="#8B5A2B" />
          <rect x="6" y="9" width="2" height="1" fill="#6B4226" />
          <rect x="7" y="8" width="2" height="1" fill="#8B5A2B" />
          <rect x="8" y="7" width="2" height="1" fill="#6B4226" />
          <rect x="9" y="6" width="2" height="1" fill="#8B5A2B" />
          <rect x="10" y="5" width="2" height="1" fill="#6B4226" />
          <rect x="11" y="3" width="2" height="2" fill="#8B5A2B" />
          <rect x="12" y="2" width="2" height="2" fill="#49260C" />
          <rect x="12" y="3" width="1" height="1" fill="#6B4226" />

          {/* Axe head dark teal outline */}
          <rect x="5" y="1" width="5" height="1" fill="#0A3C38" />
          <rect x="4" y="2" width="1" height="2" fill="#0A3C38" />
          <rect x="3" y="4" width="1" height="3" fill="#0A3C38" />
          <rect x="4" y="7" width="3" height="1" fill="#0A3C38" />
          <rect x="10" y="2" width="1" height="2" fill="#0A3C38" />
          <rect x="7" y="6" width="2" height="1" fill="#0A3C38" />

          {/* Sweeping cyan diamond blade fill */}
          <rect x="5" y="2" width="5" height="2" fill="#33EBCB" />
          <rect x="4" y="4" width="6" height="2" fill="#20C5B5" />
          <rect x="4" y="6" width="3" height="1" fill="#15897E" />
          <rect x="8" y="4" width="2" height="2" fill="#15897E" />

          {/* Bright razor edge highlight */}
          <rect x="5" y="2" width="3" height="1" fill="#A8FFF4" />
          <rect x="4" y="4" width="2" height="2" fill="#A8FFF4" />
          <rect x="4" y="4" width="1" height="1" fill="#FFFFFF" />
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
          {/* Authentic Minecraft golden_apple.png: notched plump gold apple + curved brown stem */}
          {/* Stem */}
          <rect x="8" y="1" width="2" height="1" fill="#78350F" />
          <rect x="7" y="2" width="2" height="1" fill="#92400E" />
          <rect x="7" y="3" width="1" height="1" fill="#451A03" />

          {/* Dark golden-brown outline */}
          <rect x="4" y="3" width="3" height="1" fill="#854D0E" />
          <rect x="9" y="3" width="3" height="1" fill="#854D0E" />
          <rect x="7" y="4" width="2" height="1" fill="#854D0E" />
          <rect x="3" y="4" width="1" height="1" fill="#854D0E" />
          <rect x="12" y="4" width="1" height="1" fill="#854D0E" />
          <rect x="2" y="5" width="1" height="6" fill="#854D0E" />
          <rect x="13" y="5" width="1" height="6" fill="#854D0E" />
          <rect x="3" y="11" width="1" height="2" fill="#854D0E" />
          <rect x="12" y="11" width="1" height="2" fill="#854D0E" />
          <rect x="4" y="13" width="2" height="1" fill="#854D0E" />
          <rect x="10" y="13" width="2" height="1" fill="#854D0E" />
          <rect x="6" y="14" width="4" height="1" fill="#854D0E" />

          {/* 5-tone golden apple body */}
          <rect x="4" y="4" width="3" height="1" fill="#FEF08A" />
          <rect x="9" y="4" width="3" height="1" fill="#FACC15" />
          <rect x="3" y="5" width="10" height="6" fill="#FACC15" />
          <rect x="4" y="11" width="8" height="2" fill="#EAB308" />
          <rect x="6" y="13" width="4" height="1" fill="#CA8A04" />

          {/* Specular gleam & warm bottom-right shadow */}
          <rect x="4" y="5" width="3" height="3" fill="#FEF9C3" />
          <rect x="5" y="5" width="1" height="2" fill="#FFFFFF" />
          <rect x="10" y="6" width="3" height="5" fill="#CA8A04" />
          <rect x="8" y="11" width="4" height="2" fill="#B45309" />
          <rect x="5" y="12" width="4" height="1" fill="#CA8A04" />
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
          {/* Authentic Minecraft ender_pearl.png: deep emerald-black orb with glowing cyan core */}
          <rect x="5" y="1" width="6" height="1" fill="#03221D" />
          <rect x="3" y="2" width="2" height="1" fill="#03221D" />
          <rect x="11" y="2" width="2" height="1" fill="#03221D" />
          <rect x="2" y="3" width="1" height="2" fill="#03221D" />
          <rect x="13" y="3" width="1" height="2" fill="#03221D" />
          <rect x="1" y="5" width="1" height="6" fill="#03221D" />
          <rect x="14" y="5" width="1" height="6" fill="#03221D" />
          <rect x="2" y="11" width="1" height="2" fill="#03221D" />
          <rect x="13" y="11" width="1" height="2" fill="#03221D" />
          <rect x="3" y="13" width="2" height="1" fill="#03221D" />
          <rect x="11" y="13" width="2" height="1" fill="#03221D" />
          <rect x="5" y="14" width="6" height="1" fill="#03221D" />

          {/* Concentric emerald-teal orb layers */}
          <rect x="5" y="2" width="6" height="12" fill="#064E3B" />
          <rect x="3" y="3" width="10" height="10" fill="#064E3B" />
          <rect x="2" y="5" width="12" height="6" fill="#047857" />
          <rect x="4" y="4" width="8" height="8" fill="#0D9488" />
          <rect x="5" y="5" width="6" height="6" fill="#14B8A6" />
          <rect x="6" y="6" width="4" height="4" fill="#2DD4BF" />
          <rect x="7" y="7" width="2" height="2" fill="#5EEAD4" />

          {/* Pearl shine */}
          <rect x="4" y="4" width="2" height="2" fill="#99F6E4" />
          <rect x="5" y="5" width="1" height="1" fill="#FFFFFF" />
          <rect x="10" y="9" width="3" height="2" fill="#03221D" fillOpacity="0.45" />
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
          {/* Authentic Minecraft 1.21 Mace: Breeze Rod shaft + Heavy Core chamfered head */}
          {/* Breeze Rod shaft outline & swirl bands */}
          <rect x="0" y="13" width="1" height="3" fill="#1E1B4B" />
          <rect x="1" y="15" width="2" height="1" fill="#1E1B4B" />
          <rect x="1" y="12" width="1" height="1" fill="#312E81" />
          <rect x="3" y="14" width="1" height="1" fill="#312E81" />
          <rect x="2" y="11" width="1" height="1" fill="#312E81" />
          <rect x="4" y="13" width="1" height="1" fill="#312E81" />
          <rect x="3" y="10" width="1" height="1" fill="#312E81" />
          <rect x="5" y="12" width="1" height="1" fill="#312E81" />
          <rect x="4" y="9" width="1" height="1" fill="#312E81" />
          <rect x="6" y="11" width="1" height="1" fill="#312E81" />
          <rect x="5" y="8" width="1" height="1" fill="#312E81" />
          <rect x="7" y="10" width="1" height="1" fill="#312E81" />

          {/* Breeze Rod icy lavender-blue body */}
          <rect x="1" y="13" width="2" height="2" fill="#818CF8" />
          <rect x="1" y="13" width="1" height="1" fill="#E0E7FF" />
          <rect x="2" y="12" width="2" height="2" fill="#A5B4FC" />
          <rect x="3" y="11" width="2" height="2" fill="#6366F1" />
          <rect x="3" y="11" width="1" height="1" fill="#EEF2FF" />
          <rect x="4" y="10" width="2" height="2" fill="#C7D2FE" />
          <rect x="5" y="9" width="2" height="2" fill="#818CF8" />
          <rect x="5" y="9" width="1" height="1" fill="#EEF2FF" />
          <rect x="6" y="8" width="2" height="2" fill="#A5B4FC" />

          {/* Chamfered Heavy Core Head outline */}
          <rect x="7" y="0" width="7" height="1" fill="#0F172A" />
          <rect x="6" y="1" width="1" height="1" fill="#0F172A" />
          <rect x="14" y="1" width="1" height="1" fill="#0F172A" />
          <rect x="5" y="2" width="1" height="6" fill="#0F172A" />
          <rect x="15" y="2" width="1" height="6" fill="#0F172A" />
          <rect x="6" y="8" width="1" height="1" fill="#0F172A" />
          <rect x="14" y="8" width="1" height="1" fill="#0F172A" />
          <rect x="7" y="9" width="7" height="1" fill="#0F172A" />

          {/* Heavy Core basalt-steel outer bevel */}
          <rect x="7" y="1" width="7" height="8" fill="#475569" />
          <rect x="6" y="2" width="9" height="6" fill="#475569" />

          {/* Top & left bright forged steel highlights */}
          <rect x="7" y="1" width="6" height="1" fill="#CBD5E1" />
          <rect x="6" y="2" width="1" height="5" fill="#94A3B8" />
          <rect x="7" y="2" width="5" height="1" fill="#94A3B8" />
          <rect x="7" y="3" width="1" height="3" fill="#64748B" />

          {/* Bottom & right deep basalt shadow */}
          <rect x="8" y="8" width="6" height="1" fill="#1E293B" />
          <rect x="14" y="2" width="1" height="6" fill="#1E293B" />
          <rect x="13" y="3" width="1" height="5" fill="#334155" />

          {/* Recessed Heavy Core inner square & copper/bronze accents */}
          <rect x="9" y="3" width="3" height="3" fill="#1E293B" />
          <rect x="10" y="4" width="1" height="1" fill="#94A3B8" />
          <rect x="9" y="3" width="1" height="1" fill="#64748B" />
          <rect x="12" y="2" width="1" height="1" fill="#D97706" />
          <rect x="7" y="7" width="2" height="1" fill="#B45309" />
          <rect x="8" y="6" width="1" height="1" fill="#D97706" />
        </svg>
      );
  }
}
