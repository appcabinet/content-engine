---
name: new
description: Start a new piece of content. Scaffolds its folder with a script, then saves whatever Marcelo gave (an idea, article, script, or transcript) into the right file. Use whenever Marcelo types /new, vents or dumps a video or post idea, says "video idea", "new piece", "I could make a video about", "note this down", or hands over a draft that has no folder yet.
---

# New

1. Check `content/` for an existing folder this belongs in. If there is one, add to it instead, and say so.
2. Pick a short title and run `.claude/skills/new/scripts/new.sh "<title>" [series]`. It creates `content/{mm-yyyy}/{title}/` with `library/`, `channels/` and `exports/`, and prints the path.
3. Save what he gave into the matching file, and only that file:
   - an idea → `idea.md`: a rough sketch in his own words. Tidy it, but don't compress it; keep his phrasing, tangents, and examples.
   - an article → `article.md`, a script → `script.md`, a transcript → `transcript.md` (format per CLAUDE.md).
4. Reply with the path.
