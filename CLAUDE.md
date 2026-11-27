# Content Engine

## Structure

```
/images                          # git-ignored; global aesthetic reference images
/content                         # all content we create
  /{mm-yy}                       # month-year, e.g. 11-26
    /{video-title}               # one folder per video
    /{series}/{part-n-title}     # or, for a series, one folder per part
      transcript.md              # what Marcelo actually said, chunked, with images inline
      script.md                  # a script we generate from research + ideation
      research.md                # all research for the video, incl. image credits
      brief.md                   # optional for now
      /library                   # git-ignored; every asset for this video
        /images                  # images pulled via the image-search skill
/.claude/skills                  # project skills (marcelo-brand, image-search)
```

## Transcript vs. script

A video folder has one or both of these. They are different things; don't mix them up.

**`transcript.md`**: Marcelo provides a transcript of what he said or delivered.
- Keep his words verbatim. Don't rewrite, tidy, or fix filler words.
- Format it into conceptual chunks: one idea per paragraph, about 2–4 sentences. Not too short, not too long. Split long run-on paragraphs at natural idea boundaries.
- Add `##` section headings where the topic shifts, so the transcript is easy to navigate.
- After the image search, insert each image directly below the chunk it illustrates, as a Markdown image:
  `![Artist, Title (Year)](library/images/file.jpg)`
  This renders inline in Markdown preview, so it's clear exactly what goes where.
- Under each image, add a 2–4 sentence caption as a blockquote (`> ...`). Write it as an aside in the style of the historical sidebars in a Robert Greene book: the era, the story behind the painting, its motifs, and the idea the artist was communicating. Let it resonate with the concept rather than explain the link. It should be tasteful, a little philosophical, and historically accurate. Transcript + images + captions will later be turned into standalone articles.

**`script.md`**: a script we generate together from research and ideation, to be said on camera.
- Written in Marcelo's voice (use the `marcelo-brand` skill).
- No image search at this stage. Images come later, once there is a transcript of what was delivered.

## Conventions

- New videos go in `content/{mm-yy}/{video-title}/` using the current month and year. Series go in `content/{mm-yy}/{series}/{part-n-title}/`.
- `research.md` holds everything researched for the video: notes, sources, and a credit line for every image in `library/images/`.
- `library/` is the video's asset workspace (images, video, audio). Any `library/` directory is git-ignored, so the text files can be pushed without assets.
- Nothing in `/images` or any `library/` is committed.
- Skills live in this project's `.claude/skills/`, never in the global `~/.claude/skills/`.
