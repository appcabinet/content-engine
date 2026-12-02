---
name: copywriter
description: Write or rewrite an article, essay, or post in Marcelo's voice, then score it against a voice rubric and keep adjusting until every criterion reaches 8/10. Use whenever Marcelo asks to write up an article, turn notes, a brief, or a transcript into a piece, polish or rewrite a draft, make something "sound like me", de-slop it, or check or score writing against his voice, or types /copywriter, even if he doesn't say "voice".
---

# Copywriter

Write the piece, score it against the rubric, fix what's weak, repeat. The bar behind every score is one question: **placed next to Marcelo's published articles, would a long-time reader believe the same person wrote it?**

## Before you start

Read:

1. `.claude/skills/marcelo-writing/references/fingerprint.md`: his voice, shown through verbatim passages. This is the benchmark.
2. The article in `.claude/skills/marcelo-writing/articles/` closest to the piece's register, in full. `god-capitalism-and-self-help.md` is the best single example of his style.
3. `references/slop.md`: AI habits to remove, as slop/fix pairs.

## The loop

### 1. Write

Write from whatever Marcelo gave you: notes, a brief, a transcript, a draft. If it's already a draft, keep its ideas and structure and work on the sound.

**Keep it short.** Cut every quote down to the lines that carry the point, mark cuts with `[…]`, and retell stories in a few sentences. When a section repeats an earlier idea, drop it. A Substack article should take five minutes to read, not ten.

**Use 3–5 images at most.** Pick the paintings that hit the biggest turns: one near the opening, then one at each major shift. Space them out so they set the pace, and never put two in neighbouring paragraphs. Each image gets a one-line credit in italics. If the source has more images, the rest stay out.

Use only his material for stories, opinions, quotes, and facts. Don't invent an anecdote or a quote in his name. If the piece needs one, leave a `[TODO: ...]` and mention it.

### 2. Score

Score each criterion out of 10. Before each score, quote the weakest line for that criterion; it keeps the scoring honest, and it tells you exactly what to fix.

| # | Criterion | A 10 looks like |
|---|---|---|
| 1 | **Same author** | Indistinguishable from his articles. Nothing reads as competent generic prose. |
| 2 | **Cadence** | Long reflective sentences broken by short declaratives; a one-line paragraph at each turn; paragraphs of 2–4 sentences. Not uniform, not chopped into one-liners. |
| 3 | **Punctuation** | Semicolons joining halves of a thought; spaced dashes used sparingly; dry parentheticals; italics on the payoff phrase; bold only for a definition; one exclamation at most. |
| 4 | **Word choice** | His connectives (*However, Regardless, Namely, Simply put, As I see it*); plain grammar with a few precise literary words; concrete over abstract; Canadian spelling. No AI vocabulary. |
| 5 | **Free of slop** | None of the patterns in `references/slop.md`: no "it's not X, it's Y", fragment stacks, comma-layered triplets, self-answered questions, "here's the thing". |
| 6 | **His presence** | First person; views marked as his ("in my opinion"); plain admissions; a line of dry humour; sources named and woven in his way. |
| 7 | **Grounded** | Every story, quote, and fact comes from his material. Nothing invented. |
| 8 | **Clarity** | Every word earns its place; nothing said twice; every sentence sounds natural read aloud. |

### 3. Adjust

If any criterion is below 8, fix the lowest first, then score again. Stop when everything is 8 or higher, or after ten rounds. If something is stuck, it's usually missing material only Marcelo can give; say what it is.

### 4. Deliver

Give the piece (written to the video's folder if there is one), then the final scorecard:

```
Round 2 — all ≥ 8 ✓
1 Same author   9   2 Cadence      8   3 Punctuation  9   4 Word choice  8
5 Slop         10   6 Presence     8   7 Grounded    10   8 Clarity      9
Weakest spot: "<line>" — <why>
```

## Optional: fingerprint check

`scripts/fingerprint.py <file>` compares sentence length, paragraph shape, and punctuation rates against his articles, and flags AI words, contrast hooks, and American spellings. Use it when a piece scores well but still feels off, or Marcelo asks why. It's a smoke detector, not a judge.
