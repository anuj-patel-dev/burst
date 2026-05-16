# BURST — The Game Bible

The companion site for **BURST**, the card game where every turn is personal.
You don't play to a pile — you play *at* a player. Stack cards on their zone.
When it hits 10, they BURST and pick it all up.

> 3–8 players · ages 7+ · 12–25 minutes · 80 cards · no text on any card

This repository contains the static "Game Bible" site that documents the game,
its cards, and its rules in the **Editorial+** visual language
(Cream `#F4EDDF` + Ink `#1A1A1F`, double-keyline framed sections, Archivo
Black for display, DM Mono for meta, Archivo for body).

## Structure

```
index.html         Entry point. Loads fonts, styles, and the React app.
css/styles.css     Design tokens, animations, focus styles, responsive rules.
js/suits.jsx       Suit + special-card system: glyphs, colors, metadata.
js/cards.jsx       Mini card visuals (number + special) used across the site.
js/app.jsx         App shell, masthead, tabs (Game / Cards / Rules), footer.
```

Three top-level tabs:

- **The Game** — what BURST is, what's new in V2, why it sells.
- **Cards** — the 80-card deck, color/shape system, special cards, distribution math.
- **Rules** — full rulebook, turn sequence, deal chart, strategy, edge cases, variants.

The active tab is reflected in the URL hash (`#game`, `#cards`, `#rules`) so it
is shareable and back-button friendly.

## Running locally

No build step. Serve the directory with any static server:

```
python3 -m http.server 8000
# then open http://localhost:8000
```

React, ReactDOM, and Babel Standalone are loaded from a CDN; JSX is compiled in
the browser. This keeps the project zero-build and easy to extend.

## Accessibility

- Skip link, keyboard-visible focus rings, ARIA tab/tabpanel semantics.
- Color is never the only channel of information — every suit has a unique
  shape (▲ Fire, ● Ocean, ■ Sun, ✦ Leaf).
- All animations honor `prefers-reduced-motion`.

## License

Released under the [MIT License](./LICENSE). © 2026 BURST.
