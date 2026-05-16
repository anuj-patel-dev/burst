/* global React, SUITS, SPECIALS, SuitGlyph, SpecialGlyph */

const CREAM = "#F4EDDF";
const INK = "#1A1A1F";
const INK_40 = "rgba(26,26,31,0.4)";

function MiniNumberCard({ n, suit, scale = 0.55 }) {
  const c = SUITS[suit];
  const W = 200 * scale, H = 280 * scale;
  return (
    <div
      className="mini-card"
      role="img"
      aria-label={`${c.name} ${n}`}
      style={{
        width: W, height: H, borderRadius: 10,
        background: CREAM, border: `1px solid ${INK}`,
        boxShadow: "0 1px 0 rgba(0,0,0,0.04), 0 6px 18px -10px rgba(20,20,30,0.25)",
        position: "relative", overflow: "hidden", flexShrink: 0,
        fontFamily: "'Archivo', sans-serif",
      }}
    >
      <div style={{ position: "absolute", inset: 6, border: `1px solid ${INK_40}`, borderRadius: 7 }} />
      <div style={{ position: "absolute", top: 11, left: 12, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
        <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 13, color: c.hex, lineHeight: 0.9 }}>{n}</span>
        <SuitGlyph suit={suit} size={8} />
      </div>
      <div style={{ position: "absolute", bottom: 11, right: 12, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, transform: "rotate(180deg)" }}>
        <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 13, color: c.hex, lineHeight: 0.9 }}>{n}</span>
        <SuitGlyph suit={suit} size={8} />
      </div>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 62, lineHeight: 0.85, color: c.hex, letterSpacing: -2 }}>{n}</div>
        <SuitGlyph suit={suit} size={16} />
      </div>
    </div>
  );
}

function MiniSpecialCard({ kind, scale = 0.55 }) {
  const meta = SPECIALS[kind];
  const W = 200 * scale, H = 280 * scale;
  return (
    <div
      className="mini-card"
      role="img"
      aria-label={`${meta.name} card`}
      style={{
        width: W, height: H, borderRadius: 10,
        background: CREAM, border: `1px solid ${INK}`,
        boxShadow: "0 1px 0 rgba(0,0,0,0.04), 0 6px 18px -10px rgba(20,20,30,0.25)",
        position: "relative", overflow: "hidden", flexShrink: 0,
        fontFamily: "'Archivo', sans-serif",
      }}
    >
      <div style={{ position: "absolute", inset: 6, border: `1px solid ${INK_40}`, borderRadius: 7 }} />
      <div style={{ position: "absolute", top: 11, left: 12, fontFamily: "'DM Mono', monospace", fontSize: 6, letterSpacing: 1.5, color: meta.hex, textTransform: "uppercase", fontWeight: 600 }}>{kind}</div>
      <div style={{ position: "absolute", bottom: 11, right: 12, fontFamily: "'DM Mono', monospace", fontSize: 6, letterSpacing: 1.5, color: meta.hex, textTransform: "uppercase", fontWeight: 600, transform: "rotate(180deg)" }}>{kind}</div>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <div style={{ width: 50, height: 50, borderRadius: "50%", background: meta.tint, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <SpecialGlyph kind={kind} size={30} fill={meta.hex} />
        </div>
        <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 12, color: meta.hex, letterSpacing: 1.4, textTransform: "uppercase" }}>{meta.name}</div>
      </div>
    </div>
  );
}

Object.assign(window, { MiniNumberCard, MiniSpecialCard });
