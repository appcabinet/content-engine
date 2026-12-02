---
name: ad-search
description: Research paid ads that are working, using the Foreplay MCP, for ads promoting Maxed (Marcelo's SaaS), and pull out the hooks, angles, formats, offers, and CTAs from ads that have run long enough to be profitable. Writes the findings into the relevant research.md. Use whenever Marcelo types /ad-search, asks what ads are working, wants ad hooks, ad angles, ad scripts, competitor ads, "who's running ads for X", swipe-file research, or is about to write or make an ad, even if he doesn't say "Foreplay", "Maxed", or "ads library".
---

# Ad Search

Find long-running paid ads in Maxed's space, read their scripts, and pull out five things: **hook**, **angle**, **format**, **offer**, **CTA**. This is paid ads only. For organic posts, use `social-search`; the two never answer each other's questions.

Foreplay is the main source. Use Eden's `eden_search_ads` only if Marcelo asks for it or Foreplay is unavailable.

## 0. Before you start

- **The tools' own descriptions are the live source of truth.** If one disagrees with this file, follow the description.
- **Not connected?** If no `mcp__claude_ai_Foreplay__*` tools exist, or a call fails on auth, tell Marcelo to reconnect the Foreplay connector in claude.ai (or `/mcp`), then start a new session.
- **Credits.** Most calls cost 1 credit per ad returned; empty or failed calls are free. The plan is 10,000 credits a month. Check with `get_user_usage` (free) before a big run, and keep a whole run under ~150 credits unless Marcelo says otherwise.
- **"This ad" / "what I'm looking at"** with no ID: call `saved_context` (free) first. It returns whatever Marcelo just handed off from the Foreplay app.

## Allowed tools

Only these. Never create, edit, or save anything in Foreplay. Lens tools (`*lens*`) read Marcelo's own ad accounts; they are out of scope unless he asks how his own ads are performing.

| Tool | Use | Cost |
|---|---|---|
| `search_discovery_ads` | The main search across the whole ad index | 1 / ad |
| `search_discovery_brands` | Resolve a brand name into a `brand_id` | 1 / call |
| `get_brands_by_domain` | Resolve a brand by its website when the name is ambiguous (e.g. Stan → `stan.store`) | 1 / call |
| `discover_brands_by_ads` | Find who is advertising in a space | 1 / call |
| `get_ads_by_brand_ids` | One brand's (or several brands') ads | 1 / ad |
| `get_group_duplicates_by_ad_id` | Check whether an ad is one creative run many times | — |
| `get_swipefile_ads`, `get_boards`, `get_board_ads` | Ads Marcelo has saved himself | 1 / ad |
| `get_spyder_brands`, `get_spyder_brand_ads` | Brands Marcelo tracks | 1 / call, 1 / ad |
| `saved_context`, `get_user_usage` | Handoff from the app; credit balance | free |
| `display_ad_results` | Show the final shortlist as a card grid | free |

`get_ad_by_id` returned `null` for IDs from search results, so don't rely on it; get everything you need from the search call's `fields`.

## 1. Load Maxed, then pin down the ad

**Every ad is for Maxed**, Marcelo's SaaS: the social CRM that turns a creator's Instagram audience into paying clients. Before searching, load the `maxed` skill and read the Notion docs it points to: **Brand** (voice, words to use and avoid, positioning, competitors) always, plus the **ICP** when the ad is for the VIP done-for-you service. Check the Content Pipeline's Marketing Angles so you don't research an angle that's already in flight.

Then get, from Marcelo or the brief:

- **Which Maxed offer**: the SaaS (free trial) or VIP (done-for-you build-out). It changes the buyer, the queries, and the offer you compare against.
- **Angle or source**, if any: a Marketing Angle, or a piece of Marcelo's content the ad is built from (an article or video folder).
- **Format**: `video` (default for anything Marcelo would film), `image`, or `carousel`.

**Queries.** The search matches ad text, so use words an advertiser would actually say. Run 3–4 in parallel:

- The category: `CRM`, `high ticket`, `DM setting`, `appointment setting`, `coaching business`.
- The competitors the Brand doc names (GoHighLevel, Stan, …): resolve each with `search_discovery_brands`, then `get_ads_by_brand_ids`.
- The buyer's own words from the ICP's voice-of-customer quotes.
- For a content-led angle, what the ad would sell (`newsletter`, `personal brand`, `masterclass`), not the topic. Topic words like "content creator" mostly return UGC product ads.

## 2. Search

`search_discovery_ads` defaults:

```json
{
  "query": "<term>",
  "display_format": ["video"],
  "languages": ["English"],
  "running_duration_min_days": 30,
  "start_date": "<today minus 9 months>",
  "order": "longest_running",
  "limit": 20,
  "fields": ["id", "brand_name", "description", "headline", "full_transcription",
             "running_duration", "live", "started_running", "publisher_platform",
             "emotional_drivers", "cta_type", "link_url", "foreplay_url",
             "thumbnail", "avatar"]
}
```

