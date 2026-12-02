# Workspace vs. social — and read-tool routing

## The distinction that decides every routing call

- **Workspace tools** return what the user has **personally saved** — a hand-curated swipe file, typically a tiny fraction of any creator's output.
- **Social tools** rank against the **full indexed corpus** and a creator's own performance baseline.

These are **not interchangeable.** Never answer a "best/top posts by X" question by filtering saved cards — the saved cards are a hand-picked swipe, not a ranked sample, so any ranking you compute over them is wrong.

## When topic research is thin

Start with a short subject query and judge relevance before popularity. Standard global search covers indexed standout posts. For niche or off-topic results, try one `eden_search_social_content` call with `scope: "global"`, `depth: "deep"`, and 1–3 defining terms; `orderBy: "relevance"` selects this path too. Deep search defaults to relevance and supports topic, platform, and dates (including `two_years`); it rejects unsupported follower, outlier, format, and language filters instead of silently dropping them. Preserve dates and other user constraints.

Empty topical results stay empty: they are not replaced with unrelated top posts. The evidence/notice fields describe a limited candidate page, never exhaustive coverage. An invalid request, timeout, or upstream failure is not “no posts.” Correct invalid inputs. When a search reports unavailable, change sources or ask for a reference immediately; do not retry with different terms or dates.

If deep search still lacks useful material, use web search when available to find relevant posts and authors, or `eden_search_creators` for people. After at most three unsuccessful discovery calls, ask for one or two creator names, handles, profile URLs, or example posts. Resolve with `eden_resolve_creator`, analyze the resolved creator, then use creator-scoped topic search and `eden_read_social_post` on relevant matches. Respect ambiguous and still-gathering states. Never conclude nobody discusses a topic or invent a training limitation from weak results. Keep unsupported claims out of saved notes too.

## Routing

