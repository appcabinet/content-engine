---
name: thumbnail
description: Make an on-brand YouTube thumbnail for one of Marcelo's videos (hyper-minimalist, cinematic, all caps, in one of his three colour modes), generated in one shot, image and headline together, by Higgsfield's Nano Banana 2.1 with Marcelo's face photos and any guests as references. Use whenever Marcelo types /thumbnail, asks for a thumbnail, cover, or "something to click on" for a video, or wants a frame turned into a thumbnail, even if he doesn't say "thumbnail".
argument-hint: "[video folder] [headline] [white|orange|black]"
---

# Thumbnail

Every thumbnail is on brand: one of three colour modes, hyper-minimalist, cinematic, all caps. Higgsfield generates the whole thing, text included, in a single image.

Read `references/style.md` first. It defines the modes and the look. For CLI mechanics (cost, `--wait --json`), see `higgsfield-youtube-thumbnail`, but its MrBeast look doesn't apply here.

## 1. Gather

- **The video.** Read `idea.md` (titles and a thumbnail line are often there), plus `script.md` or `transcript.md` if needed.
- **Marcelo's face. Always pass three photos** from `images/marcelo/`: `marcelo-handsome-direct.png`, `marcelo-neutral-direct.png`, and `marcelo-talking-angle.png` (his three-quarter view). One photo isn't enough: the model invents the angles it hasn't seen and his likeness drifts.
- **Guests or clients.** A photo of each, usually a frame in the video's `library/images/`. Up to two.
- **Mode.** White, orange or black (see `style.md`). Use the one Marcelo names; otherwise pick by tone, and default to orange for a payoff or number.

Don't pass the reference thumbnails in `images/thumbnails/` to Higgsfield. They're off-brand in colour and leak into the result. Use them only to borrow a composition idea, described in words.

## 2. Write the copy

ALL CAPS, always. One or two lines, 2–6 words in total, huge. Use Marcelo's words, and only promise what the video delivers: a plan isn't a result, and a one-hour session isn't "30 minutes". Pick one small element for the accent colour: an arrow, a symbol or a single word.

Example: `$0 → $10K` / `A MONTH`, with the arrow as the accent.

## 3. Generate

Cost first: `higgsfield generate cost nano_banana_2_1 ...` with the same flags (3 credits at 4K at the time of writing). Generate **one image** unless Marcelo asks for more.

Fill in `references/prompt-template.md`, write it to a file in the scratchpad, and pipe it on stdin. Images go in this order: Marcelo's three photos, then guests.

```bash
higgsfield generate create nano_banana_2_1 --aspect_ratio 16:9 --resolution 4k \
  --image images/marcelo/marcelo-handsome-direct.png \
  --image images/marcelo/marcelo-neutral-direct.png \
  --image images/marcelo/marcelo-talking-angle.png \
  --image <guest photo> \
  --wait --json < prompt.txt
```

Download `result_url` into the video's `library/thumbnails/` as `thumb-<mode>-<n>.png`.

## 4. Check

Look at the image before showing it:

- **On brand:** only the mode's three colours, plus skin tones. A plain, empty backdrop, with nothing that isn't the people, the one prop, or the text.
- **Text** is all caps and matches the copy character for character. The accent is on the right element, and nothing else is written anywhere.
- **Marcelo** looks like Marcelo: a Latino man with fair, light skin. His skin isn't darkened and his ethnicity or features haven't drifted. He's clean-shaven, with clear skin and no eye bags.
- **Guests** match their photos.
- No face is covered by text. It reads at 120px wide.

If the likeness or text is wrong, regenerate once with the problem named in the prompt. Then show Marcelo the result, the copy and the credits spent.
