---
name: social-search
description: Research what is already working on X, LinkedIn, Instagram, YouTube, and Substack for the video or post Marcelo is making, using the Eden MCP, and pull out the hooks, angles, and formats that are outperforming on that topic. Writes the findings into the video's research.md. Use whenever Marcelo asks what's working, wants hooks, angles, formats, titles, outliers, viral examples, competitor or creator research, "what are people posting about X", or is about to script a video and needs proof of what lands, even if he doesn't say "Eden" or "search".
---

# Social Search

Find the posts on Marcelo's topic that beat their creator's usual numbers, read them, and pull out three things: the **hook**, the **angle**, and the **format**. Everything else Eden does (scheduling, boards, stores, analytics, routines) is out of scope.

## 0. Before you start

- **Check the Eden references are fresh.** If `references/eden/.synced` is missing or older than 30 days, run `scripts/sync.sh`. It re-downloads only the three Eden files this skill uses and prints what changed. If it reports a change, skim the diff for anything that contradicts this file.
- **The tools' own descriptions are the live source of truth.** They update with the MCP. If a description disagrees with this file or `references/eden/`, follow the description.
- **Not connected?** If no `mcp__eden__*` tools exist, or a call returns "OAuth authorization required", tell Marcelo to run `/mcp`, pick **eden**, and sign in. Then start a new session if the tools still don't appear. See `references/eden/connection-and-auth.md`. On any other error, read `references/eden/errors.md` before retrying.

## Allowed tools

Only these. Never call any other `eden_*` tool, and never write anything back to Eden.

| Tool | Use |
|---|---|
| `eden_search_social_content` | The main search: posts ranked by outlier score |
| `eden_read_social_post` | Full body, transcript, on-screen text, carousel slides |
| `eden_study_top_titles` | Title frames from YouTube, Substack, or X articles |
| `eden_study_top_carousels` | Slide-by-slide teardowns of top Instagram carousels |
| `eden_analyze_creator` | A specific creator's outliers and hook patterns |
| `eden_resolve_creator` | Turn a name or handle into an exact creator ref |
| `eden_search_creators` | Find who is winning in a niche |
| `eden_list_workspaces` | Only if a call asks for a `workspaceId` |

## 1. Pin down what we're making

From `idea.md`, `script.md`, or what Marcelo says, get:

- **Topic**: 1–3 defining terms ("discipline", "solo founder", "\"deep work\""). Quote multi-word terms to force an exact phrase.
- **Post type**: decides the platforms and format filter. See the table below.

| Making | `platforms` / `mediaType` | Also run |
|---|---|---|
| YouTube long-form | `youtube` + `video` | `eden_study_top_titles` (`platform: "youtube"`) |
| Short / reel | `youtube` + `short`; `instagram` + `reel` | |
| Carousel | `instagram` + `carousel` | `eden_study_top_carousels` |
| X post / thread | `twitter` + `tweet` or `thread` | |
| X article | `twitter` + `article` | `eden_study_top_titles` (`platform: "twitter"`) |
| LinkedIn post | `linkedin` | |
| Newsletter / article | `substack` + `post` | `eden_study_top_titles` (`platform: "substack"`) |

`mediaType` needs exactly one platform, so a "Short / reel" search is two calls. Run them in parallel. Platforms are only ever `twitter`, `linkedin`, `instagram`, `youtube`, `substack`. Never TikTok, Threads, or Facebook. Always pass them explicitly.

**Category.** Search has no category field. Category is expressed through the topic `query` and the format filter. If Marcelo names a niche, run `eden_search_creators` (`kind: "topic"`) to find the creators winning in it, then search inside them with `scope: "creator"`.

## 2. Search

`eden_search_social_content` defaults:

```json
{
  "scope": "global",
  "query": "<topic>",
  "platforms": ["youtube"],
  "mediaType": "video",
  "creatorTier": "mid",
  "minOutlierScore": 2,
  "since": "half",
  "languages": ["en"],
  "limit": 25
}
```

- `creatorTier: "mid"` (100k–1M followers) proves the pattern without the result being fame alone. Widen to `micro` if results are thin.
- **Thin or off-topic results?** Try once with `depth: "deep"` and 1–3 terms. Deep rejects tier, outlier, format, and language filters, so drop them. Still thin: `eden_search_creators` by topic, then creator-scoped search. After three empty attempts, stop and ask Marcelo for 1–2 creators or example posts. Never claim nobody covers a topic.
- Marcelo names a creator: `eden_resolve_creator`, then `eden_analyze_creator` with `focus: "hook structure"`.

## 3. Keep only what's relevant

Eden returns up to 25 candidates. Cut to **6–10**. Drop:

- Posts that aren't really about the topic, even when the outlier score is high.
- Posts whose angle Marcelo would never take. Check `marcelo-brand/references/personal-brand.md`, especially the beliefs and anti-positioning sections: no hustle-bro bait, no get-rich-quick.
- Near-duplicates (same creator, same frame). Keep the strongest.

Relevance first, then outlier score.

## 4. Read them

`eden_read_social_post` (`contentId` + `platform` from the search results) on the kept posts. Cap it at **8 reads** per run: transcripts cost Eden credits.

- **Video hook** = the first 10–15 seconds of the transcript (plus `onScreenText` for reels), not the title.
- **Carousel hook** = slide 1 from `slideText`.
- **Text post hook** = the opening line or two.

## 5. Extract hook, angle, format

For each post:

- **Hook**: the opening, verbatim.
- **Angle**: the stance in one line ("contrarian: discipline is overrated, systems aren't").
- **Format**: the structure ("cold-open story → 3 numbered lessons → reframe → CTA"), plus length when it matters.
- Outlier multiple and a link.

Then synthesise: the 2–3 hook frames, angles, and formats that recur, and which fit Marcelo's idea.

**Reuse the frame, never the substance.** A frame is craft and travels. The other creator's numbers, names, stories, and claims don't, and neither does anything in a `doNotReuse` field. When suggesting a hook or title, show the source beside the frame you borrowed. Never hand back a bare skeleton as a finished line. Write any suggested hooks in Marcelo's voice (`marcelo-writing`).

## 6. Write it into research.md

Append to the video's `research.md` (create it if needed) under one heading. If the section already exists, replace it.

```markdown
## Social research

*Eden, {date}. Topic: {topic}. Platforms: {platforms}/{mediaType}. Filters: {tier}, ≥{n}x outlier, last {since}.*

### What's working
- **Hooks:** {2–3 recurring hook frames, each with its source}
- **Angles:** {2–3 recurring stances}
- **Formats:** {2–3 recurring structures}
- **For this video:** {the frame + angle + format we'd borrow, and why it fits Marcelo}

### Posts
| Post | Outlier | Hook | Angle | Format |
|---|---|---|---|---|
| [@creator, platform]({url}) | 4.2x | "{verbatim opening}" | {one line} | {structure} |

### Title frames
{only for youtube / substack / X articles: frame → source headline → our version}
```

Keep it tight: this feeds the script, not an archive. Don't save anything back to Eden.
