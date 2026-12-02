# Content Engine

## Structure

```
/images                          # git-ignored; global reference images (artists; /design for design refs; /thumbnails for thumbnail refs; /marcelo for face photos)
/broll                           # git-ignored; global video b-roll library, indexed in catalog.json (broll skill)
/content                         # all content we create
  /{mm-yyyy}                     # month-year, e.g. 12-2026
    /{title}                     # one folder per piece of content (kebab-case)
    /{series}/{part-n-title}     # or, for a series, one folder per part
      data.md                    # links and metadata: Notion page, published URLs, Meta ad links, etc.
      idea.md                    # a rough sketch of the idea, in Marcelo's words
      transcript.md              # what Marcelo actually said, chunked, with images inline
      script.md                  # a script we generate from research + ideation
      research.md                # all research for the video, incl. image credits
      brief.md                   # optional for now
      /channels                  # derivatives of this piece (repurpose skill)
        x.md, linkedin.md, reels.md, ads.md   # 10 each
      /edit                      # HyperFrames project: the edit itself, as HTML
        words.json               # word-level timestamps from transcribing the raw footage
        edl.json                 # the chosen takes: source, in, out, why
      /exports                   # rendered videos
      /library                   # git-ignored; every asset for this video
        /raw                     # camera footage
        /proxies                 # H.264 1080p copies for editing
        /images                  # images pulled via the image-search skill
        /thumbnails              # generated thumbnails, thumb-n.png (thumbnail skill)
        /broll                   # clips pulled from /broll via the broll skill
        /motion                  # rendered Remotion graphics
/motion                          # Remotion project for motion graphics
  /src                           # compositions, registered in src/Root.tsx
/.claude/skills                  # project skills (new, repurpose, marcelo-brand, marcelo-writing, copywriter, image-search, social-search, ad-search, maxed, motion-graphics, launch, newsletter, broll, thumbnail, higgsfield-*, hyperframes-*, media-use, remotion-*, resend-*)
```

## New content

Every piece starts with the `new` skill (`/new`). Its script scaffolds `content/{mm-yyyy}/{title}/` with `library/`, `channels/` and `exports/`, and whatever Marcelo hands over goes into the matching file: an idea into `idea.md` (a rough sketch, not compressed), an article into `article.md`, a script into `script.md`. Only create the `.md` files a piece actually needs.

## Transcript vs. script

A video folder has one or both of these. They are different things; don't mix them up.

**`transcript.md`**: Marcelo provides a transcript of what he said or delivered.
- Keep his words verbatim. Don't rewrite, tidy, or fix filler words.
- Format it into conceptual chunks: one idea per paragraph, about 2–4 sentences. Not too short, not too long. Split long run-on paragraphs at natural idea boundaries.
- Add `##` section headings where the topic shifts, so the transcript is easy to navigate.
- After the image search, insert each image directly below the chunk it illustrates, as a Markdown image:
  `![Artist, Title (Year)](library/images/file.jpg)`
  This renders inline in Markdown preview, so it's clear exactly what goes where.
- Under each image, add a blockquote. Its first line is the image's filename in code style, so it's visible and searchable in Markdown preview (`` > `friedrich_stages-of-life_1835.jpg` ``), then a blank `>` line, then a 2–4 sentence caption. Write it as an aside in the style of the historical sidebars in a Robert Greene book: the era, the story behind the painting, its motifs, and the idea the artist was communicating. Let it resonate with the concept rather than explain the link. It should be tasteful, a little philosophical, and historically accurate. Transcript + images + captions will later be turned into standalone articles.

**`script.md`**: a script we generate together from research and ideation, to be said on camera.
- Written in Marcelo's voice (use the `marcelo-writing` skill).
- No image search at this stage. Images come later, once there is a transcript of what was delivered.

## Repurposing and the pipeline

Once a long-form piece has a transcript or article, the `repurpose` skill turns it into derivatives in `{title}/channels/`: X posts, LinkedIn posts, reel scripts, and ad scripts, ten each, mostly reworked from Marcelo's own lines.

Everything stays local until we agree to move a piece forward. Small posts can go out straight from `channels/`. When something gets filmed or run as an ad, it **graduates**: it gets its own `content/{mm-yyyy}/{title}/` folder with a `script.md`, and a row in the Notion **Content Pipeline** at status **Scripted**, with its Format tagged. That folder's `data.md` holds the Notion link.

## Motion graphics

`motion/` is a Remotion project for simple motion graphics that drive a video's core idea home. To make them, use the `motion-graphics` skill. It covers picking moments, design, people, code layout, rendering, and credits.
- How anything we design looks lives in `marcelo-brand/references/design.md` (taken from Marcelo's website). Painting art direction lives in `paintings.md`.
- Finished graphics render to the video's `library/motion/`. View them there; `npm run dev` in `motion/` is only for editing.

## Editing

Videos are edited with HyperFrames: `edit/` is an HTML project where each clip, image, graphic and caption is an element with a start, duration, trim and track. `npx hyperframes preview` opens the browser editor on it (edits save back to the HTML); `npx hyperframes render` renders it. Read the `hyperframes` skill before touching an edit. Remotion graphics, paintings, and b-roll are all layers placed in it.
- Edit working files live inside `edit/`, never at the video's top level: `edit/words.json` (word timestamps from transcribing the footage) and `edit/edl.json` (the chosen takes). Source paths inside `edl.json` stay relative to the video folder (e.g. `exports/…`, `library/raw/…`).
- B-roll lives in `/broll`; find and pull it with the `broll` skill.
- Media must sit inside the video's folder, so pull assets with `cp -c` (an APFS clone: instant, no extra disk).

**Where things live:** reference files hold taste, and skills hold workflow. `marcelo-brand` is who Marcelo is and how things look; `marcelo-writing` is how he writes, and `copywriter` writes in that voice and scores the result against a rubric. `image-search` and `motion-graphics` are the workflows that read it. `social-search` uses the Eden MCP to find the hooks, angles, and formats outperforming on a video's topic, and writes them into `research.md` before scripting. `ad-search` does the same for paid ads via the Foreplay MCP: long-running ads on a topic or offer, their hooks, angles, formats, offers and CTAs. Every ad is for Maxed, Marcelo's SaaS; `maxed` is its brand, business and design source of truth (Notion docs + `references/design.md`), kept separate from `marcelo-brand`. `newsletter` broadcasts an article to the email list via the Resend MCP. `repurpose` turns a long-form piece into social posts, reels and ads, and graduates the chosen ones to Notion. The `remotion-*` and `resend*` skills are tooling.

## Conventions

- New content goes in `content/{mm-yyyy}/{title}/` using the current month and year. Series go in `content/{mm-yyyy}/{series}/{part-n-title}/`.
- `data.md` holds links and metadata that don't belong in the content files: the Notion page, published URLs (Substack, Instagram, YouTube, X, LinkedIn), Meta ad links, Resend broadcast IDs. Keep `script.md`, `article.md` and the rest clean of it.
- `research.md` holds everything researched for the video: notes, sources, and a credit line for every image in `library/images/`.
- `library/` is the video's asset workspace (images, video, audio). Any `library/` directory is git-ignored, so the text files can be pushed without assets.
- Nothing in `/images`, `/broll`, or any `library/` is committed.
- Skills live in this project's `.claude/skills/`, never in the global `~/.claude/skills/`.
