---
name: repurpose
description: Turn one of Marcelo's long-form pieces (a transcript or article) into 10 X posts, 10 LinkedIn posts, 10 reel scripts, and 10 ad scripts in his voice, built on the hooks, angles, and formats working right now, and written mostly from his own lines. Saves them to the piece's channels/ folder, and graduates the ones he picks into their own content folder and the Notion Content Pipeline. Use whenever Marcelo types /repurpose, asks to repurpose, cut down, atomise, or "turn this into posts / reels / ads / clips", wants social content or ad scripts from a video or article, or says a derivative is going ahead and should go to Notion, even if he doesn't say "repurpose".
---

# Repurpose

Take one long-form piece and rework it into short pieces that perform, without losing what made it his.

**The rule behind everything here:** the further a piece drifts from what Marcelo actually said, the worse it gets. So the bulk of the work is *reworking his existing lines* into proven formats, not writing new material. Per channel, **8 pieces are rework and 2 are lateral**: the lateral ones take a thread somewhere new, but they still start from one of his lines.

## 0. Gate

The folder (`content/{mm-yyyy}/{title}/`) needs:

- **A source**: `transcript.md` or `article.md`. If both exist, use the transcript for reels and ads (it's already spoken voice) and either for X and LinkedIn.
- **A clear concept and angle**: from `idea.md`, `brief.md`, or `research.md`.

If either is missing, stop and say what's missing. Never make up the angle.

## 1. Read the source and find the threads

Read the whole source. Find the 12–20 **threads** in it: distinct ideas, each carried by specific lines of his, such as a story, a sharp claim, a reframe, or a number. Note the line numbers. These are your raw material; don't save them as a separate file. They show up as the `Source:` link on each piece.

Also read the voice: load `marcelo-voice:marcelo-voice` and `marcelo-writing`, plus `marcelo-brand` for beliefs and anti-positioning.

## 2. Research what's working

Run these in parallel. Each writes into the folder's `research.md` under its own heading, replacing that section if it exists:

- `social-search` for X (`twitter` + `tweet`, and `thread`), heading `## Social research: X`.
- `social-search` for LinkedIn, heading `## Social research: LinkedIn`.
- `social-search` for reels (`instagram` + `reel`, `youtube` + `short`), heading `## Social research: Reels`.
- `ad-search` for ads, heading `## Paid ads`. Every ad is for Maxed. Pick SaaS or VIP from the source's angle; if it's unclear, ask.

The topic for every search is the piece's angle, not just its subject. If `research.md` already has a section from the last 30 days, reuse it instead of searching again.

## 3. Write

Read `references/channels.md` for each channel's shape. Then, for each channel, pair threads with frames from the research and write 10 pieces.

**Rework (8 per channel):**
- Keep his lines as close to verbatim as the format allows. Trim, reorder, and cut filler; don't paraphrase a line that already works.
- The hook can be newly written to fit a proven frame, but its substance comes from his lines.
- Spread the threads across the 10. No more than two pieces per thread per channel.

**Lateral (2 per channel):**
- Start from one of his lines, then push it: a new application, a sharper contrarian take, or a story format he didn't use.
- Never invent stories, numbers, clients, or quotes in his name. If a piece needs one, leave `[TODO: …]`.

**Reuse the frame, never the substance** of the posts and ads you researched.

Each piece starts with a header:

```markdown
### 04 · rework
Source: transcript.md L112–118
Frame: contrarian one-liner → 3 lines → reframe ([@creator, 6.1x](url))

{the piece}
```

Number pieces 01–10 in each file. Lateral pieces say `lateral` in the header, and their `Source:` is the line they start from.

## 4. Score and fix

Score every piece out of 10 on:

1. **Fidelity**: rework pieces trace to his lines; nothing reads as new material wearing his name. Lateral pieces are judged only on whether they're grounded in his line.
2. **Hook**: the opening matches a proven frame and stops the scroll in its first line, or for video in its first 3 seconds.
3. **Voice**: the `copywriter` rubric's bar. Would a long-time follower believe he wrote it? No slop (`copywriter/references/slop.md`).
4. **Format fit**: it reads like a native post on that platform, at the right length and structure (`references/channels.md`).

Rewrite anything below 8, lowest score first. Don't put the scores in the files. Report them in chat as one line per channel with the weakest piece named.

## 5. Save

Write to `{title}/channels/`: `x.md`, `linkedin.md`, `reels.md`, `ads.md`. Each file opens with one line naming the source and date, then the 10 pieces. If a file already exists, ask before overwriting; pieces marked as graduated must be kept.

Then tell Marcelo which 2–3 pieces per channel you'd back, and why.

## 6. Graduate

When Marcelo picks a piece to film or run:

1. **New folder**: run `.claude/skills/new/scripts/new.sh "<title>"`, then write:
   - `script.md`: the piece, expanded to a full script if it needs one (shot notes for reels, hook variants for ads), still in his voice.
   - `data.md`: see below.
2. **Notion**: create a row in the **Content Pipeline** data source `collection://36e67cef-c0e3-808a-af3b-000babc8db50` (load `notion-create-pages`):
   - **Name**: the title.
   - **Status**: `Scripted`.
   - **Format**: tag it with the table below. Always tag.
   - **Marketing Angles**: for ads, link the matching angle if one exists (check the Marketing Angles relation's data source).
   - **Body**: the script.
3. **Mark it** in the source file: add `→ graduated: content/{mm-yyyy}/{title}` to the piece's header line.

Confirm the Notion row with Marcelo before creating it. It's shared with the team.

| Piece | Format tags |
|---|---|
| Organic reel | `Reel`, `Organic` |
| Ad for the Maxed SaaS | `Ad Creative`, `SAAS`, plus the creative type: `Reel`, `Static`, `UGC`, or `VSL` |
| Ad for Maxed VIP | `Ad Creative`, plus the creative type: `Reel`, `Static`, `UGC`, or `VSL` |
| X or LinkedIn piece big enough to track | `Organic`, plus `Static` or `Carousel` |

These match the Pipeline's board views: Organic is everything without `Ad Creative`, Marketing (SAAS) is `Ad Creative` + `SAAS`, and Marketing (VIP) is `Ad Creative` without `SAAS` or `UGC`.

Small X and LinkedIn posts don't need to graduate. Marcelo can post them straight from `channels/`. Once something is live, add its URL to the source folder's `data.md`.

## data.md

Every content folder can have one. It holds links and metadata only, never content:

```markdown
# Data

- Notion: {Content Pipeline page URL}
- Source: content/{mm-yyyy}/{parent-title} (channels/reels.md #04)
- Published:
  - Instagram: {url}
  - YouTube: {url}
- Meta ads: {ad / ad set links}
- Newsletter: {Resend broadcast ID}
```

Only include the lines that have a value. Add new kinds of link as they come up.
