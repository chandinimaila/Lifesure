# LifeSure architecture and design

## Architecture

- Vite + React single-page application with a small componentized source structure.
- Local persistence through `localStorage` for hackathon demonstration continuity.
- Domain logic is kept in pure functions/data modules in `src/main.jsx` for a compact demo; those functions are the intended seam for Java REST APIs and MySQL persistence.
- Dashboard, workflow stage navigation, calculators, matching, booking, report preview, language state, and assistant state are observable in the browser.
- Public route manifest is served from `public/manus-routes.json`.

## Design direction

Three possible visual directions were considered: **Quiet Wealth** (0.06) — a calm editorial advisory desk with paper-white surfaces; **Blue Hour Protection** (0.91) — a premium fintech interface where deep navy depth meets luminous teal guidance; **Clinical Clarity** (0.03) — a bright, restrained calculator-first experience. The selected direction is **Blue Hour Protection**.

### Design movement
Premium fintech editorial: the confidence of a private banking dashboard softened with humane family-oriented storytelling.

### Core principles
1. Reassurance before urgency.
2. Explain every number.
3. Keep complex decisions visually paced.
4. Use warm human signals inside a precise financial system.

### Color philosophy
Deep navy is the trust anchor; electric blue is the navigation signal; teal is the forward-motion cue; mint and lilac are reserved for positive insight and planning. Warm white keeps dense data breathable.

### Layout paradigm
A split-shell composition: persistent vertical navigation, a broad content canvas, and inset “advisory cards” that make the dashboard feel like a guided desk rather than a generic admin grid.

### Signature elements
- A cobalt-to-teal “protection arc” motif for coverage scores.
- Small uppercase eyebrow labels paired with generous statement headlines.
- Soft glassy overlays and hairline borders on navy surfaces.

### Interaction philosophy
Every action returns a visible consequence: changed coverage updates summary cards, booking creates a timeline entry, and language changes update interface copy immediately. Motion is brief and directional, never decorative for its own sake.

### Animation
Use 180–260ms ease-out transitions, stage fade/slide transitions, subtle hover lift on cards, and a restrained pulsing assistant indicator. Avoid looping motion inside dense data views.

### Typography system
Inter is the interface workhorse with Georgia/serif accents for human headlines. Strong 12px labels, 15–16px body copy, 24–42px page statements, and tabular numerals for financial values.

### Brand essence
For working families who want financial clarity before they buy, LifeSure translates life insurance into a calm, explainable plan. Personality: reassuring, intelligent, human.

### Brand voice
Headlines are direct and quietly optimistic. CTAs are concrete, never fear-led. Example lines: “Protect the life you’re building.” “See the number behind your peace of mind.”

### Wordmark & logo
A circular shield intersected by a small horizon line, followed by the LifeSure wordmark. The mark signals protection without using a cliche padlock.

### Signature brand color
LifeSure teal `#38d6b4` — bright enough to own attention on navy, calm enough to feel trustworthy.
