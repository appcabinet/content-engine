# Design

How anything we design for Marcelo looks: motion graphics, thumbnails, slides, diagrams, pages. It comes from his website, which is the source of truth. For the classical paintings used as art, see `paintings.md`.

**A monospace field notebook printed on off-white paper, with one orange pencil.**

## Colours

Everything except the accent is a zero-chroma grey. Orange is the only colour, and it's used sparingly.

| Token | Hex | OKLCH | Use |
|---|---|---|---|
| Background | `#F5F5F5` | `oklch(0.9702 0 0)` | Default background |
| Text | `#292929` | `oklch(0.2809 0 0)` | All text; primary lines on light backgrounds |
| **Accent orange** | `#EE7C2F` | `oklch(0.7042 0.1643 50.27)` | The one signal: the thing that matters, or what's interactive or annotated |
| Muted text | `#474747` | `oklch(0.3979 0 0)` | Secondary labels and metadata |
| Border / rules | `#D6D6D6` | `oklch(0.8761 0 0)` | Hairlines, dotted leaders, faint edges, shaded faces |
| Card / callout | `#EBEBEB` | `oklch(0.9401 0 0)` | Light fields and lightly shaded faces |

On the website, orange marks links, hover states, blockquote bars, aside rules, progress bars and the active audio button. In a graphic, it marks only the one element that carries the idea.

### Backgrounds

There are three modes. Pick one per graphic.

| Mode | Background | Text and lines | Orange |
|---|---|---|---|
| **White** (default) | `#F5F5F5` | `#292929`, muted `#474747`, rules `#D6D6D6` | The one signal element |
| **Black** | `#292929` | `#F5F5F5`, muted and rules as lighter greys | The one signal element |
| **Accent** | `#EE7C2F` | White `#FFFFFF` | None. On orange, everything is white |

The black and accent modes are for weight. Use them for a statement, a turning point, or the one idea the video is built on. White is the everyday mode.

## Type

| Role | Typeface | Usage |
|---|---|---|
| Body and labels | **Source Sans 3** (400–900) | Body copy, concept labels in graphics, list titles |
| Titles | **Inconsolata** (mono, semibold) | Headings, titles |
| Numbers and metadata | **Inconsolata** + `tabular-nums` | Dates, durations, counts, timestamps |

Numbers are always set in Inconsolata at about 70% opacity in the muted colour, so digits are fixed-width and columns line up like a ledger. Sentence case everywhere; no all-caps.

## Principles

Hyper-minimalist, utilitarian, typewriter- and terminal-leaning.

- **Editorial monospace.** Mono headings over a sans body read like a programmer's notebook, not a glossy blog.
- **Index-like.** Information is laid out like a table of contents: date · title · dotted leader · duration.
- **Monochrome plus one signal colour.** Grey does the work; orange marks only what matters.
- **Quiet and spacious.** One narrow column, large margins, lots of empty space. 1px rules and dotted dividers instead of boxes.
- **Low ornament.** No shadows, no gradients, small radii. Secondary information recedes through opacity, not size.
- **Marginalia.** Asides sit in the margin, like footnotes in a printed essay.
- **Calm motion.** Short, smooth, nothing flashy.

## Geometry

Marcelo's graphic language is geometry: **prisms, pyramids, triangles, and nested forms.** They read as sacred geometry, as utilitarian, and as minimal at once, which is the brand.

- **Line-drawn and flat.** Use an axonometric view with no perspective, no 3D rendering, and no lighting effects. Edges are thin, even, dark lines.
- **Flat grey faces.** A form's faces are flat fills from the grey scale (`#F5F5F5`, `#EBEBEB`, `#D6D6D6`, plus one deeper grey such as `#9E9E9E` for the shadowed side). Depth comes from the value step between faces, not from shading.
- **One orange face or edge.** Orange marks the part of the form that carries the idea. On the accent background, the form is white lines on orange.
- **Nesting shows growth.** A smaller form inside a larger one shows a stage inside a stage, as in boyhood inside manhood.
- **Labels on a rule.** Each label sits at the end of a hairline rule that points at the part it names, like a textbook diagram.
- **Dotted leaders connect.** Use them as on the website index: a dotted line joining a name to its value.
- Circles, rings and dots are still allowed when the idea is a centre or a boundary, but reach for prisms first.

## Words on screen

These rules are Marcelo's, and they hold for every graphic:

- Show only the video's core concepts, in the words Marcelo uses for them. Don't invent new framings, subtitles or explanations.
- Use one to three words per label and a handful per graphic. If a word doesn't name a core concept, cut it.
- No watermarks, logos, handles, episode numbers, source credits, or decorative captions. Nothing should read like markup instead of meaning.
- One idea per graphic.

## Motion

- Calm and deliberate. Edges draw on like a pencil line, faces fill flat after their edges, and labels fade in after the shape they name.
- Use a soft ease-out with no bounce, overshoot, shake, or flashy transitions.
- Movement carries meaning: a form that grows past its edge has no limit, and a line that closes around it is a limit. If a movement doesn't say something, don't add it.
- Hold the final state for a few seconds so it can sit under the voice.

## Avoid

Saturated colours other than the accent, gradients, glows, drop shadows, 3D renders, stock icons, emoji, kinetic typography, busy backgrounds, and anything that looks like a corporate explainer or a slide deck.

## References

Saved in `/images/design/` (git-ignored):

- **`kwml-pyramid.png`:** the boyhood/manhood diagram from *King, Warrior, Magician, Lover*. A large line-drawn pyramid (manhood) contains a smaller one (boyhood). The front faces are white and the right faces are flat greys, darker on the inner pyramid. Two labels, "Manhood (Man Psychology)" and "Boyhood (Boy Psychology)", each sit on a horizontal rule that runs into the pyramid. It's the model for geometry in graphics: one form, a few words, the whole concept.
- **Marcelo's website** (the screenshot wasn't kept): a light grey `#F5F5F5` page, one narrow column. At the top, his name in semibold sans, then a one-line bio and a full-width 1px rule. Below that, a featured post: title, a muted metadata line ("Oct 15, 2025 · 5 min"), and a one-line description. Then "My Writing": an index where each row is a date in grey mono (`2025-05-19`), a title in sans, a dotted leader, and a reading time in grey mono ("3 min"). A hovered title turns orange, and that's the only colour on the page.