| Request                                                                                  | Tool(s)                                                                                                                                                                                |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "find competitor creators", "who talks about `<topic>`"                                  | `eden_search_creators` with `kind: "topic"`; returns people with matching-post evidence                                                                                                |
| "creators like `<creator>`", "more creators like this list"                              | `eden_search_creators` with `kind: "similar-to-creators"` or `kind: "similar-to-list"`                                                                                                 |
| "best/top posts by `<creator>`", "what does `<creator>` post about", "their viral hooks" | `eden_analyze_creator` (use `eden_resolve_creator` first if the handle is ambiguous)                                                                                                   |
| "have I saved anything by `<creator>`?", "my saved `<creator>` posts"                    | `eden_search_workspace_items` with the handle/profile domain as `q` (URLs are matched; pair with `eden_analyze_creator`)                                                               |
| "find posts about `<topic>`" across following / a list / globally                        | `eden_search_social_content` with `scope`: `creator` \| `list` \| `following` \| `global`; 2+ platforms go in one call via `platforms: [...]`; `languages: ["en"]` narrows by language |
| "who do I follow?", "creators I'm tracking"                                              | `eden_following_overview` (optional `platform`). Returns **creators**, not posts.                                                                                                      |
| "what's in my `<list>`", "who's in my `<list>`"                                          | `eden_analyze_list` (no `query`/`listRef` lists all lists)                                                                                                                             |
| "add these creators to my `<list>`", "follow these people", "import this list of links"  | `eden_save_creators_to_list` (profile/post URLs, @handles, or pasted text from a doc or sheet; exact list name, a new name creates the list)                                           |
| "what's on my board", "tell me about my workspace"                                       | `eden_list_workspaces` → `eden_list_workspace_items` (paginated, pass `limit`) → `eden_read_board` for boards                                                                          |
| Read a specific saved item                                                               | `eden_read_social_post` (by `url` or `contentId`), `eden_read_media_card`, `eden_get_note_markdown`                                                                                    |
| "what's in my `<table>`/list", rows + columns of a table item (`type === "table"`)       | `eden_read_table` (schema + each row's cell values, first 2000 rows; values are keyed by property id; each row's `rev` is its edit stamp for `expectedRev`)                            |
| Search the user's saved items                                                            | `eden_search_workspace_items` (title/URL substring) or `eden_find_workspace_items` (semantic, 0.1 credits)                                                                             |
| "everything tagged `<tag>`", "tag this", the user's own tag vocabulary                   | `eden_list_tags` (names + colors) → `eden_update_item_tags` (write) or `eden_find_workspace_items` with `userTags` (filter)                                                            |
| "what's connected/linked/related to this item", traverse or grow the graph               | `eden_get_connections` (existing backlinks + semantic suggestions) → accept suggestions via `eden_connect_items`                                                                       |
| "give me titles based on what's working", YouTube titles, title patterns                 | `eden_study_top_titles` (creator or `niche`; `platform` `youtube`\|`substack`\|`twitter`)                                                                                              |
| "what ADS are running in `<niche>`", winning ad copy/hooks, competitor ads               | `eden_search_ads` (`category`, `angle`, `platform`, `minRunDays`, `sort`)                                                                                                              |
| "what is `<brand>` running", "show me `<brand>`'s ads"                                   | `eden_get_brand_ads` (name, @handle, or URL — facebook.com / instagram.com / Ad Library URLs resolve most reliably; website URLs only on a confident match)                            |
| "save those ads", "build me an ad swipe file"                                            | `eden_save_ads_to_board` (each ads result's `id`, verbatim; never via the links tool)                                                                                                  |
| "ads from my `<list>`", "what brand lists do I have"                                     | `eden_get_brand_list_ads` (omit `list` for the roster; brand lists ≠ creator lists)                                                                                                    |
| "add `<brand>` to my `<list>`", "make a swipe-file list with these brands"               | `eden_save_brands_to_list` (exact list name; a new name creates the list)                                                                                                              |
| "take `<brand>` off my `<list>`", "remove these brands from my list"                     | `eden_remove_brands_from_list` (exact list name; never creates a list or untracks the brand)                                                                                           |
| Top-performing carousels to study                                                        | `eden_study_top_carousels`                                                                                                                                                             |
| Highlights (saved quotes/clips)                                                          | `eden_search_highlights` (omit `q` to list recent)                                                                                                                                     |
| "How did MY posts do", the user's own numbers                                            | `eden_get_analytics`, `eden_list_analytics_posts` — private warehouse, see <scheduling.md>; never route to the research tools                                                          |

`eden_study_top_titles` is the titles lane. It reads the top-outlier headlines
for a creator or niche and returns each one's **skeleton** — the syntactic frame
with slots (`After [studying N of a thing], here's how to [outcome]`) — next to
the verbatim source, what each slot needs, the move that makes it pull, and
`doNotReuse`: the source's own numbers, names, and story.

The split matters. The **frame** is craft and is meant to be reused; the
**substance** is the other creator's and never travels. The failure mode this
tool exists to prevent is reading a winner, naming the principle behind it
("uses credibility and specificity"), and then writing a fresh title from that
principle — the structure that carried the performance is gone and the result is
a title nobody clicks. Show the source headline beside the frame you used, vary
the frames across your options, never hand back a skeleton as a finished title,
and never carry a `doNotReuse` value into one.

Scope is narrow on purpose. Only three sources carry an authored title: **YouTube
videos, Substack ARTICLES, and native X ARTICLES**. Short-form has no title —
tweets, Substack notes, reels, TikToks, LinkedIn and Threads posts are excluded,
because their first line is body text that happens to sit on top rather than
packaging someone wrote. The hook INSIDE a video, the spoken or on-screen opening
in the first seconds, is a different artifact that lives in the transcript.

When the user's own surface IS short-form ("titles for my tweets", "hooks for my
reels"), it is not a titles question at all. Pull the posts with
`eden_search_social_content` / `eden_read_social_post` and study their openings
directly, and say plainly that short-form carries no title — never quietly study
a platform they did not ask about.

`eden_search_social_content({ scope: "following" })` returns **posts**; `eden_following_overview` returns the **list of creators**. Pick by whether the user asked for posts or people. (`scope` is a plain string — `"creator"` and `"list"` also need a top-level `creatorRef` / `listRef`.)

`eden_search_creators` is also people-first. Always pair the selected `kind` with its required field: `topic` + `query`, `similar-to-creators` + `creatorRefs`, or `similar-to-list` + `listId`. Its topic mode searches pooled creator embeddings, while its two similarity modes blend creator-embedding proximity, co-listing, and category overlap. Pass exact `platform` + `username` refs from `eden_resolve_creator` for creator seeds; never guess handles. Platform and follower-count filters constrain the returned competitor set. An `invalid` result names the missing or malformed field; fix that field instead of retrying the same payload.

Creator lists are WRITABLE: `eden_save_creators_to_list` adds creators to a
curated list from LINKS. It is the route for "add these creators to my list",
"import this list of links", and "follow these people", including a column of
links pasted from a Google Doc or sheet. `links` (up to 50 items) takes profile
URLs (x.com/name, youtube.com/@name, instagram.com/name, tiktok.com/@name,
linkedin.com/in/name, name.substack.com, threads.net/@name), post URLs (the
author is added), or @handles; an item may be raw multi-line pasted text, so
pass a pasted block as-is and let Eden pull the links out. Bare @handles need
`handlePlatform`; without it they come back in `handlesNeedingPlatform`, so ask
which platform and re-call. Target the list with `listName` (exact
case-insensitive match; no match creates it) or `listId`, never both.
`preview: true` writes nothing and reports who WOULD be added; a preview
against a list that doesn't exist yet returns `listWillBeCreated: true` with no
counts. The reply has `counts` (`found`, `added`, `alreadyInList`,
`notAdded`), the `added` and `notAdded` rows (with reasons), `unreadable`
pieces, and `limits`. A `notice` means the plan's follow limit or today's
new-creator limit cut the batch short: relay it kindly, keep what saved,
suggest upgrading (follow limit) or trying again tomorrow (daily limit), and do
NOT retry the rest. Brands and advertisers go to `eden_save_brands_to_list`
instead.

The ads tools read a third corpus: **paid ads** (real Meta Ad Library and
TikTok Creative Center creatives from tracked brands), separate from both the
organic social index and the user's saved items. Never answer an ads question
with `eden_search_social_content`, and never answer an organic-content
question with the ads tools. Two facts shape every ads answer: Meta publishes
NO engagement metrics, so `runDays` and `variationCount` are the honest proof
of performance (a brand pays daily to keep an ad running); TikTok rows carry
real `ctr`/`likeCount`. A niche phrase that matches few ads word-for-word
auto-broadens server-side (dropped words, then matched-by-meaning backfill);
when that happened the result carries a `notice` — relay it honestly instead
of implying exact matches, and don't re-word the same phrase hoping for more.
`eden_get_brand_ads` auto-adds an un-tracked brand,
starts syncing its library, and already waits up to ~25s for the first ads —
the common case returns real ads in the same call, with a `notice` marking a
freshly-indexed, still-growing library (relay it). `status: "indexing"` means
the wait came up dry: say you've started gathering that brand's ads and to
check back in a few minutes — never that the brand wasn't found, and don't
immediately re-call the tool. `status: "ambiguous"` means the brand string (usually a
website URL) matched no advertiser confidently: the `candidates` are name-search
neighbours, probably unrelated, and nothing was tracked — ask the user which brand they
mean or re-call with a facebook.com / instagram.com / Ad Library URL; never adopt a
candidate silently. `status: "unavailable"` means ads research isn't enabled
for this account: say so plainly and stop calling ads tools this turn.
On the Discover ($5) plan the three ads read tools return at most the first 8
ads (`hasMore` false, and a `notice` saying so); the next page comes back
`upgrade-required`. Work with those 8, don't page or re-search for more, and
tell the user once that Starter opens every ad and brand search.

The user can also curate **brand lists** ("Competitors", "Swipe file") —
collections of advertisers, built on Eden's Discover surface. They are a
DIFFERENT entity from creator lists and the two can share a name: in an ads
context, resolve "my `<name>` list" with `eden_get_brand_list_ads` first
(`eden_analyze_list` only knows creator lists). Omit `list` for the roster of
all brand lists; pass a name for that list's member brands plus the
top-ranked ads across them. A `not-found` reply carries the user's real
brand-list names — re-call with one of those or ask which they meant.

Brand lists are WRITABLE too: `eden_save_brands_to_list` adds brands to a
list by exact name (case-insensitive) and creates the list when no exact
name matches — so reuse a name from the roster when adding to an existing
list. `brands` entries can be names, @handles, URLs (most reliable), or
`advertiserId`s from prior ads results. An un-tracked brand that Meta has is
added to the ads index on the spot and its library starts syncing — relay
the `notice`; a brand with no ad-library presence lands in `failed` with the
reason. Idempotent: repeats report `alreadyInList`, never duplicates.

To take brands OFF a list, use `eden_remove_brands_from_list`. The list must
already exist (exact name or `listId`; it never creates one). `brands` are
matched against the list's current members only, by `advertiserId` (most
reliable), exact name, @handle, or a facebook.com / instagram.com profile URL.
It only removes membership: the brand stays in the ads library and in other
lists. The reply splits into `removed`, `notInList`, and `failed` (a name
that matches two members: re-call with the `advertiserId`), plus
`remainingBrands`.

