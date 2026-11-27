---
name: motion-graphics
description: Make minimal motion graphics for one of Marcelo's videos in his design system (greys plus one orange, Source Sans 3 and Inconsolata, prisms and pyramids), using the Remotion project in motion/. Use whenever Marcelo asks for motion graphics, animations, diagrams, animated explainers, or "graphics for this video", or wants an idea from a transcript visualised or animated, even if he doesn't say "motion".
---

# Motion graphics

Make simple graphics that drive a video's core idea home. The graphic carries the idea; the words only name it.

## 1. Read the design first

Read `.claude/skills/marcelo-brand/references/design.md`. It defines the colours, the three background modes, the type, the geometry, and the rules for words on screen. Everything below assumes it.

## 2. Pick the moments

Work from the video's `transcript.md` (what Marcelo actually said). Pick the heaviest moments, where a picture lands the idea harder than words: a thesis, a turning point, a model, a contrast, a named person. Keep one idea per graphic. Skip anything a painting or his face already carries.

For each moment, note the transcript line it goes under and the 1–3 words it will show, in his words.

## 3. Design each graphic

- **Background mode:** white for everyday graphics; black or accent for the one or two graphics that carry the most weight.
- **Form:** reach for geometry first, such as prisms, pyramids, triangles, and nested forms. Use circles when the idea is a centre or a boundary. Make the form *do* the idea: nesting for stages, a closing line for a limit, a face turning orange for what matters.
- **Labels:** put them on a hairline rule pointing at the part they name (`RuleLabel`), or beside it. Use Source Sans 3 for concepts and Inconsolata for numbers and headings.
- **Orange:** only on the one face, edge or element that carries the idea.

## 4. People

When a graphic names a real, searchable person, show them:

1. Find a portrait with the `image-search` skill. Prefer public-domain portraits or Creative Commons photos.
2. Save it to the video's `library/images/` and credit it in `research.md`, including any attribution the licence requires.
3. Copy it into `motion/public/{video}/` (git-ignored) for Remotion.
4. Show it cropped to a simple shape, with the name beneath as a label.

## 5. Build

Use the `remotion-*` skills (`remotion-markup` and `remotion-interactivity` for markup, `remotion-docs` for APIs).

- `motion/src/theme.ts` holds the tokens, palettes per mode, and fonts. Never hard-code a colour.
- `motion/src/components/` holds the shared pieces: `Stage` (takes `mode`), `Label`, `Heading`, `Numeral`, `Line`, `DottedLeader`, `RuleLabel`, and `Pyramid`. Add new reusable forms here, such as a prism or another solid.
- One-off scenes go in `motion/src/{video}/`.
- Register each graphic in `motion/src/Root.tsx` inside a `<Folder>` named after the video, in transcript order, with ids like `{video}-01-{idea}`.
- `motion/src/design-system/` holds sample compositions of the system. Look at them before inventing something new.
- `motion/src/kwml-part-1/` is frozen in the old style, with its own `legacy/` theme. Don't use it as a model.

## 6. Motion

Edges draw on like a pencil line, faces fill flat after their edges, and labels fade in after the shape they name. Use a soft ease-out with no bounce. Hold the end state for a few seconds. If a movement doesn't say something, cut it.

## 7. Check, render, record

1. Render stills at the key frames (`npx remotion still <id> out.png --frame=N --scale=0.5`) and look at every one. Check them against `design.md`: greys plus one orange, no extra words, nothing that reads as a watermark.
2. Run `npm run lint` in `motion/`.
3. Render each graphic to the video's `library/motion/{id}.mp4`.
4. Add a "Motion graphics" table to the video's `research.md` listing each file, what it shows, and the transcript line it goes under.

## Viewing

The finished MP4s sit in the video's `library/motion/` folder. Open it in Finder and use Quick Look (select all, press Space). `npm run dev` (Remotion Studio) is only needed to edit a graphic, and an edited graphic has to be re-rendered.
