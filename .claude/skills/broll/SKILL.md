---
name: broll
description: Index, search, and pull video b-roll from Marcelo's local /broll library into a video's library/broll folder. Use whenever Marcelo adds clips to /broll, asks to index or catalog b-roll, asks for b-roll, footage, cutaways, or "something to cover this line", or when building a HyperFrames edit that needs footage over a talking head, even if he doesn't say "b-roll".
---

# B-roll

`/broll` at the repo root is Marcelo's local footage library. It's git-ignored, like `/images`. Clips live in category folders he picks (`/broll/{category}/clip.mp4`); don't reorganise them without asking.

`/broll/catalog.json` indexes every clip: duration, resolution, fps, codec, three stills, and a description written by looking at them. It's how clips get found, so keep it current.

Paintings are not b-roll. Stills come from the `image-search` skill; this skill is for video.

## 1. Index

Run after Marcelo adds, moves, or deletes clips, and before any search:

```bash
node .claude/skills/broll/scripts/index.mjs
```

It probes new and changed files, writes stills to `/broll/.thumbs/{id}/1-3.jpg` (10%, 50%, 90% through the clip), drops removed files, and keeps descriptions for clips that haven't changed. It prints the ids in `needsDescription`.

For each of those, Read its three stills and fill in its catalog entry:

- `description`: one or two plain sentences of what's on screen and how the camera moves. "Slow push-in on a lone hiker on a ridge at dawn, fog in the valley below." Describe what's there, not what it could mean.
- `tags`: 5–10 lowercase nouns and adjectives a search would use (`mountain`, `fog`, `dawn`, `solitude`, `hiker`).
- `shot`: `wide`, `medium`, `close`, `detail`, `aerial`, or `pov`.
- `mood`: one or two words (`still`, `vast`, `tense`, `warm`).
- `credit`: source and licence if Marcelo says or the filename shows it; otherwise leave `null` (own footage).

Edit `catalog.json` in place. Batch many clips with a short script rather than one edit each.

## 2. Search

Work from the line being covered, in `transcript.md` or `script.md`. As with paintings, turn the idea into a concrete scene first ("the old self burning away" → fire, embers, night), then search the catalog for that scene:

```bash
jq -r '.clips[] | select((.tags | index("fog")) or (.description // "" | test("fog"; "i"))) | "\(.id)  \(.duration)s  \(.shot)  \(.description)"' broll/catalog.json
```

Prefer clips that match the frame (landscape for YouTube, portrait for shorts) and are long enough for the line. Look at the stills of the top candidates before choosing; the description can miss what matters. Marcelo's taste is the Romantic sublime: vast, quiet, natural, a lone figure, light through weather (see `marcelo-brand/references/paintings.md`). Skip anything that reads as stock-footage cheerful.

Propose picks as a short table: line → clip id → why. Don't pull until Marcelo agrees, unless he asked you to just do it.

## 3. Pull

HyperFrames wants media inside the video's folder, so pulled clips are copied into `content/{mm-yyyy}/{title}/library/broll/`. Use an APFS clone, which is instant and takes no extra disk space:

```bash
mkdir -p content/{mm-yyyy}/{title}/library/broll
cp -c broll/{category}/clip.mp4 content/{mm-yyyy}/{title}/library/broll/
```

Keep the original filename. Then add a line per clip to the video's `research.md` under a `## B-roll` heading: filename, catalog id, and the credit if it has one.

If the library has nothing that fits, say so and describe the shot that's missing, so Marcelo can film or source it.
