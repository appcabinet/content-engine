# The structured-error contract

Eden tools don't throw for expected failures — a thrown error would get wrapped in the MCP SDK's generic "tool execution failed" envelope, stripping the recovery hint. Instead, every recoverable failure comes back as a JSON tool result you must read:

```json
{
  "ok": false,
  "status": "invalid",
  "message": "<human-readable reason + recovery hint>",
  "errors": [{ "path": "segments.1", "message": "over the platform limit", "code": "too_long" }],
  "httpStatus": 400,
  "tool": "eden_schedule_post"
}
```

Branch on **`status`** — it's a closed set. `message` always embeds the recovery hint; `errors[]` (when present) names the exact field/segment/rule that failed.

## Status → what to do

| `status`            | Typical HTTP | Meaning                                                                                                                                                                                                                                                                                                           | Your move                                                                                                                                                                                                                                                   |
| ------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `invalid`           | 400          | Deterministic validation failure (bad/over-limit field, wrong platform for media, etc.)                                                                                                                                                                                                                           | **Do NOT retry the same payload.** Read `errors[]`, fix the specific field, surface the concrete problem to the user.                                                                                                                                       |
| `auth-expired`      | 401          | Token reached Eden but was rejected                                                                                                                                                                                                                                                                               | Tell the user to refresh the Eden MCP credential; retry once after. (If it surfaced as a _transport_ error instead, reconnect — see <connection-and-auth.md>.)                                                                                              |
| `forbidden`         | 403          | Authenticated, but no access to **this** resource                                                                                                                                                                                                                                                                 | Confirm the id/workspace with the matching `list_*`/`resolve_*` tool. **Reconnecting won't help.**                                                                                                                                                          |
| `not-found`         | 404          | Resource doesn't exist (deleted or wrong id)                                                                                                                                                                                                                                                                      | Re-resolve the id with a `list_*`/`resolve_*` tool.                                                                                                                                                                                                         |
| `conflict`          | 409          | State blocks the action (post already publishing/posted, belongs to another schedule)                                                                                                                                                                                                                             | Deterministic — surface the message; don't retry.                                                                                                                                                                                                           |
| `quota-exceeded`    | 429          | User hit an Eden plan limit                                                                                                                                                                                                                                                                                       | Surface to the user; don't silently retry.                                                                                                                                                                                                                  |
| `out_of_credits`    | 402          | The user's Eden research credits ran out mid-task                                                                                                                                                                                                                                                                 | **Stop paid research calls immediately** — see "Out of credits" below.                                                                                                                                                                                      |
| `upgrade-required`  | 403 / 402    | The feature needs a different Eden plan (e.g. analytics needs Starter+; creator and brand/ads research is included on Starter+, not Free or the Personal plans; Discover ($5) browses creators and gets the first 8 ads of any ads search, brand, or brand list, then this upgrade message; Publish limits below) | One plain line with the `upgradeUrl` from the payload or the link in the message (fallback: https://app.eden.so/?settings=billing). Don't retry, and stop calling that tool family this turn.                                                               |
| `read-only-token`   | 403          | The Eden connection was authorized read-only; a setup/write tool refused                                                                                                                                                                                                                                          | Have the user remove and re-add the Eden connector, approving write access. Don't retry until they have.                                                                                                                                                    |
| `not-available`     | 403          | Feature-flagged off for this account                                                                                                                                                                                                                                                                              | Relay plainly ("not enabled on this account yet"); don't retry. If the payload carries a `fallback` (analytics tools do), follow it instead of dead-ending.                                                                                                 |
| `unavailable`       | 404          | Ads research isn't enabled for this account (ads tools only)                                                                                                                                                                                                                                                      | Say so plainly; stop calling ads tools this turn. Never fall back to web search for ad content.                                                                                                                                                             |
| `indexing`          | —            | `eden_get_brand_ads`: the brand was just added and its ad library is syncing                                                                                                                                                                                                                                      | The tool already auto-waited ~25s — do **not** immediately re-call. Say you've started gathering that brand's ads; ask again in a few minutes. **Never** report the brand as not found.                                                                     |
| `ambiguous`         | —            | `eden_get_brand_list_ads`: several brand lists match the name. `eden_get_brand_ads` (and `failed` entries of `eden_save_brands_to_list`): a brand string, usually a website URL, matched no advertiser confidently — `candidates` are name-search neighbours and nothing was tracked                              | Ask which of `candidates` the user meant, or re-call with the exact name / a facebook.com, instagram.com, or Ad Library URL. Never pick a candidate silently. A `not-found` from the list tool carries the user's real brand-list names — use one of those. |
| `unreachable`       | 504          | Transient network blip between MCP and Eden                                                                                                                                                                                                                                                                       | Safe to **retry once** after a brief wait.                                                                                                                                                                                                                  |
| `missing-workspace` | —            | No workspace id resolved and none default                                                                                                                                                                                                                                                                         | Call `eden_list_workspaces`, pass an explicit `workspaceId`.                                                                                                                                                                                                |
| `moved`             | —            | You called a deprecated tool name that was folded into another tool                                                                                                                                                                                                                                               | The payload's `replacement` + `message` name the new tool and how to call it. Switch to it; refresh your tool list to drop the stub.                                                                                                                        |
| `error`             | other        | Upstream non-2xx                                                                                                                                                                                                                                                                                                  | Surface the message; suggest retrying shortly.                                                                                                                                                                                                              |

**Publish plan limits (HTTP 402 from the scheduling tools).** Publishing comes with Starter and up. The $5 plan (Discover) gets 3 posts in total: each scheduled or posted-now post uses one, however many platforms it goes to; drafts don't, and deleting a post doesn't give it back. Past that, or on a plan without Publish, the write tools return `upgrade-required` with the words to relay. Saving a draft still works.

**Store plan limits (HTTP 402 from the store tools).** While the $5 plan (Discover) is on sale, a workspace on Free can't start a new product or bundle: `eden_save_custom_ai_product` on a Custom AI with no product yet, and `eden_save_bundle` without a `bundleId`, return `upgrade-required` with "Creating products starts with Eden Discover, $5 a month." and the billing `link`. Relay it in one line; nothing was made. Products and bundles that already exist stay editable on Free. The $5 plan builds drafts like any plan; publishing (going live) still needs Starter or higher.

## Decision rule

1. **`ok: true`?** Proceed.
2. **`status` is `invalid`, `conflict`, `forbidden`, `not-found`, `quota-exceeded`, `out_of_credits`, `upgrade-required`, `read-only-token`, or `not-available`?** Deterministic — **do not retry the same call.** Fix the input or surface the message verbatim to the user.
3. **`status` is `unreachable`?** Retry once.
4. **`status` is `auth-expired`, or you got a _transport_ auth error with no tool result?** Connection problem → <connection-and-auth.md>.

## Out of credits mid-task

Research tools spend credits from the user's Eden plan. When they run out you get:

```json
{
  "ok": false,
  "status": "out_of_credits",
  "message": "...",
  "upgradeRequired": true,
  "upgradeUrl": "..."
}
```

The rules, in order:

1. **Stop making paid research calls immediately.** Retrying spends nothing and returns the same error.
2. **Finish the task honestly from what you already have.** Fewer findings, labeled partial in one line — a thin honest deliverable beats a padded one. (Free plumbing reads — listing workspaces, reading a note — still work; everything else spends credits: own-workspace reads and analysis 0.2, searches 0.5, post reads and study tools 1. All of it stops at zero.)
3. **Give the way out once, without nagging:** the `upgradeUrl` from the payload, or https://app.eden.so/?settings=billing when it's missing.
4. Never fake results to fill the gap, and never end the run with only an error message.

**Free has no AI credits.** While the $5 plan (Discover) is on sale, a Free workspace gets no credits at all, so paid calls from it come back `upgrade-required` (or `out_of_credits`) from the first one. Free's 3 free chat messages are a taste inside the Eden app's own chat only; they never pay for MCP calls. Relay the upgrade link once, as above.

## Rate limiting (transport, not a tool result)

The hosted server caps JSON-RPC calls at roughly **120 per minute** per bearer token. Over budget, you get a JSON-RPC error (code `-32000`) with HTTP `429` and a `Retry-After` header — this arrives at the **transport** layer, not as a `{ ok: false }` tool result. Don't fan out dozens of parallel tool calls; pace them, and back off for the `Retry-After` window when you see it. This is distinct from the `quota-exceeded` tool status above (that one is the user's Eden _plan_ limit).

## Don't escalate around a clean error

A structured error is Eden telling you precisely what's wrong. The wrong responses — and they actively make things worse — are: retrying an `invalid` payload unchanged, shelling out to a subprocess to bypass the tool, fabricating a token, or creating a duplicate "clean" record while leaving the failed one behind. Read the `message`, do what it says, or relay it to the user.

For `eden_update_note`, a `LINEAR_NOTE_CONFLICT` means overlapping edits could not be merged safely. Preserve your draft and `currentContent`; ask the user which version to keep if they conflict. Never silently replace newer text by retrying with its hash. After an uncertain append result, re-read before retrying so you do not add the text twice.

For `eden_patch_note`, `NOTE_EDIT_NOT_FOUND` / `NOTE_EDIT_AMBIGUOUS` / `NOTE_EDITS_OVERLAP` mean no changes were committed. Re-read and use exact unique, non-overlapping passages. `LINEAR_NOTE_CONFLICT` or `NOTE_PATCH_BASE_UNAVAILABLE` require a new read and reconsideration of the intended edits. `NOTE_PATCH_REQUIRES_LINEAR` means legacy storage cannot accept a patch. Never silently fall back to a full rewrite. A timeout is an uncertain outcome: retry identical arguments to recover the durable receipt.
