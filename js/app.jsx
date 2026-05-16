/* global React, ReactDOM, SUITS, SPECIALS, SuitGlyph, SpecialGlyph, MiniNumberCard, MiniSpecialCard */

const { useState, useEffect, useRef } = React;

const CREAM = "#F4EDDF";
const INK = "#1A1A1F";
const INK_60 = "rgba(26,26,31,0.6)";
const INK_40 = "rgba(26,26,31,0.4)";
const INK_20 = "rgba(26,26,31,0.2)";
const INK_10 = "rgba(26,26,31,0.1)";
const ACCENT = SUITS.fire.hex;

const TABS = [
  { id: "game",  label: "The Game" },
  { id: "cards", label: "Cards" },
  { id: "rules", label: "Rules" },
];

const COPYRIGHT_YEAR = 2026;

// ---------- Primitives ----------------------------------------------------

function Keyline({ children, style, pad = 28, dark = false, className = "" }) {
  const fg = dark ? CREAM : INK;
  const bg = dark ? INK : CREAM;
  return (
    <div
      className={`lift ${className}`.trim()}
      style={{
        position: "relative", background: bg, color: fg,
        border: `1px solid ${fg}`, borderRadius: 14,
        padding: pad, ...style,
      }}
    >
      <div style={{
        position: "absolute", inset: 10,
        border: `1px solid ${dark ? "rgba(244,237,223,0.25)" : INK_40}`,
        borderRadius: 9, pointerEvents: "none",
      }} />
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
}

function Eyebrow({ children, color = ACCENT, style }) {
  return (
    <div style={{
      fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: 3,
      color, textTransform: "uppercase", fontWeight: 500,
      ...style,
    }}>{children}</div>
  );
}

function H2({ children, style, className = "" }) {
  return (
    <h2 className={`h2 ${className}`.trim()} style={{
      fontFamily: "'Archivo Black', sans-serif", fontSize: 40, lineHeight: 1.02,
      letterSpacing: -1, color: INK, margin: "0 0 16px",
      ...style,
    }}>{children}</h2>
  );
}

function H3({ children, style }) {
  return (
    <h3 style={{
      fontFamily: "'Archivo Black', sans-serif", fontSize: 22, lineHeight: 1.1,
      letterSpacing: -0.4, color: INK, margin: "0 0 12px",
      ...style,
    }}>{children}</h3>
  );
}

function P({ children, style, dark = false }) {
  return (
    <p style={{
      fontFamily: "'Archivo', sans-serif", fontSize: 16, lineHeight: 1.65,
      color: dark ? "rgba(244,237,223,0.85)" : "rgba(26,26,31,0.85)",
      margin: "0 0 14px", textWrap: "pretty",
      ...style,
    }}>{children}</p>
  );
}

function Pull({ children, color = ACCENT }) {
  return (
    <div style={{
      position: "relative", margin: "20px 0",
      border: `1px solid ${INK}`, borderLeft: `6px solid ${color}`,
      background: CREAM, padding: "22px 24px 22px 26px", borderRadius: 4,
    }}>
      <Eyebrow style={{ marginBottom: 8 }} color={color}>Note</Eyebrow>
      <div style={{
        fontFamily: "'Instrument Serif', serif", fontSize: 22, lineHeight: 1.35,
        color: INK, fontStyle: "italic",
      }}>{children}</div>
    </div>
  );
}

function MonoLabel({ children, style }) {
  return (
    <span style={{
      fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: 2,
      color: INK_60, textTransform: "uppercase", ...style,
    }}>{children}</span>
  );
}

function SectionGrid({ columns = "1fr 1fr", children, gap = 28, style, className = "" }) {
  return (
    <div className={className} style={{
      display: "grid", gridTemplateColumns: columns, gap, ...style,
    }}>{children}</div>
  );
}

function DataSheet({ rows, columns, head, minWidth = 0 }) {
  return (
    <div style={{
      border: `1px solid ${INK}`, borderRadius: 8, overflow: "hidden",
      background: CREAM, marginBottom: 18,
    }}>
      <div style={{ overflowX: "auto" }}>
        <div style={{ minWidth, display: "grid", gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          {head && head.map((h, i) => (
            <div key={`h${i}`} style={{
              padding: "12px 14px", background: INK, color: CREAM,
              fontFamily: "'DM Mono', monospace", fontSize: 11,
              letterSpacing: 2, textTransform: "uppercase",
              borderRight: i < columns - 1 ? `1px solid rgba(244,237,223,0.2)` : "none",
            }}>{h}</div>
          ))}
          {rows.flatMap((row, rIdx) =>
            row.map((cell, cIdx) => (
              <div key={`r${rIdx}c${cIdx}`} style={{
                padding: "10px 14px",
                fontFamily: "'DM Mono', monospace", fontSize: 13,
                color: INK,
                borderTop: `1px solid ${INK_10}`,
                borderRight: cIdx < columns - 1 ? `1px solid ${INK_10}` : "none",
                background: rIdx % 2 === 0 ? CREAM : "rgba(26,26,31,0.025)",
              }}>{cell}</div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Masthead -------------------------------------------------------

function Masthead({ active, onTab }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`masthead ${scrolled ? "is-scrolled" : ""}`}
      style={{
        position: "sticky", top: 0, zIndex: 50, background: CREAM,
        borderBottom: `1px solid ${INK}`,
      }}
    >
      <div style={{
        maxWidth: 1240, margin: "0 auto", padding: "16px 28px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: 24, flexWrap: "wrap",
      }}>
        <a href="#game" style={{ textDecoration: "none", color: "inherit", display: "flex", alignItems: "center", gap: 14 }} aria-label="BURST — home">
          <div style={{
            width: 36, height: 36, borderRadius: 6, background: INK,
            display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative",
          }}>
            <div style={{ position: "absolute", inset: 4, border: `1px solid rgba(244,237,223,0.4)`, borderRadius: 3 }} />
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 14, color: CREAM, letterSpacing: 1 }}>B</div>
          </div>
          <div>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 18, color: INK, letterSpacing: 2, lineHeight: 1 }}>BURST</div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: INK_60, letterSpacing: 2.5, textTransform: "uppercase", marginTop: 2 }}>The Game Bible · V2</div>
          </div>
        </a>
        <div style={{
          border: `1px solid ${INK}`, borderRadius: 999, padding: "6px 14px",
          fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: 2,
          color: INK, textTransform: "uppercase",
        }}>80 Cards · 3–8 Players</div>
      </div>
      <nav
        className="nav-scroll"
        role="tablist"
        aria-label="Sections"
        style={{
          maxWidth: 1240, margin: "0 auto", padding: "0 20px",
          display: "flex", gap: 4, overflowX: "auto",
        }}
      >
        {TABS.map((t, i) => {
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${t.id}`}
              id={`tab-${t.id}`}
              tabIndex={isActive ? 0 : -1}
              className={`tab-button ${isActive ? "is-active" : ""}`}
              onClick={() => onTab(t.id)}
              style={{
                padding: "14px 16px", background: "none", border: "none", cursor: "pointer",
                fontFamily: "'Archivo Black', sans-serif", fontSize: 12,
                letterSpacing: 2, textTransform: "uppercase",
                color: isActive ? INK : INK_60,
                whiteSpace: "nowrap", marginBottom: -1,
              }}
            >
              <span style={{ fontFamily: "'DM Mono', monospace", color: isActive ? ACCENT : INK_40, marginRight: 8, fontSize: 10 }}>0{i + 1}</span>
              {t.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}

// ---------- Tab: The Game --------------------------------------------------

function HeroBlock() {
  const stats = [
    { val: "3–8",   label: "Players" },
    { val: "7+",    label: "Ages" },
    { val: "12–25", label: "Minutes" },
    { val: "80",    label: "Cards" },
  ];
  return (
    <Keyline dark pad={48} style={{ marginBottom: 36 }}>
      <div className="grid-hero" style={{
        display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 40,
        alignItems: "center",
      }}>
        <div>
          <Eyebrow color={SUITS.fire.soft} style={{ marginBottom: 18 }}>
            Edition 02 · The Card Game
          </Eyebrow>
          <div className="hero-wordmark" style={{
            fontFamily: "'Archivo Black', sans-serif", fontSize: 132,
            lineHeight: 0.88, letterSpacing: -4, color: CREAM,
            margin: 0,
          }}>BURST</div>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: 13, letterSpacing: 6,
            color: SUITS.fire.soft, textTransform: "uppercase", marginTop: 14,
          }}>Load · Target · Burst</div>
          <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["fire", "ocean", "sun", "leaf"].map(s => (
              <div key={s} className="suit-pill" style={{
                display: "flex", alignItems: "center", gap: 8,
                border: "1px solid rgba(244,237,223,0.35)", borderRadius: 999,
                padding: "6px 12px",
              }}>
                <SuitGlyph suit={s} size={12} fill={SUITS[s].soft} />
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: 2, color: CREAM, textTransform: "uppercase" }}>{SUITS[s].name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid-stats" style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1,
          background: "rgba(244,237,223,0.18)",
          border: "1px solid rgba(244,237,223,0.18)", borderRadius: 8,
          overflow: "hidden",
        }}>
          {stats.map(s => (
            <div key={s.label} style={{
              background: INK, padding: "26px 22px",
              display: "flex", flexDirection: "column", gap: 6,
            }}>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 44, color: CREAM, lineHeight: 1, letterSpacing: -1 }}>{s.val}</div>
              <MonoLabel style={{ color: "rgba(244,237,223,0.55)" }}>{s.label}</MonoLabel>
            </div>
          ))}
        </div>
      </div>
    </Keyline>
  );
}

function GameTab() {
  const why = [
    ["01", "Learnable by watching", "One action per turn: play a card into a zone. Anyone observing a single round understands the game."],
    ["02", "Zero literacy barrier", "Numbers 1–5 and four colors. No text on any card. Works across every language and age group."],
    ["03", "Fast turns at every player count", "Play a card, done. With SKIP cards balancing the rotation, 8-player games still feel snappy."],
    ["04", "Built-in shout moment", "When you BURST someone, the table erupts."],
    ["05", "Mass-market player support", "3–8 players matches the practical sweet spot of every mass-market card game on the market."],
    ["06", "Every turn is personal", "You don't play to a pile, you play AT a player. Every game is a chain of small betrayals and big shouts."],
  ];

  return (
    <div>
      <HeroBlock />

      <SectionGrid className="grid-2" columns="1.4fr 1fr">
        <Keyline pad={32}>
          <Eyebrow>Section 01 · Premise</Eyebrow>
          <H2 style={{ marginTop: 12 }}>What is BURST?</H2>
          <P>
            <b>BURST</b> is a card game where you play numbered cards into other players' zones. Every card you play
            adds to that player's running total. When any player's zone hits 10 or more, they BURST. They pick up
            every card in their zone. First player to empty their hand wins.
          </P>
          <P>
            One action per turn. No text on any card. Teachable in 30 seconds. Plays in 12–25 minutes with anywhere
            from 3 to 8 players.
          </P>
        </Keyline>
        <Keyline pad={32}>
          <Eyebrow>Section 02 · New in V2</Eyebrow>
          <H3 style={{ marginTop: 12 }}>From 52 cards to 80.</H3>
          <P>
            BURST v2 expands from 52 cards to 80 cards, raising player support from 3–6 to 3–8. The core game is
            unchanged. The scaling math works at every player count.
          </P>
          <P>
            This version adds a third special card type, <b>SKIP</b>, which solves the downtime problem at 7–8
            players. At small player counts, SKIP is a tactical weapon. At large player counts, it's a pacing tool.
          </P>
          <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
            <MiniSpecialCard kind="MIRROR" scale={0.5} />
            <MiniSpecialCard kind="CLEAR"  scale={0.5} />
            <MiniSpecialCard kind="SKIP"   scale={0.5} />
          </div>
        </Keyline>
      </SectionGrid>

      <Keyline pad={36} style={{ marginTop: 28 }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 18, flexWrap: "wrap", gap: 12 }}>
          <div>
            <Eyebrow>Section 03 · Why this sells</Eyebrow>
            <H2 style={{ marginTop: 12, marginBottom: 0 }}>Six reasons it ends up in the cart.</H2>
          </div>
          <MonoLabel>The shelf-eligibility argument</MonoLabel>
        </div>
        <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: INK, border: `1px solid ${INK}`, borderRadius: 8, overflow: "hidden" }}>
          {why.map(([n, title, body]) => (
            <div key={n} style={{ background: CREAM, padding: 22 }}>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 36, color: ACCENT, letterSpacing: -1, lineHeight: 1 }}>{n}</div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 16, color: INK, marginTop: 10, marginBottom: 8, letterSpacing: -0.2 }}>{title}</div>
              <P style={{ fontSize: 14, margin: 0 }}>{body}</P>
            </div>
          ))}
        </div>
      </Keyline>
    </div>
  );
}

// ---------- Tab: Cards -----------------------------------------------------

function SpecialEntry({ kind, count, body, isNew }) {
  const meta = SPECIALS[kind];
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "auto 1fr", gap: 24,
      marginTop: 22, paddingTop: 22, borderTop: `1px solid ${INK_20}`,
      alignItems: "start",
    }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {Array(Math.min(count, 4)).fill(0).map((_, i) => (
          <MiniSpecialCard key={i} kind={kind} scale={0.42} />
        ))}
      </div>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10, flexWrap: "wrap" }}>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 26, color: meta.hex, letterSpacing: 1, textTransform: "uppercase" }}>{meta.name}</div>
          <MonoLabel>× {count}</MonoLabel>
          {isNew && (
            <span style={{
              background: ACCENT, color: CREAM,
              fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: 2,
              padding: "4px 8px", borderRadius: 4, textTransform: "uppercase",
            }}>New in v2</span>
          )}
        </div>
        <P style={{ marginBottom: 0 }}>{body}</P>
      </div>
    </div>
  );
}

function CardsTab() {
  const ranks = [1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5];
  const suits = ["fire", "ocean", "sun", "leaf"];

  return (
    <div>
      <Keyline pad={36} style={{ marginBottom: 28 }}>
        <Eyebrow>Section 01 · The Deck</Eyebrow>
        <H2 style={{ marginTop: 12 }}>Full Deck, 80 Cards.</H2>
        <P style={{ maxWidth: 720 }}>
          20 cards per color across 4 colors (80 total, including specials distributed across the deck),
          plus 16 special cards mixed in. Every card is language-independent.
        </P>
        <Pull color={SUITS.ocean.hex}>
          <b>Color-blind accessible.</b> Each color carries a unique SHAPE — Fire (▲), Ocean (●), Sun (■),
          Leaf (✦) — printed alongside the number in every corner. Players with red-green color blindness
          (about 1 in 12 men globally) can identify every card by shape alone. Most mass-market card games
          retrofitted accessibility symbols years after launch; BURST has them on day one.
        </Pull>
      </Keyline>

      <Keyline pad={36} style={{ marginBottom: 28 }}>
        <Eyebrow>Section 02 · Number Cards (64)</Eyebrow>
        <H2 style={{ marginTop: 12 }}>Sixteen per color. Skewed low.</H2>
        <P style={{ maxWidth: 720 }}>
          The distribution skews low — lots of safe 1s and 2s, fewer dangerous 4s and 5s. Most of your hand will
          be safe plays, but the occasional 5 is a weapon.
        </P>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 22 }}>
          {suits.map(s => {
            const c = SUITS[s];
            return (
              <div key={s} style={{ borderTop: `1px solid ${INK_20}`, paddingTop: 18 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <SuitGlyph suit={s} size={22} title={c.name} />
                    <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 22, color: c.hex, letterSpacing: 1, textTransform: "uppercase" }}>{c.name}</div>
                    <MonoLabel>16 cards</MonoLabel>
                  </div>
                  <MonoLabel style={{ color: INK_60 }}>Four 1s · Four 2s · Three 3s · Three 4s · Two 5s</MonoLabel>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {ranks.map((n, i) => <MiniNumberCard key={i} n={n} suit={s} scale={0.42} />)}
                </div>
              </div>
            );
          })}
        </div>
      </Keyline>

      <Keyline pad={36} style={{ marginBottom: 28 }}>
        <Eyebrow>Section 03 · Special Cards (16)</Eyebrow>
        <H2 style={{ marginTop: 12 }}>Three tools. Sixteen cards.</H2>

        <SpecialEntry
          kind="MIRROR" count={8}
          body={<><b>Take any ONE card from your zone and move it into ANOTHER player's zone</b> (never your own). If your zone is empty when you play a MIRROR, no card moves — you simply shed the Mirror from your hand. If the moved card pushes the destination zone to 10+, that player BURSTS normally. The Mirror itself goes to the discard pile after use.</>}
        />
        <SpecialEntry
          kind="CLEAR" count={4}
          body={<><b>Discard your ENTIRE zone to the discard pile.</b> Those cards are gone — not into anyone's hand. Legal even if your zone is empty (you still shed the Clear from your hand). The Clear itself goes to the discard pile after use. The most powerful card in the game.</>}
        />
        <SpecialEntry
          kind="SKIP" count={4} isNew
          body={<><b>Skip the next player's turn.</b> Especially powerful at 6–8 players where turn rotation is slower. Discard the SKIP after use.</>}
        />
      </Keyline>

      <Keyline pad={36}>
        <Eyebrow>Section 04 · Distribution Math</Eyebrow>
        <H2 style={{ marginTop: 12 }}>The math, on one sheet.</H2>
        <DataSheet
          head={["Card", "Per color × colors", "Total"]}
          columns={3}
          rows={[
            ["1s",     "4 × 4", "16 cards"],
            ["2s",     "4 × 4", "16 cards"],
            ["3s",     "3 × 4", "12 cards"],
            ["4s",     "3 × 4", "12 cards"],
            ["5s",     "2 × 4", "8 cards"],
            ["MIRROR", "—",     "8 cards"],
            ["CLEAR",  "—",     "4 cards"],
            ["SKIP",   "—",     "4 cards"],
            ["—",      "—",     "TOTAL · 80 cards"],
          ]}
        />
      </Keyline>
    </div>
  );
}

// ---------- Tab: Rules -----------------------------------------------------

const RULE_STEPS = [
  { num: "0", title: "Setup",
    body: "Shuffle all 80 cards. Deal cards based on player count (see table below). Place remaining cards face-down as the draw pile. Leave space in front of each player for their zone — all zones start empty. Zone cards are always placed FACE-UP so every player can see the running totals." },
  { num: "1", title: "Your Turn — Play ONE Card",
    body: "Pick one card from your hand and play it. NUMBER CARD: add it to any player's zone (yours or anyone else's). MIRROR: move one card from your own zone into ANOTHER player's zone (or just discard the Mirror if your zone is empty). CLEAR: send your entire zone to the discard pile. SKIP: skip the next player's turn." },
  { num: "2", title: "Check for BURST",
    body: "If a zone's total reaches 10 or more, that player BURSTS. They pick up ALL cards from their zone into their hand. ANYONE at the table can shout “BURST!” the moment it happens — typically the player who caused it, but the whole table is encouraged to join in or call it out if they see it first. Zone resets to empty." },
  { num: "3", title: "Draw",
    body: "Draw 1 card from the draw pile. Your turn ends. Play passes clockwise (unless a SKIP was played). Once the draw pile is empty, skip this step — see Final Phase below." },
  { num: "★", title: "Last Card Knock", accent: true,
    body: "The instant the play that reduces your hand to 1 card resolves, KNOCK on the table — before the next player begins their turn. If any other player verbally calls “NO KNOCK!” before that next play happens, you draw 2 penalty cards (or skip the penalty if no draw pile remains). Once the next play begins, you're safe even if you forgot to knock." },
  { num: "⚠", title: "Final Draws Warning", accent: true,
    body: "When the draw pile has only 3 cards left, the dealer (or any player) announces “FINAL DRAWS.” This is a verbal cue that the endgame is starting — play more aggressively, save your CLEARs, and watch every hand size." },
  { num: "⏳", title: "Final Phase (Draw Pile Empty)", accent: true,
    body: "Once the draw pile is empty, the game enters Final Phase. You stop drawing — when you play a card, your turn just ends. Bursts still work normally and still send zone cards to your hand. Hands can only shrink from here unless you BURST. This is where CLEAR and MIRROR become priceless." },
  { num: "!", title: "Winning", accent: true,
    body: "First player to 0 cards in hand wins. Zone contents don't matter — just empty your hand. CRITICAL: the win is checked the INSTANT you play your final card. The effects of that final play do NOT resolve — no bursts trigger, no MIRROR moves happen, no SKIPs apply. The game has ended. In Final Phase, if a complete round passes (every player takes a turn) with NO BURST and NO player reaching 0 cards, the game ends. Player with the FEWEST cards in hand wins. Tiebreaker: lowest zone total." },
  { num: "✕", title: "What we DON'T do", accent: true,
    body: "We do NOT reshuffle the discard pile back into the draw pile. The finite deck is intentional — it creates a real endgame and prevents infinite play. The pressure of the deck running out is part of the game's pacing." },
];

function Strat({ title, children }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 14, color: INK, textTransform: "uppercase", letterSpacing: 0.5, marginRight: 8 }}>{title}</span>
      <span style={{ fontFamily: "'Archivo', sans-serif", fontSize: 15, color: INK_60, lineHeight: 1.55 }}>{children}</span>
    </div>
  );
}

function Edge({ title, children }) {
  return (
    <div>
      <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 14, color: ACCENT, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{title}</div>
      <P style={{ fontSize: 14, margin: 0 }}>{children}</P>
    </div>
  );
}

function Variant({ tag, title, children }) {
  return (
    <div className="lift" style={{ border: `1px solid ${INK_20}`, borderRadius: 8, padding: 18, background: CREAM, position: "relative" }}>
      <div style={{ position: "absolute", inset: 4, border: `1px solid ${INK_10}`, borderRadius: 6, pointerEvents: "none" }} />
      <div style={{ position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: 2, color: ACCENT, textTransform: "uppercase", border: `1px solid ${ACCENT}`, padding: "2px 6px", borderRadius: 3 }}>{tag}</span>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 17, color: INK, letterSpacing: -0.2 }}>{title}</div>
        </div>
        <P style={{ fontSize: 14, margin: 0 }}>{children}</P>
      </div>
    </div>
  );
}

function RulesTab() {
  return (
    <div>
      <Keyline pad={36} style={{ marginBottom: 28 }}>
        <Eyebrow>Section 01 · The Rulebook</Eyebrow>
        <H2 style={{ marginTop: 12 }}>How to play — full rules.</H2>
        <Pull>
          Teach in 30 seconds: “Play a card into someone's zone. If their total hits 10, they BURST and pick it all up.
          Empty your hand to win. Mirror moves your zone cards. Clear wipes your zone. Skip skips the next player.
          When the draw pile is empty, it's Final Phase — no more drawing.”
        </Pull>
      </Keyline>

      <Keyline pad={36} style={{ marginBottom: 28 }}>
        <Eyebrow>Section 02 · Turn Sequence</Eyebrow>
        <H2 style={{ marginTop: 12 }}>One action per turn.</H2>
        <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {RULE_STEPS.map((s, i) => (
            <li key={i} style={{
              display: "grid", gridTemplateColumns: "64px 1fr", gap: 22,
              padding: "20px 0",
              borderTop: i === 0 ? "none" : `1px solid ${INK_10}`,
              alignItems: "start",
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 999,
                background: s.accent ? ACCENT : INK, color: CREAM,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Archivo Black', sans-serif", fontSize: 22,
                position: "relative",
              }}>
                <div style={{ position: "absolute", inset: 4, border: `1px solid rgba(244,237,223,0.35)`, borderRadius: 999 }} />
                <span style={{ position: "relative" }}>{s.num}</span>
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6, flexWrap: "wrap" }}>
                  <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 18, color: INK, textTransform: "uppercase", letterSpacing: 1 }}>{s.title}</div>
                  <MonoLabel>Step {i + 1} / {RULE_STEPS.length}</MonoLabel>
                </div>
                <P style={{ margin: 0 }}>{s.body}</P>
              </div>
            </li>
          ))}
        </ol>
      </Keyline>

      <SectionGrid className="grid-2" columns="1fr 1fr">
        <Keyline pad={32}>
          <Eyebrow>Section 03 · Deal Chart</Eyebrow>
          <H3 style={{ marginTop: 12 }}>How many cards per player.</H3>
          <DataSheet
            head={["Players", "Each", "Dealt", "Draw"]}
            columns={4}
            rows={[
              ["3", "8", "24", "56"],
              ["4", "8", "32", "48"],
              ["5", "7", "35", "45"],
              ["6", "7", "42", "38"],
              ["7", "6", "42", "38"],
              ["8", "6", "48", "32"],
            ]}
          />
        </Keyline>
        <Keyline pad={32}>
          <Eyebrow>Section 04 · Strategy Notes</Eyebrow>
          <H3 style={{ marginTop: 12 }}>Played-it-fifty-times wisdom.</H3>
          <Strat title="Play low on yourself, high on enemies.">A 1 on your own zone is safe shedding. A 5 on an opponent at 6 is a BURST.</Strat>
          <Strat title="Track the totals.">If someone is at 7, anyone with a 3+ can BURST them. If you're at 7, you're a target.</Strat>
          <Strat title="CLEAR is insurance.">Save it for when you're at 8 or 9 and the wolves are circling.</Strat>
          <Strat title="MIRROR is a scalpel.">Use it to relocate your highest zone card onto the player closest to 10.</Strat>
          <Strat title="SKIP is a delay tactic.">If the next player has 1 card and is about to play their winner, SKIP them. They lose their turn. You buy yourself one full rotation to catch up.</Strat>
          <Strat title="Your last card can go ANYWHERE.">Including your own zone. The win condition is an empty hand, not an empty zone. Drop your final card wherever — even on yourself. The game ends the instant your hand hits zero.</Strat>
          <Strat title="Phase 1 is positioning. Phase 2 is winning.">While the draw pile is active, your hand size stays roughly the same — play one, draw one. Phase 2 (no more drawing) is when the race to zero actually happens.</Strat>
          <Strat title="Hoard MIRRORs and CLEARs for Phase 2.">Special cards are MOST valuable when you can't draw replacements. Burning a CLEAR in Phase 1 wastes its power. Burning a CLEAR in Phase 2 saves you from a 4-card BURST disaster.</Strat>
        </Keyline>
      </SectionGrid>

      <Keyline pad={36} style={{ marginTop: 28 }}>
        <Eyebrow>Section 05 · Edge Cases & Clarifications</Eyebrow>
        <H2 style={{ marginTop: 12 }}>The fine print.</H2>
        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px 36px" }}>
          <Edge title="Minimum 3 players.">BURST does not support 2 players. The targeting choices that make the game work require at least three players. For two-player play, use a different game.</Edge>
          <Edge title="Who deals.">Anyone deals the first game. After that, the loser of the previous round deals the next (or rotate clockwise — house preference).</Edge>
          <Edge title="Who plays first.">The player to the dealer's LEFT plays the first card. Play continues clockwise.</Edge>
          <Edge title="You cannot pass.">You MUST play a card on your turn. Even if every card you have would hurt you, you must commit one to a zone.</Edge>
          <Edge title="Where used special cards go.">MIRROR, CLEAR, and SKIP all go to the DISCARD PILE after use. When CLEAR is played, the zone cards being cleared also go to the discard pile. The discard pile is final — cards there never return to play.</Edge>
          <Edge title="MIRROR cannot self-target.">A Mirror must move a card from your zone to ANOTHER player's zone — never back into your own zone. If your zone is empty when you play a MIRROR, you simply shed the Mirror with no effect.</Edge>
          <Edge title="CLEAR on an empty zone is legal.">You still shed the CLEAR from your hand. Useful if it's the only card you have left.</Edge>
          <Edge title="Bursts chain only through MIRROR.">A single number-card play can only burst ONE zone (the one it lands in). A MIRROR's moved card can also only burst ONE zone (the destination). No single turn can cause two bursts.</Edge>
          <Edge title="SKIP wraps around the table.">If you play a SKIP and the next player is at the “end” of the table, play continues clockwise back to the player after them. Same logic as any clockwise rotation.</Edge>
          <Edge title="Hands are private. Hand sizes are public.">You never show your hand cards to other players. But anyone can ask “how many cards do you have?” and you must answer truthfully — hand size is open information used for targeting and knock-watching.</Edge>
        </div>
      </Keyline>

      <Keyline pad={36} style={{ marginTop: 28 }}>
        <Eyebrow>Section 06 · Optional Variants</Eyebrow>
        <H2 style={{ marginTop: 12 }}>House rules, sanctioned.</H2>
        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <Variant tag="4 / 6 / 8" title="Team Burst">Partners or teams sit apart. Can't attack teammates. First team to empty all hands wins.</Variant>
          <Variant tag="Kids" title="Mercy Rule">BURST threshold is 12 instead of 10. Longer games, less pressure.</Variant>
          <Variant tag="9–12" title="Combine Two Decks">Shuffle two BURST decks together. Deal 5 cards each. Same rules.</Variant>
          <Variant tag="Recommended" title="Color Streak">When you play a number card on YOUR OWN zone that matches the color of the card directly beneath it, you immediately play ONE more card from your hand (any card, any target) before drawing. Max one streak per turn. If your streak card causes a BURST, it resolves normally. If your streak card empties your hand, you win.</Variant>
          <Variant tag="Advanced" title="Color-Match Bonus">When you BURST, if 3 or more cards in your zone share the same color, you may keep ONE card of your choice in the discard pile instead of picking it up. Adds strategic depth around color tracking but slows the pace. Not for first-time players or mixed-age groups.</Variant>
        </div>
      </Keyline>
    </div>
  );
}

// ---------- Footer ---------------------------------------------------------

function Footer() {
  return (
    <footer role="contentinfo" style={{
      borderTop: `1px solid ${INK}`, marginTop: 48, padding: "32px 28px 40px",
      maxWidth: 1240, marginLeft: "auto", marginRight: "auto",
      display: "flex", justifyContent: "space-between", alignItems: "flex-end",
      flexWrap: "wrap", gap: 18,
    }}>
      <div>
        <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 28, letterSpacing: 3, color: INK }}>BURST</div>
        <MonoLabel style={{ display: "block", marginTop: 8 }}>The Game Bible · Edition 02 · Editorial+</MonoLabel>
      </div>
      <div style={{ display: "flex", gap: 28, alignItems: "center", flexWrap: "wrap" }}>
        {["fire", "ocean", "sun", "leaf"].map(s => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <SuitGlyph suit={s} size={14} title={SUITS[s].name} />
            <MonoLabel>{SUITS[s].name}</MonoLabel>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "right" }}>
        <MonoLabel style={{ display: "block" }}>Load · Target · Burst</MonoLabel>
        <MonoLabel style={{ display: "block", marginTop: 6 }}>
          © {COPYRIGHT_YEAR} BURST. All rights reserved.
        </MonoLabel>
      </div>
    </footer>
  );
}

// ---------- App shell -----------------------------------------------------

function App() {
  const [active, setActive] = useState(() => {
    const h = (window.location.hash || "").replace("#", "");
    return TABS.find(t => t.id === h) ? h : "game";
  });

  useEffect(() => {
    if (window.location.hash.replace("#", "") !== active) {
      window.history.replaceState(null, "", `#${active}`);
    }
    document.title = `BURST — ${TABS.find(t => t.id === active)?.label || "The Game Bible"}`;
  }, [active]);

  useEffect(() => {
    const onHash = () => {
      const h = (window.location.hash || "").replace("#", "");
      if (TABS.find(t => t.id === h)) setActive(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const panelRef = useRef(null);
  return (
    <div data-screen-label="Burst Site">
      <Masthead active={active} onTab={setActive} />
      <main id="main" ref={panelRef} style={{
        maxWidth: 1240, margin: "0 auto", padding: "36px 28px 24px",
      }}>
        <div
          key={active}
          id={`panel-${active}`}
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className="tab-panel"
        >
          {active === "game"  && <GameTab />}
          {active === "cards" && <CardsTab />}
          {active === "rules" && <RulesTab />}
        </div>
      </main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
