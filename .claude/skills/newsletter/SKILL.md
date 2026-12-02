---
name: newsletter
description: Broadcast one of Marcelo's articles as his email newsletter through the Resend MCP, built on the `newsletter-v2` template. Use whenever Marcelo types /newsletter, or asks to send, schedule, email, or broadcast an article.md to his list, or to tweak the newsletter's design, even if he doesn't say "Resend".
---

# Newsletter

Take an `article.md`, pour it into the `newsletter-v2` template, and broadcast it with the Resend MCP. Nothing goes out without Marcelo's explicit go.

## Defaults

| | |
|---|---|
| From | `Marcelo from Maxed <newsletter@maxed.vip>` (maxed.vip is verified) |
| Audience | Segment **General** `7eeefd37-26d2-454f-889a-b151ac314eaa`, every contact. (**Users** is a smaller subset; only on request.) |
| Template | alias `newsletter-v2`. Fetch it fresh every time; never rebuild the design from memory. |
| Timezone | Marcelo's local time (`date +%Z`), sent as ISO 8601 with offset |

## Steps

1. **Read the article** he names, or the one in the video folder he's working in.
2. **Ask when** if he didn't say. One question: now, or a date and time.
3. **Write the extras**, in his voice:
   - **Preview text**: one line, under ~90 characters, from the article's sharpest hook. Not the subject again.
   - **CTA card** as `cta.md` in the scratchpad: line 1 is the title with the green part in `**bold**`, then 2–3 short lines bridging the article's idea to Maxed, then the button as `[Text](url)`. Default button: `[Book a funnel audit →](https://maxed.vip/team/demo-call)`.
4. **Fetch the template**: `get-tiptap-json-content` (template, `newsletter-v2`, `include_schema: false`). A large result is saved to a tool-results file; if it comes back inline, write the JSON to the scratchpad.
5. **Build**: `python3 -I .claude/skills/newsletter/build.py <template json> <article.md> <cta.md> <scratchpad>/newsletter.json`. Nothing is stored in the content folder; Resend holds the email. It keeps the theme, header, footer and sign-off, and swaps the body for greeting, article and CTA.
6. **Create the draft**: `create-broadcast` (name = folder slug, `# Title` as subject, General segment, from, `text` = the article as plain text). Then `compose-broadcast` with the built JSON as `content`. Composing clears the preview text, so set it last with `update-broadcast`. Add the broadcast ID and link to the folder's `data.md` (create it if missing).
7. **Render + review**: the API can't send content it composed until it's been opened in the dashboard (422 "not rendered"). Give Marcelo the broadcast link. He opens it, looks it over, and can send himself a test from there.
8. **Confirm, then send.** Show subject, preview text, audience, CTA, and send time. Once he's opened it and said go: `send-broadcast`, with `scheduledAt` (ISO 8601 with offset) if it's for later. Report the broadcast ID and time.

## What the builder maps

| Article | Email |
|---|---|
| `# Title` | Subject line. Not in the body. |
| `## Subtitle` right under the title | Preview text. Not in the body. |
| Line ending in two spaces | Line break within the paragraph |
| Greeting | `Hey {{{FIRST_NAME\|there}}},` |
| Paragraph | Body paragraph |
| `## Section` | `h2`, with the spacing copied from the template's example h2 (Resend renders h2 with inline `margin:0`, which beats the theme CSS) |
| `> ` blockquote ("By the numbers", "The story", pull quotes) | `blockquote` (theme-styled callout: grey fill, green left border) |
| Lists | `orderedList` / `bulletList` |
| `**bold**`, `*italic*`, `[link](url)` | Marks (links take the theme's Link style: green, underlined) |

The template also has a **numbered title** block (green square + title). Use it for step-by-step or listicle articles by editing the built JSON before composing; plain `##` sections stay `h2`.

Images: absolute public URLs only. Local `library/` paths don't work in email; flag and ask. Don't rewrite his words. The article is the newsletter.

## Design changes

A lasting change goes into `newsletter-v2` itself: `get-tiptap-json-content` → edit → `compose-template`, then Marcelo opens it in the dashboard to render it. Theme-wide rules (blockquote, h2, mobile padding) live in `globalContent.data.css`; link colour lives in the `link` theme panel. Resend writes inline margins on some nodes (h2 gets `margin:0`), so spacing that must win goes on the node's own `style` attr. The body cell carries the `body-cell` class, which `build.py` uses to find it; keep it. A one-off change goes in that issue's built JSON only, or straight into the broadcast in the Resend dashboard. Say which one you did.

## Gotchas

- `create-broadcast` makes a draft. Only `send-broadcast` sends.
- Content set through the API renders to HTML only once it's opened in the Resend dashboard. If `send-broadcast` or `publish-template` fails with "not rendered", Marcelo opens it there first.
- Use triple braces: `{{{FIRST_NAME|there}}}`, `{{{RESEND_UNSUBSCRIBE_URL}}}`. Double braces render literally.
- A scheduled broadcast can be cancelled (`cancel-broadcast` reverts it to draft). A sent one can't be undone.
- Always fetch the latest version before `compose-*`: Marcelo edits in the dashboard too, and composing overwrites everything.
- No Resend tools loaded? Ask Marcelo to run `/mcp` and authenticate **resend**.
