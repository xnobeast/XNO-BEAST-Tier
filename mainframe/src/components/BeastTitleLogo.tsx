interface BeastGlyphSpec {
  width: number;
  body: string;
  className?: string;
  fillRule?: 'evenodd' | 'nonzero';
}

// Unified 130-unit tall coordinate system:
// Cap height: y = 28..114 (overshoot horns/A-peak up to y = 2..28)
// Forward italic slant: ~12.5 deg (top shifted right ~18 units vs bottom)
const BEAST_GLYPHS: Record<string, BeastGlyphSpec> = {
  X: {
    width: 112,
    className: '-mr-[0.04em]',
    fillRule: 'nonzero',
    body: [
      'M26 2 C17 18, 18 33, 27 42',
      'L48 70 L20 114 L5 114 L38 68',
      'L12 34 C4 23, 8 9, 26 2 Z',
      'M78 28 L108 28 L98 40 L84 40 L67 65 L96 114 L68 114 L52 84 L31 114 L18 114 L46 72 L24 38 L52 38 L60 52 L78 28 Z',
    ].join(' '),
  },
  N: {
    width: 92,
    className: '-mx-[0.02em]',
    body: 'M24 28 L49 28 L65 76 L73 28 L91 28 L77 114 L54 114 L38 64 L30 114 L8 114 L19 42 L8 28 Z',
  },
  O: {
    width: 94,
    className: '-mx-[0.02em]',
    body: [
      'M32 28 L82 28 L91 41 L79 102 L65 114 L16 114 L7 100 L19 40 Z',
      'M41 46 L34 46 L25 96 L31 96 L59 96 L65 96 L73 46 L67 46 Z',
    ].join(' '),
  },
  _: {
    width: 48,
    className: 'mx-[0.02em]',
    body: 'M8 101 L46 101 L41 114 L2 114 Z',
  },
  B: {
    width: 102,
    className: '-mr-[0.03em]',
    body: [
      'M18 4 C10 19, 13 33, 25 40',
      'L12 104 L2 114 L64 114 L82 102 L87 77 L75 68 L91 58 L95 38 L80 28 L35 28',
      'C23 23, 19 14, 18 4 Z',
      'M43 44 L69 44 L73 49 L70 59 L63 63 L39 63 Z',
      'M36 78 L63 78 L68 83 L65 95 L57 99 L32 99 Z',
    ].join(' '),
  },
  E: {
    width: 82,
    className: '-mx-[0.03em]',
    body: 'M24 28 L81 28 L75 43 L44 43 L41 62 L69 62 L65 77 L38 77 L35 98 L69 98 L63 114 L10 114 L21 43 L11 28 Z',
  },
  A: {
    width: 98,
    className: '-mx-[0.04em]',
    body: [
      'M62 12 L94 114 L70 114 L64 91 L34 91 L22 114 L2 114 L49 12 Z',
      'M56 44 L41 75 L60 75 Z',
    ].join(' '),
  },
  S: {
    width: 84,
    className: '-mx-[0.03em]',
    body: 'M31 28 L82 28 L76 47 L59 41 L42 43 L38 54 L76 68 L71 102 L54 114 L6 114 L12 94 L30 99 L49 97 L52 82 L15 68 L20 38 Z',
  },
  T: {
    width: 108,
    className: '-ml-[0.03em]',
    body: 'M16 28 L84 28 C94 23, 98 14, 100 3 C108 18, 105 34, 91 44 L67 44 L53 114 L30 114 L44 44 L8 44 Z',
  },
};

interface BeastTitleLogoProps {
  text: string;
}

export function BeastTitleLogo({ text }: BeastTitleLogoProps) {
  const chars = text.split('');

  return (
    <div
      className="inline-flex items-end justify-center max-w-[94vw]"
      aria-label={text}
    >
      {chars.map((char, idx) => {
        const glyph = BEAST_GLYPHS[char.toUpperCase()];
        if (!glyph) {
          return (
            <span
              key={`${char}-${idx}`}
              className="pb-letter inline-block opacity-0 font-black italic uppercase"
              style={{
                fontSize: 'clamp(32px, 9vw, 102px)',
                lineHeight: 1,
                animation: `pbLetterReveal 1.6s ease-out ${0.2 + idx * 0.14}s forwards`,
              }}
            >
              {char}
            </span>
          );
        }

        return (
          <svg
            key={`${char}-${idx}`}
            viewBox={`0 0 ${glyph.width} 130`}
            className={`pb-letter block opacity-0 shrink-0 ${glyph.className ?? ''}`}
            style={{
              height: 'clamp(34px, 11vw, 136px)',
              width: 'auto',
              animation: `pbLetterReveal 1.6s ease-out ${0.2 + idx * 0.14}s forwards`,
            }}
            aria-hidden="true"
          >
            <path
              d={glyph.body}
              fill="currentColor"
              fillRule={glyph.fillRule ?? 'evenodd'}
            />
          </svg>
        );
      })}
    </div>
  );
}
