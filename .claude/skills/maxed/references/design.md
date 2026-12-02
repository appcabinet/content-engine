# Maxed design

How anything we make for Maxed looks: ads, slides, thumbnails, graphics, landing sections. Distilled from the Maxed Design System (`~/Downloads/Maxed Design System`, the full source with components and UI kits). This file is the core; go to the source only for product UI.

## The feel

**High-contrast energy.** Strong white, strong black, and one strong green that works on both. Premium-utilitarian: Swiss-grid discipline with athletic, performance energy. "Elite training program", not "playful startup". Line-driven and grid-driven, with lots of air.

## Colour

| Role | Hex | Use |
|---|---|---|
| Black (`ink-900`) | `#0B0D0F` | Dark backgrounds, headlines on light, all text on green |
| White (`paper`) | `#FFFFFF` | Light backgrounds, cards, text on black |
| Off-white canvas | `#F4F5F2` | Soft light background behind white cards |
| Dark card | `#141618` | Cards on black (raised: `#1B1E20`) |
| **Maxed Green** | `#85DF39` | The accent. CTAs, highlights, the logo icon, accent fields, chart fills |
| Green hover / glow | `#A2FF3F` | Brighter green for hover states and glows |
| Green deep | `#6FAF2B` | Positive deltas, success ticks |
| Greys | `#E2E2E0` hairline · `#C9C9C9` border · `#ACACAC` secondary on dark · `#818181` secondary on light | Borders and secondary text |

Rules:
- **Black text on green, always.** Never put green text on white (1.7:1 contrast); it is fine as text or lines on black.
- **One accent.** Green is the only brand accent. Ignore the yellow (`#E5D010`); it exists in the system, but we don't use it.
- **Coral `#F75047` for problems only**: "leak" tags, ✕ marks, pain-point icons (see the landing page's problem cards). Other extended colours (cyan, blue, purple, magenta, orange) are for data viz and product categories only.
- Dark borders on black are white at 8–14% opacity, not grey hex.

## Type

Fonts are in `fonts/` (also installed in `~/Library/Fonts`).

- **Neue Montreal** is the entire voice: headlines, body, UI. Mostly **Medium (500)** for headlines, Regular for body. Light and Bold exist; use them rarely.
- **Space Grotesk** is for numbers: stats, prices, step counters, dates, page numbers ($3,500 · 30 to 60 days · ▲ 12.4%).
- Display: tight tracking `-0.03em`, line-height ~0.95–1.0. Headlines are big, heavy and set tight, so lines nearly touch.
- Eyebrow labels: UPPERCASE, 11–12px, Medium, tracked `+0.12em`, grey (`THE PROBLEM`, `STEP 02 / 03`, `MAXED FIXES THIS`).
- Body: 16px, line-height 1.5. Headlines in sentence or title case, never shouted in caps. No emoji.

Scale: display 96 / 56 / 40 · H1 40 · H2 32 · H3 24 · body 16 · small 14 (all 500 except body 400).

## The Maxed grid (signature)

A **dotted grid** sits behind a lot of Maxed content. It is what makes a frame look like ours.

- Small dots on a regular square grid: **~1.4px dots, 16px apart**.
  `background-image: radial-gradient(currentColor 1.4px, transparent 1.4px); background-size: 16px 16px;`
- **Always low contrast, and usually fading.** It drifts in from an edge or corner and dissolves (a mask or gradient on opacity), never a flat, even texture across the whole frame.
- Three registers:
  1. **Dark:** dark-grey dots on black (white at ~8–15%). The landing page uses this full-bleed behind the hero and problem cards, fading toward the centre.
  2. **Light:** light-grey dots on white, minimalist. The VSL slides put a patch of it on one side of the frame, fading out under the headline.
  3. **Green:** green dots on black, or black dots on a green field, for high-energy moments.
- Never busy, and never competing with the text. If you notice it before the headline, turn it down.

## Layout and components

- **4px base unit**, generous whitespace, strong left alignment, Swiss-grid columns.
- **Document scaffolding** is a motif: eyebrow label → big headline → hairline rule → content. Step counters like `STEP 02 / 03` with a short green dash progress bar.
- **Hairlines** (1px) separate everything; borders over shadows. Shadows are soft and rare.
- **Radii:** 10px for cards and inputs, up to 24px for large panels, pills (999px) only for tags and chips, squircle (~28%) for avatars and the app icon.
- **Green CTA button:** green fill, black text, an arrow (→), a soft green glow underneath, and a reassurance line under it in grey with a green tick ("✓ No credit-card required").
- **Highlight a phrase** by putting it in a green box with black text ("It's mandatory.").
- **Lists of problems:** numbered `01 / 02 / 03` in Space Grotesk, a hairline between rows, a coral ✕ on the right.
- **Product UI as illustration:** small white or dark cards with an icon, a label and one green element (the lead card, "Cash collected · Synced from Whop or Stripe"). Flows drawn as icon nodes joined by a thin green line, ending on a green "cash collected" node.
- **Charts:** a black line with a green area fill, a dashed milestone line, Space Grotesk axis labels.

## Reference screens (Dec 2026)

- **Landing hero (dark):** black background with a faint dot grid at the edges. Pill on top: "Connects to" + platform icons. Huge white headline, "The Social CRM for High-Ticket Businesses". Grey subhead. Green "Try Maxed Free →" button with glow. Below: the green app icon in the centre with soft green halos, thin curved lines out to dark cards (@coach.reyy "New comment", @jenny.fit "Liked your reel" → "Invoice paid $3,500", "Product sold $97", amounts in green).
- **Landing problems (dark):** headline "You're Sitting on Hundreds of Potential Clients", a 3×2 grid of dark cards, each with a coral icon tile, a white title ("Leads are slipping.") and grey body text, then the green CTA. Dot grid full-bleed, fading.
- **VSL slides (light, 16:9):** white or off-white canvas, Maxed wordmark top-left, tight black headlines, uppercase eyebrows, a light-grey dot-grid patch on one side, green as the only colour, a coral "Leak" tag on a funnel bar chart.

## Logo

In `logos/`: `maxed-logo-lockup.svg` (black wordmark + green arrow icon, preferred on light), `maxed-logo-white.svg` (for dark), `maxed-symbol-{green,black,white}.svg` (the square arrow icon alone), `maxed-appicon.svg`. Never redraw, recolour or stretch it. Leave clear space around it.

## Motion

Quick and purposeful: 200ms, `cubic-bezier(.22,1,.36,1)`, a fade plus a small upward slide; a gentle spring overshoot for entrances. Press shrinks to 0.97. No looping or bouncy decoration.