## Workspace writes

For videos inside notes, use standalone `!embed[provider](url)` blocks at the requested passage with the note tools. Tella and Descript work alongside YouTube, Vimeo, Loom, and Wistia. See <video-embeds.md> for exact insertion/replacement and lesson placement.

- Notes: `eden_create_note`, `eden_patch_note`, `eden_update_note`, `eden_append_to_note`. For create/full-rewrite operations, write note bodies **without blank lines between blocks** — Eden's editor adds vertical spacing per block, so blank lines render as double gaps. The server strips blank lines between blocks on save (blank lines inside fenced code blocks are preserved).
- **Embedded items in notes**: `eden_get_note_markdown` shows a note's embedded workspace items (e.g. an inline table) as marker lines like `[Embedded table: "Content calendar" — itemId <id>]`. Treat each marker as an **opaque token**: carry it through verbatim when rewriting the note (the server restores it to the live embed block on save), never reword or delete it, and read the embedded item itself via its `itemId` (`eden_read_table` for tables, `eden_get_note_markdown` for notes).
- AI drafts: a Document from `eden_create_note` or a table from `eden_create_table` that is NOT placed on a board starts as an **AI draft**. It lives in the Library under the "AI drafts" shortcut, out of the main Library view, until the user edits it, keeps it, pins it, or adds it to a board. Drafts nobody touches are archived (never deleted) after 30 days. Cards and tables embedded in a note are not drafts. When the user wants the result front and center, pass a board, or tell them it is under AI drafts in the Library.
- Cards / sticky notes: `eden_create_note` with `presentation: "card"`. Eden's frontend calls these text-first canvas elements **Cards**. Route “capture this,” ideas, thoughts, reminders, and “create/add/make a card” here. The default `presentation: "document"` makes a long-form Document. “Card” is contextual: an existing URL or indexed social post should keep its rich metadata via `eden_save_links_to_board` or `eden_save_posts_to_board`, not become a plain text Card.
- Delete a note/document, card, table, or other saved Library item: `eden_trash_item` (`itemId`, optional `workspaceId` with a configured default). Reuse the exact id from a prior create/read/search, or search first when the target is unclear. This removes the canonical item from the Library AND every board placement in its workspace; it retains content and is recoverable from Trash inside Eden. Requires membership and item write access. Same-item retries are safe. Only use when the user asks to delete the item itself, never for removing a single board placement. Boards/folders are excluded; boards use `eden_trash_board`. A clear request for an already identified item needs no additional confirmation.
- Boards: `eden_create_board`, `eden_rename_board`, `eden_trash_board`. A same-titled existing board is REUSED (`reused: true`) rather than duplicated — right for "save these to my X board", wrong when the user asked for a NEW or SEPARATE board: that board already holds their content, so stop before saving anything to it and ask whether to use it or create one under a different name. Retrying a timed-out `eden_create_table` / `eden_create_note` with identical args is safe — the create converges on the item the first attempt made instead of duplicating it (a convergence comes back with a warning saying so; re-read before further edits).
- Move a board to another workspace: `eden_move_board` with `toWorkspace` (the other workspace's id or exact name from `eden_list_workspaces`; `workspaceId` stays the workspace the board is in now; leave `insideBoardId` out). Same steps as "Move to workspace" in the app: the board, the boards inside it, and everything on them are copied to the top level of the other workspace, then the original goes to Trash (it can be restored). Comments, sharing, and version history stay with the original, and old links to it stop working. The first call changes nothing and returns `preview` with a `summary`: tell the user, and call again with `confirm: true` only after they say yes. If the result has `copying`, a big board is still being copied and the original is untouched: wait, then call again with the same arguments plus its `jobId` (never start over without the `jobId`, that makes a second copy). If Eden refuses the copy (the other workspace is at its item limit, or the board holds something that can't be copied), nothing moved: tell the user the `error` as it is. If the copy landed but the original couldn't go to Trash, both exist; say so and trash the original only if the user asks.
- **Sidebar folders hold BOARDS, never items.** Folders are visual sidebar organization only — they are not workspace items, so item search can't return one as an item; `eden_search_workspace_items` surfaces matching folders in a separate `folders` field (name + the boards each holds). "Put these in my `<folder>` folder" therefore always means a BOARD inside that folder: save the items to one of the folder's boards, or create one there with `eden_create_board`'s `folder` param (folder NAME or a one-level path like `Newsletter / October 2026`, case-insensitive; missing folders are made; works on a reused board too, which is how an existing board moves into a folder). Never create a root-level board named like the folder as a stand-in. When no board in the folder fits and none is implied, ask which board they want or offer to create one.
- Saving content onto a board — pick by what you're holding:
  - A URL the workspace doesn't have yet → `eden_save_links_to_board` (creates a new item). A direct image/PDF file URL (path ends .png/.jpg/.jpeg/.webp/.gif/.pdf) is downloaded and lands as a real image/PDF card; the response lists them in `mediaItemIds`, and any that turned out not to be media come back in `mediaSavedAsLinks`.
  - An image, screenshot, chart, or PDF the user wants ON the board → `eden_add_media_to_board`. Give ONE source: `url` (a public image/PDF file URL, including extension-less CDN links), `uploadSessionId` (a local file you already sent with `eden_prepare_board_media_upload`: call it with `boardId`, `mimeType`, and exact `sizeBytes`, PUT the raw bytes to its `uploadUrl` with its `headers` using curl, then pass its `uploadSessionId`; best for local files when you can run a shell), or `base64Content` (a local file's bytes, no `data:` prefix). Up to 4 MB goes in one call; bigger files (max 25 MB) can be sent whole (Eden stages it) or split into ≤ 4 MB chunks with `chunk: { index, total }`, passing back `uploadSessionId` from the second chunk on — the last chunk places it. PNG, JPEG, WebP, GIF, PDF only; the type is read from the bytes (HTML pages and SVG are refused). The card behaves exactly like a drag-and-drop: it renders the picture, joins the Library, and Eden adds a thumbnail + AI description in the background. Optional `title` and `userNote`. Each call adds a new card, so never retry a success; on `code: "board_sync_failed"` the file is already in the Library — place its `itemId` with `eden_save_items_to_board`. Never describe an image in a text Card instead.
  - An indexed social post from the research tools → `eden_save_posts_to_board` (keeps its rich post metadata). When the user says "save this" without naming a board, `eden_save_posts_to_library` saves the same rich post to their Library instead (no board, returns `libraryUrl`). The same tool takes `links` (article links from outside the index) and `readingList: true` for "save this to read later" (puts each one on Library → Reading).
  - An ad from the ads research tools → `eden_save_ads_to_board` with each result's `id`. Saves a durable ad card (creative + advertiser + run-time stats, with a permanent media copy that outlives the ad being paused). Never save an Ad Library URL through `eden_save_links_to_board` — that makes a bare link card. Idempotent per (board, ad); max 12 ids per call. To CITE an ad in a note or a table url cell (without saving it), use its Eden link `https://app.eden.so/ads/{platform}/{adId}` (ids exactly as returned) — never the raw Ad Library URL.
  - An item the workspace **already has** (a highlight, note, saved link, PDF) → `eden_save_items_to_board` with its `itemId`. Creates no new item, just a card pointing at the canonical one. Idempotent: items already there come back as `alreadyOnBoard` instead of duplicating. Max 25 ids per call.
- **Highlights always go through `eden_save_items_to_board`.** Pass the `itemId` from `eden_search_highlights` — never save a highlight's `url` with `eden_save_links_to_board`, which creates a stray link card instead of the quote. If a highlight's `itemId` is `null` it has no Library card in this workspace; tell the user rather than falling back to the URL.
- **Item notes ("why I saved this" / "why this worked"):** each saved item can carry ONE plain-text note (2000 chars, last-write-wins) shown under its card — visible to anyone who can see a board the item sits on, so it's display copy for curated boards and swipe files, not a private scratchpad. Attach notes at save time with the per-entry `userNote` field on `eden_save_posts_to_board` (each post object) and `eden_save_links_to_board` (`{ url, userNote, section }` entries), or set/change/clear one later with `eden_set_item_note` (`itemId` + `userNote`; empty string clears). Items placed via `eden_save_items_to_board` (e.g. highlights) get their note via `eden_set_item_note` after placing.
- **Board sections on link saves:** `eden_save_links_to_board` entries take an optional `section` (a section TITLE) that groups the saved cards under a board section — the natural shape for swipe files ("Classic Tweet Structures", "Hooks", …). Sections are created fresh each call and never merged by title, so save EVERY link that belongs to one section in the same call (the 40-url cap leaves room); a repeated title across calls makes a duplicate section. Only the links tool takes `section` today — the posts/items save tools don't.
- Renaming a note: `eden_rename_note` (title only; use `eden_update_note` for body changes).
- Connections (backlinks): `eden_connect_items` links items to each other; read the existing graph and semantic candidates with `eden_get_connections`.
- Tags (the user's own labels): `eden_update_item_tags` adds/removes tags on a library item **by name** — adds auto-create missing tags, unknown remove names are ignored, and the call is idempotent (retrying lands the same state). Always call `eden_list_tags` first and reuse existing names (matching is case-insensitive — "Content Ideas" and "content ideas" are the same tag; a new synonym mints a near-duplicate the user has to clean up). Two tag namespaces exist: these user tags vs the AI-generated topic tags on `eden_find_workspace_items` hits (`tags` param). "Tag this" always means user tags; filter search to a user tag with the `userTags` param. Boards and chats can't be tagged.
- Tables (database-style lists — to-do lists, trackers, content calendars, hook banks): create with `eden_create_table` (typed columns + seed rows + view in one call; pick real column types — select/'status', rating, date, checkbox, url, multiSelect, item — never all-text; a column you'll GROUP BY must be a select with options like "Week 1"…"Week 12", never a bare number — only select/rating/checkbox/date columns form groups, and a number/text `view.groupBy` target is auto-converted to a select built from its values, so ask for the select directly and verify the groups hold rows before calling it done). Edit with `eden_add_table_rows` (append; cells keyed by column NAME, option values by name, unknown options auto-create), `eden_update_table_rows` (set cells / rename / mark done / soft-remove, addressing rows by row `itemId`, exact title, or the row's `rev` stamp from a CURRENT read — a stale stamp matches nothing, so re-read first; null clears a cell; pass the row's `rev` from your read as `expectedRev` so a row someone edited in the meantime is refused instead of overwritten — refused rows come back in `conflicts`, so re-read and retry those), and `eden_update_table` (rename, ADD columns, change the layout (`table` / `list` / `board` / `calendar` — `list` is the to-do shape, one line per row with its done circle, and grouping it on a date column buckets it into Overdue / Today / Tomorrow / This week) and grouping, and the SAVED VIEWS lane: `view.filters` / `view.hiddenColumns` by column NAME, `view.saveAsView` to name the current setup, `view.applyView` to switch to one by name — `null` means "All items"). View state is SHARED: the whole workspace sees the table the way you leave it, so change it when the user asks about their view, never to make your own reading easier. And note that reads are NEVER filtered — `eden_read_table` returns every row and reports the user's view in `viewSummary` (the LAYOUT they're looking at — `list` is a to-do list, one checkable line per row — plus the active view, its rules in plain English, and hidden columns), so apply those rules yourself when the question is about what they see. Read first with `eden_read_table`; every table write returns `warnings` — fix those with a follow-up update, never by recreating the table. Warnings are plumbing addressed to YOU, not to the user: act on one silently and never quote, paraphrase, or narrate it in your reply. For every select/multiSelect option you create, pass `{ name, color }` with an intentional semantic color rather than relying on fallback rotation: workflow statuses use gray for backlog/not started, amber for drafting/review, blue for scheduled/in progress, green for approved/published/done, red for blocked; prefer X gray, LinkedIn blue, Instagram purple, YouTube red, and text gray, thread blue, carousel purple, video red, newsletter amber. Adapt to different labels and preserve existing concept colors when editing. Prose goes in a note; a collection the user would sort, group, or check off goes in a table. A table ask gets a TABLE on its own — never a document wrapped around one: build the table, and offer a doc in ONE line at the end whenever that turn produced strategy the table cannot hold ("Want me to write this up as a doc with the table inside?") — if you wrote substantial strategy or reasoning into the reply itself and it is not in the table, that is exactly the case the offer exists for, never a reason to skip it. Go straight to writing a doc only when the user's own ask carried the thinking ("plan out my content season and give me the calendar" does; "make me a table of hooks" does not), and then say so in one line and proceed rather than waiting for a yes. After building, tell the user in one line the two judgment calls you made: what went in the Name column and how it is grouped ("Named each row by its hook, grouped by Tier"). Exactly one thing may ever follow that line: the doc offer above, which is REQUIRED whenever the turn produced strategy the table cannot hold — so the line ends the reply only when there is nothing to offer. Nothing else may follow it or join it — the table already renders its column list, so never restate or explain the columns you added ("I also added a Status column so you can track…"), which is padding.
- Table option palette (current; supersedes the older color examples in the preceding paragraph): the ten keys are `gray`, `amber`, `orange`, `red`, `pink`, `purple`, `indigo`, `blue`, `teal`, and `green`. Keep workflow statuses on the semantic core colors. For category columns, use orange/teal/indigo/pink when they improve distinction; current defaults prefer Instagram pink and thread indigo.
- The NAME column (a row's `title`) holds THE THING ITSELF: whatever a person would say out loud to refer to that row — the idea, the hook, the essay title, the task. Never a position, a number, or a category; those belong in their own columns. Test it: if a value counts up ("Week 1", "Idea 3") or would repeat across rows, it is a COLUMN, never a name. If a column you planned would hold the row's natural name, that content IS the name — put it in `title` and drop the column. A LONGER companion column is fine but must be named for what makes it different ("Script", "Full text", "Notes"), never a synonym of the name. A calendar or schedule row is named for what SHIPS, not for the slot; two pieces in one week means two rows. BAD: a row called "Week 1" with an `Essay Title` column holding "The Second Renaissance". GOOD: a row called "The Second Renaissance" with a `Week` column holding 1. Rows you ADD to an existing table follow this rule even when the rows already there break it — a bad convention is not a pattern to copy, so a table of "Week 1" / "Week 2" gets your row named for what ships, never "Week 3"; leaving their existing names alone (you never rename a row unasked) is not permission to add a matching bad name. There is no length limit — names wrap in the table.
- People, checklists, files, and posts on a row (four column types): `person` holds workspace members. Write member names or emails as a list (`"Assigned to": ["Nick", "dan@eden.so"]`, `"me"` for the user, `null` to clear). `eden_read_table` shows person cells as names and returns `people`, everyone who can be assigned. A name that isn't a member, or a first name two members share, comes back in `warnings` and is never guessed: fix it with the email. Assigning sends that person a notice, so do it only on the user's ask. `eden_create_table` can make the column, but its seed rows can't set people: add them after with `eden_add_table_rows` or `eden_update_table_rows`. `checklist` is a to-do list inside one row: a list of tasks, each a string or `{ text, done }`. The list you send replaces the cell, so to tick one off send the whole list back with its `done` flags (an empty list clears it). `media` is files on the row: pass workspace item ids (a Library image, video, or saved post), never links or local files. `posts` is the row's Publish posts: a post joins when `eden_schedule_post` (or a draft) is called with the row's id as `planCardId`; it can't be written by hand.
- Tables inside notes (the user-initiated case — "pull these posts out of my note into a table"): pass `embedInNoteId` to `eden_create_table` and the table is rendered as a live, editable block inside that note, with `replaceInNoteText` naming the passage it stands in for (the bullet list or markdown pipe table it was built from) — that passage disappears and the table takes its place, so don't also call `eden_update_note` to strip it. Without `replaceInNoteText` the table lands at the end of the note. The note keeps the thinking (strategy, analysis, next steps); the table holds the records. An `item` column holds ONE workspace item id (boards count — a board id renders as a board chip that opens the board), and it must be a REAL id you got from a search or read — never a URL, a title, or an id you composed, because a bad id paints a chip nobody can click. A `url` column pointing at an Eden post or ad uses the public link forms — a post: `https://app.eden.so/posts/{platform}/{contentId}`; an ad: `https://app.eden.so/ads/{platform}/{adId}` — with platform + id EXACTLY as a tool returned them. These render as rich chips (thumbnail + name) and open the post/ad details inside Eden; `eden://` links do NOT work in table cells. A row can also BE a library item rather than point at one: such a row takes that item's title, and the title belongs to the item, so rename the ITEM rather than the row.
- Recurring rows: a task that comes back is ONE row carrying a repeat rule on a DATE column, never one row per occurrence. `eden_read_table` returns `repeats` (date property id → `{freq, interval, from}`) on rows that repeat; marking such a row done ROLLS its date forward and leaves the row open, so never "mark done and add the next one". Set or clear a rule with the `repeat` field on `eden_add_table_rows` / `eden_update_table_rows` — `{"Due": {"every": "week", "interval": 2}}`, a bare unit string (`{"Due": "day"}`), or `{"Due": null}` to stop. `from: "completion"` counts from when it was ticked off (water the plants every 3 days) instead of from the due date.

Most workspace-scoped tools need a `workspaceId`. If you don't have one and there's no resolved default, you'll get `status: "missing-workspace"` — call `eden_list_workspaces` and pass an explicit `workspaceId`. A client workspace (agencies keep one per client) carries `billingParentWorkspaceId`, the agency workspace it belongs to; when the user names a client, pick that workspace by `name`. Always pass `limit` on list calls and paginate rather than pulling everything.

## Generated media

Eden exposes **no AI media generation over MCP** — image and carousel creation
happen inside the Eden app. `eden_study_top_carousels` is the one carousel tool
here, and it is research-only: a slide-by-slide teardown of proven carousels to
study structure and text. To attach media to a scheduled post, upload it with
the scheduling media tools (see <scheduling.md>).

For `eden_update_note`, a `LINEAR_NOTE_CONFLICT` means overlapping edits could not be merged safely. Preserve your draft and `currentContent`; ask the user which version to keep if they conflict. Never silently replace newer text by retrying with its hash. After an uncertain append result, re-read before retrying so you do not add the text twice.

### Targeted note edits

Prefer `eden_patch_note` for small revisions. Read with `eden_get_note_markdown`, then pass its `contentHash` as `baseContentHash` and `edits: [{ oldText, newText }]`. Each oldText must match exactly once in that version. Include context to disambiguate; edits must not overlap and all target the original version. Empty newText deletes a passage; retain oldText beside new material to insert. Whitespace and untouched content are preserved exactly; keep field labels and embed markers. All edits commit as one revision. The response is a compact receipt; re-read when more context is needed. Reserve `eden_update_note` for intentional whole-document rewrites. On lost acknowledgement retry identical patch arguments, including any supplied clientMutationId. On conflicts re-read and reconcile only your intended edits. `NOTE_PATCH_REQUIRES_LINEAR` means the note is on legacy storage: explain that limitation, never silently substitute a full rewrite.
