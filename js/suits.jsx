/* global React */

const SUITS = {
  fire:  { name: "Fire",  shape: "triangle", hex: "#B23A2C", soft: "#E8A398", tint: "#F4D9D2" },
  ocean: { name: "Ocean", shape: "circle",   hex: "#2A5C86", soft: "#9CB9D1", tint: "#D7E2EC" },
  sun:   { name: "Sun",   shape: "square",   hex: "#C28628", soft: "#E8C896", tint: "#F2E2C2" },
  leaf:  { name: "Leaf",  shape: "star",     hex: "#3E6F4E", soft: "#A6C2AE", tint: "#D6E2D8" },
};

const SPECIALS = {
  MIRROR: { name: "Mirror", count: 8, hex: "#6D4FA0", soft: "#C4B5DD", tint: "#E5DDF0" },
  CLEAR:  { name: "Clear",  count: 4, hex: "#1F6F6F", soft: "#9FC6C4", tint: "#D5E5E4" },
  SKIP:   { name: "Skip",   count: 4, hex: "#444444", soft: "#A8A8A8", tint: "#E2E2E2" },
};

function SuitGlyph({ suit, size = 24, fill, stroke, strokeWidth = 0, style, title }) {
  const meta = SUITS[suit];
  const f = fill ?? meta.hex;
  const s = stroke ?? "none";
  const common = { fill: f, stroke: s, strokeWidth, strokeLinejoin: "round" };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={title ? "img" : "presentation"}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      style={{ display: "block", flexShrink: 0, ...style }}
    >
      {meta.shape === "triangle" && <polygon points="50,10 92,86 8,86" {...common} />}
      {meta.shape === "circle"   && <circle cx="50" cy="50" r="42" {...common} />}
      {meta.shape === "square"   && <rect x="12" y="12" width="76" height="76" rx="6" {...common} />}
      {meta.shape === "star"     && (
        <polygon points="50,6 60,40 94,50 60,60 50,94 40,60 6,50 40,40" {...common} />
      )}
    </svg>
  );
}

function SpecialGlyph({ kind, size = 40, fill = "#fff", stroke, strokeWidth = 0, style }) {
  const common = { fill, stroke: stroke ?? "none", strokeWidth, strokeLinejoin: "round", strokeLinecap: "round" };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      style={{ display: "block", flexShrink: 0, ...style }}
    >
      {kind === "MIRROR" && (
        <g {...common}>
          <path d="M22 30 L42 30 L42 22 L58 36 L42 50 L42 42 L22 42 Z" />
          <path d="M78 70 L58 70 L58 78 L42 64 L58 50 L58 58 L78 58 Z" />
        </g>
      )}
      {kind === "CLEAR" && (
        <g {...common}>
          <path d="M22 28 L28 22 L50 44 L72 22 L78 28 L56 50 L78 72 L72 78 L50 56 L28 78 L22 72 L44 50 Z" />
        </g>
      )}
      {kind === "SKIP" && (
        <g>
          <circle cx="50" cy="50" r="32" fill="none" stroke={fill} strokeWidth="9" />
          <line x1="28" y1="28" x2="72" y2="72" stroke={fill} strokeWidth="9" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

Object.assign(window, { SUITS, SPECIALS, SuitGlyph, SpecialGlyph });