- **Run time and variant count are the performance signals.** Foreplay can't see other brands' spend or results. An ad that has run 30+ days and is still `live` is almost certainly profitable; live beats dead at the same run time. Stronger still: **one script running with many different opening lines** (same `link_url`, same body, different first sentence). A brand only keeps paying for that many variants when the body converts.
- **Always set `start_date`.** Without it, `longest_running` surfaces years-old, dead, off-topic ads. With it, run times cluster in a narrow band, so lean on variant count and relevance. For only the newest ads, use 90 days back and `running_duration_min_days: 14`.
- **Always pass `fields`.** The default response (full targeting, media, cards) is huge. `thumbnail` and `avatar` are short URLs you need for the card grid.
- **Big responses get saved to a file.** Read them with `jq` (id, days, live, link_url, first 250 characters of description and transcript), not as raw JSON.
- **`brand_name` is often empty.** Name the advertiser from the `link_url` domain or the copy.
- **`languages` takes full names** (`"English"`), not codes, despite the description.
- **Don't use the `niches` filter.** Tags are auto-generated and often wrong (a book-publishing ad came back as "Fashion"). Filter by reading.
- **Off-topic results?** Try `order: "most_relevant"`. Expect most results to be noise either way.
- **Thin results?** Try 2–3 alternative terms in the buyer's words, then `discover_brands_by_ads` to find advertisers and search their ads. After three empty attempts, stop and ask Marcelo for brands or example ads. Never claim nobody advertises in a space.
- **If nobody advertises the take, say so.** That is a finding: the ad would be contrarian in the feed. Take frames from the nearest category instead.
- **More results?** Use the `cursor` from `metadata`. Don't raise `limit` past 25 in one call.

## 3. Keep only what's relevant

Cut to **6–10**. Drop:

- Ads that aren't really about the topic, whatever their run time.
- Ads whose angle Maxed would never take: anything that clashes with the Brand doc's words to avoid, or with Marcelo's values in `marcelo-brand/references/personal-brand.md` (no hustle-bro bait, no get-rich-quick, no fake scarcity).
- Duplicates: the same brand and script, or ads `get_group_duplicates_by_ad_id` shows are one creative. Keep the longest-running copy, and note the duplication as a winner signal.

Relevance first, then days running.

## 4. Extract hook, angle, format, offer, CTA

Read `full_transcription` (video) or `description` + `headline` (image/carousel). Transcripts are machine-made and messy; quote them as they are, fixing obvious mis-hearings in brackets.

For each ad:

- **Hook**: the first 1–2 sentences, verbatim. For image ads, the headline or first line of copy.
- **Angle**: the stance in one line ("authority: a book makes you the obvious expert").
- **Format**: the structure ("founder to camera → problem callout → 3 proof points → CTA"), plus length when it matters.
- **Offer**: what's sold or given away (free trial, free call, lead magnet, course) and the price if stated.
- **CTA**: the action asked for, plus `cta_type`.
- **Driver**: the top 1–2 `emotional_drivers` scores. A pattern hint, not proof.
- Days running, live or not, and the `foreplay_url`.

Then synthesise the 2–3 hook frames, angles, formats, and offers that recur across the long-runners, and which fit Maxed.

**Reuse the frame, never the substance.** The structure travels; another brand's claims, numbers, testimonials, and stories don't. When suggesting a hook, show the source ad beside the frame you borrowed, and write it in Maxed's voice from the Brand doc. Founder-led ads are spoken by Marcelo, so they should also sound like him (`marcelo-writing`). If the creative will be designed, follow `maxed/references/design.md`.

## 5. Show it

Call `display_ad_results` once with the final shortlist (`brand_name`, `title`, `description`, `thumbnail`, `avatar`, `started_running`, `running_duration`, `live`, `publisher_platform`, `display_format`, `link_url`). In the chat, link every ad you mention with its `foreplay_url`. Never build a Foreplay URL yourself.

## 6. Write it into research.md

Write to the `research.md` of the folder the ad is being made in (a content folder the ad is built from, or wherever Marcelo keeps the ad). If there is no clear folder, ask. Create the file if needed; if a `## Paid ads` section exists, replace it.

```markdown
## Paid ads

*Foreplay, {date}. Maxed {SaaS|VIP}. Queries: {terms}. Filters: {format}, ≥{n} days running, since {start_date}. Credits used: ~{n}.*

### What's working
- **Hooks:** {2–3 recurring hook frames, each with its source}
- **Angles:** {2–3 recurring stances}
- **Formats:** {2–3 recurring structures}
- **Offers & CTAs:** {what the long-runners sell and ask for}
- **For Maxed:** {the frame + angle + format + offer we'd borrow, and why it fits}

### Ads
| Ad | Days | Hook | Angle | Format | Offer / CTA |
|---|---|---|---|---|---|
| [{brand}]({foreplay_url}) | 64, live | "{verbatim opening}" | {one line} | {structure} | {offer} / {cta} |
```

Keep it tight: this feeds the ad, not an archive.
