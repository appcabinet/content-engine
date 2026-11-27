---
name: idea
description: Capture a raw video idea Marcelo vents in chat. Creates the video folder under the current month and writes a refined, extremely concise idea.md. Use whenever Marcelo types /idea, dumps or rambles a thought that could become a video, or says things like "video idea", "I could make a video about", "note this down as an idea", even if he doesn't say "idea".
---

# Idea

Marcelo vents a potential video idea. Turn it into a folder and a tight `idea.md`, nothing more. No research, script, or images at this stage.

## Steps

1. **Pick the month.** Use today's date as `mm-yy` (e.g. `11-26`). Create `content/{mm-yy}/` if it doesn't exist.
2. **Name the folder.** A short kebab-case title that captures the core idea (e.g. `discipline-is-self-respect`). Check existing folders in `content/` first; if the idea clearly belongs to an existing video or series, add it there instead of creating a duplicate, and say so.
3. **Write `idea.md`.** Distil the vent into its sharpest form. Extremely concise: Marcelo's thinking, not padding. Keep his words and phrasings where they hit; cut the rambling.

## idea.md format

```markdown
# {Working title}

{The core idea in 1–2 sentences.}

- {Key point or angle}
- {Key point or angle}
- {Hook, story, or example he mentioned, if any}
```

Three bullets is a guide, not a target. Use fewer if the idea is simple. Don't invent points he didn't make.

4. **Report back** with the path and the one-line idea. Done.
