---
name: thumbnail
description: Make a YouTube thumbnail for one of Marcelo's videos in his style (Dan Koe's simplicity in Marcelo's grey-and-orange palette), from a frame or photo of the video, using Higgsfield to generate the image and a local overlay for the headline. Use whenever Marcelo types /thumbnail, asks for a thumbnail, cover, or "something to click on" for a video, or wants a frame turned into a thumbnail, even if he doesn't say "thumbnail".
argument-hint: "[video folder or source image] [headline]"
---

# Thumbnail

One person, a few words, a lot of empty space. Generate a clean, text-free image with Higgsfield, then bake the headline on locally so the type is exact and on-brand.

Before starting, read `references/style.md` (the look) and `.claude/skills/marcelo-brand/references/design.md` (colours and type). For CLI mechanics, `higgsfield-youtube-thumbnail` is the underlying Higgsfield workflow. This skill overrides its look: no MrBeast grade, no Anton, no all-caps.

## 1. Gather

- **The video.** Read `idea.md` (it often has a thumbnail line and titles), and `script.md` or `transcript.md` if needed. The thumbnail can only promise what the video delivers.
- **The source image.** A frame or photo Marcelo names, usually in the video's `library/images/`. If none is given, ask for one or pull a frame from `library/proxies/`.
- **Face references.** Marcelo's face photos live in `/images/marcelo/` (git-ignored). Attach 2–4 of the clearest, front-facing ones after the source image, so the face stays true even when the source shows him in profile. If the folder is empty, carry on with the source image alone and say the likeness may drift.
- **The headline.** 2–4 words in Marcelo's words, one line of which goes in the orange box. Usually the core concept or the number (`$0 → $10k/mo`, `stop selling photos`). If the idea.md already proposes one, use it.

## 2. Generate the clean image

Cost first: `higgsfield generate cost nano_banana_pro --aspect_ratio 16:9 --resolution 4k --image <src>` (4 credits at the time of writing). Tell Marcelo if a run will cost more than about 20 credits.

Write each prompt to a file in the scratchpad and pipe it on stdin:

```bash
higgsfield generate create nano_banana_pro --aspect_ratio 16:9 --resolution 4k \
  --image <source> [--image /images/marcelo/face-1.jpg ...] --wait --json < prompt.txt
```

The prompt, in this order:

1. **Image manifest:** `IMAGE REFERENCES: image 1 = ...; image 2 = ...`, naming who is who.
2. **Frame:** `Minimal, editorial YouTube thumbnail photograph, 16:9, single continuous frame. Photoreal, quiet and premium, NOT glossy, NOT oversaturated.`
3. **No text:** `No text, no readable UI labels, no logos, no watermark.`
4. **Each person:** the identity-lock line from `higgsfield-youtube-thumbnail` (same bone structure, eyes, nose, jaw, skin tone, hairline; do not beautify), then framing (chest-up), gaze (into the lens for the hero), and a calm, serious expression.
5. **Location:** the real room from the source, thrown far out of focus into dark grey bokeh.
6. **Composition:** people on one side (about 60%), the other side clean, empty negative space for the headline.
7. **Light and grade:** soft key light, subtle cool rim, near-monochrome, desaturated cool grey, deep soft blacks. All faces crisply sharp.

Make two variants by default, as separate calls with different concepts (for example, direct-to-camera portrait vs. candid documentary moment). Never use `--count`. Cap at four generations unless Marcelo asks for more.

Download each `result_url` into the video's `library/thumbnails/` as `clean-<variant>.png`.

## 3. Check

Look at every result before showing it:

- Faces match the real people. If not, retry once, adding face references if any exist.
- No stray text, logos or watermarks.
- The text side is genuinely empty.
- It reads at thumbnail size: the face and the box are clear.

## 4. Bake the headline

```bash
.claude/skills/thumbnail/scripts/render.sh library/thumbnails/clean-a.png library/thumbnails/thumb-a.png \
  "line one" "line two" -- hl=2 side=left mode=dark
```

- `hl` is the boxed line (1–3, 0 for none). `side` is where the text sits, opposite the face. `mode=light` for a light photo.
- The output is 3840×2160, 16:9.

Look at the result. If the text touches a face, swap `side` or shorten the words.

## 5. Deliver

Show Marcelo the finished thumbnails (paths in `library/thumbnails/`) with a one-line label each, plus credits spent. Offer quick changes: other words, another box line, other side, or a fresh variant. A wording change costs nothing; only a new image costs credits.
