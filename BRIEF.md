# Primer — Content multiplication for PMMs

> Portfolio project #9. One feature brief → release notes + help doc + demo script + sales enablement + customer email, all in one pass.

## M0 — Design direction (LOCKED)

### Reference vibe
**Figma launches + Linear changelog + Stripe Press print ephemera** — confident, colorful-with-restraint, magazine-like. A break from the previous two projects' editorial seriousness.

### Typography
- **Display**: DM Serif Display — bold flared-terminal serif; unmistakable; not used before in portfolio.
- **Body + UI**: Manrope — geometric humanist sans, friendly, under-represented in B2B SaaS.
- **Mono**: JetBrains Mono.

### Layout
- **Five-column cascade**: landing and app both use a horizontal cascade of the five artifact types (release-notes / help-doc / demo-script / sales-enablement / customer-email) side by side as "cards" that animate in sequence.
- First portfolio project with a horizontal-cascade layout.

### Palette — "Launch day"
- `--paper`:    `#faf7ef` (warm cream, distinct from Quire's `#fbf8f1`)
- `--paper-2`:  `#f1ecdd`
- `--card`:     `#ffffff`
- `--ink`:      `#0e1614` (deep green-black)
- `--ink-2`:    `#3b4643`
- `--ink-3`:    `#7a8480`
- `--line`:     `#dfd7c2`
- `--accent`:      `#2f7a5a` (emerald — primary)
- `--accent-soft`: `#dff1e6`
- `--magenta`:     `#c33764` (secondary accent — used sparingly for "ships today" markers)
- `--magenta-soft`:`#fce0ea`
- `--sun`:         `#f4c842` (tertiary — for highlights)

## Audience
- PMMs at Series A–C SaaS companies
- Developer-relations leads shipping docs + release notes
- Content ops leads

## Real problem
Every time a product ships a meaningful feature, a PMM writes: (1) release notes, (2) help doc, (3) internal sales enablement brief, (4) a customer-email draft for success, (5) a demo script for sales. Five deliverables, same source. Typical turn is two days per launch. Primer writes all five in one pass from a single feature brief.

## What Primer is
- Paste a feature brief (or link a Linear ticket / product spec).
- Primer writes the five artifacts in parallel, each stylistically appropriate (release note = short-and-benefit-forward; demo script = dialogue format; sales enablement = objection + positioning).
- Redline any one; the rest stay aligned.

## Landing page requirements
1. **Animated hero diagram**: A single feature brief "fans out" into five artifact cards that slide in from behind it, stagger-animated, with the magenta "SHIPS TODAY" pin anchoring the brief and emerald checkmarks appearing on each artifact as it renders.
2. **Inline product component**: A real `ArtifactCascade` with three sample features (launched, drafting, planned) selectable, each showing its 5 generated artifacts with a "edit one → see others realign" interaction.

## Milestones (compact)
- M0 — Design direction (this doc)
- M1 — Scaffold + landing + deploy
- M2 — /app feature list + reader
- M3 — Push + memory close-out
