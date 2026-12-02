# Connection & auth

The single most common reason an Eden tool call fails is **the connection, not your arguments**. Diagnose that first — most agents waste turns "fixing" a payload that was never the problem.

## How auth works

- Hosted endpoint: `https://mcp.eden.so/mcp`, Streamable HTTP transport, **OAuth**.
- Clients (Claude Code, Codex, Cursor, ChatGPT) run the OAuth flow once against `https://oauth.eden.so`, then hold an **access token** they refresh periodically and send as `Authorization: Bearer <token>` on every request.
- The server is **stateless**: no `mcp-session-id` is issued, and every request is authorized by the bearer token it carries. Your client refreshing its token is all the "session management" there is. (A stale `mcp-session-id` from an older client is simply ignored.)

## Connecting for the first time (per client)

- Claude Code: `claude mcp add --transport http eden https://mcp.eden.so/mcp`, then finish the OAuth sign-in in the browser tab that opens.
- Codex: `codex mcp add eden --url https://mcp.eden.so/mcp`, then `codex mcp login eden`, then finish the sign-in in the browser tab that opens.
- Cursor: the user clicks **Connect Cursor** in Eden → **Settings → MCP**, or add `"eden": { "type": "http", "url": "https://mcp.eden.so/mcp" }` under `mcpServers` in `~/.cursor/mcp.json`, reload the window, then sign in.
- claude.ai / Claude Desktop: the user clicks **Connect Claude** in Eden → **Settings → MCP** (opens Claude's Connectors page with Eden filled in), confirms, signs in, then turns Eden on under the tools icon in a new chat. You can't do it for them.
- ChatGPT (paid plans only): the user clicks **Show setup steps** next to ChatGPT in Eden → **Settings → MCP** and copies the URL. On the web: ChatGPT **Settings → Security and login** → turn on **Developer mode**, then **chatgpt.com/plugins** → **+**, name it Eden, paste the URL, pick **Streamable HTTP** with **OAuth**. In the desktop app: **Settings → Plugins** → **MCPs** tab → **Add server**, then **Authenticate** on the Eden row. You can't do it for them.

### The Eden ChatGPT plugin vs the full Eden MCP

They are two separate connections, and a ChatGPT user can have both at once. The plugin never replaces the full MCP.

- **Plugin** (`https://mcp.eden.so/chatgpt`): a smaller tool set built for ChatGPT. Social research with post cards, saving posts to a board, and (on plans with scheduling) posting. No notes, tables, Custom AI, store, ads, or analytics.
- **Full Eden MCP** (`https://mcp.eden.so/mcp`): every tool. In ChatGPT the user still adds it by hand with the steps above, whether or not they have the plugin.
- A plugin login only works on `/chatgpt`. The same token on `/mcp` gets a 401 `invalid_token`. That is by design, not a stale token: the user adds the full MCP as its own connection and signs in there. Its consent screen also lists only the plugin's abilities.
- If a plugin user asks for something only the full MCP can do (notes, store, Custom AI, …), tell them to add the full Eden MCP in ChatGPT too. Don't retry or reconnect the plugin.

Every OAuth client except the plugin lands on the same Eden consent screen: the user signs in and clicks **Connect Eden** (or **Decline**). New connections get read and write access; the user can flip a connection to read-only with the **Read & write / Read-only** switch, or turn off single tools under **Tool permissions**, both in Eden → **Settings → MCP**.

After the user approves, Eden's success page sends them back to CLI clients on its own; they don't need to click anything. **MCP tools load when the client starts**: if `eden_*` tools don't appear after one approved sign-in, the user restarts the client once (Codex always needs this; Claude Code needs a new session when the server was added from inside a running one). Never re-add the server or re-open the sign-in page in a loop: one approved sign-in is enough, and a second attempt just leaves the first tab pointing at a dead callback.

## The failure you will actually hit: stale OAuth

Symptoms (any of these, usually mid-conversation after things were working):

- Transport error: `Auth error: OAuth authorization required`
- `Unauthorized: Authorization Bearer token required`
- A JSON-RPC error with code `-32001`
- A tool result with `"status": "auth-expired"`

Root cause, in order of likelihood:

1. **The OAuth access token expired and the client couldn't refresh it** (refresh token revoked/expired, or `oauth.eden.so` was briefly unreachable during the refresh).
2. **The token was never valid** (misconfigured client, wrong header).

### Recovery

This is almost always a **reconnect**, not a code or argument change. Do **not** rewrite your payload, switch tools, or shell out to a subprocess — none of that touches the transport.

1. **Reconnect / re-authenticate the Eden MCP in your client.**
   - Claude Code: `/mcp`, pick Eden, re-authenticate. Cursor / ChatGPT / claude.ai: re-run the Eden connector's OAuth login (disconnect → reconnect if the client offers it). The client obtains a fresh access token.
   - Codex: `codex mcp login eden` (the server name is whatever `codex mcp add` registered; `codex mcp list` shows it), finish the sign-in in the browser, then retry. Other CLI clients: their MCP auth/login step for the Eden server.
2. **After reconnecting, retry the original call unchanged.** If it now succeeds, the problem was the token — confirmed.
3. **If it still fails after a clean reconnect**, it is a real permission/identity problem, not a stale token — see "Is it auth or permission?" below.

### What NOT to do (this is how agents corrupt state)

- ❌ Don't keep retrying the same call hoping the transport heals — it won't until the client re-auths.
- ❌ Don't fall back to a shell/subprocess that calls the API with `--dangerously-bypass-approvals` or a hand-built token. You'll operate as a different identity (or none) and leave inconsistent rows.
- ❌ Don't "work around" it by creating a fresh copy of a record and leaving the original broken. A transport auth failure says nothing about the record — once reconnected, edit the real record in place (`eden_update_scheduled_post`, `eden_update_note`, …).
- ❌ Don't tell the user the feature is broken. Tell them the **connection needs re-authorizing**, which they can do in seconds.

## Is it auth or permission?

Use the layer the error came from:

| Signal                                                                            | Layer         | Meaning                                             | Action                                                              |
| --------------------------------------------------------------------------------- | ------------- | --------------------------------------------------- | ------------------------------------------------------------------- |
| Transport error before any tool result (`OAuth authorization required`, `-32001`) | **Transport** | Token, not the request                              | **Reconnect** the MCP, then retry                                   |
| Tool result `{ "ok": false, "status": "auth-expired" }`                           | Tool          | Token reached Eden but was rejected (401)           | Tell the user to refresh the Eden credential, then retry once       |
| Tool result `{ "ok": false, "status": "forbidden" }`                              | Tool          | Authenticated, but not allowed on **this** resource | Confirm the id/workspace with a `list_*` tool; do **not** reconnect |

`forbidden` ≠ `auth-expired`. Reconnecting fixes an expired token; it will never fix a `forbidden`, because you're already authenticated — you just lack access to that specific workspace/list/post. See <errors.md>.

## Personal Access Tokens (non-OAuth clients)

For automation clients that can't run the OAuth flow (n8n, Zapier, Make, scripts), Eden supports user-generated **Personal Access Tokens** (`eden_pat_…`), created in Eden under **Settings → API → API keys** (name it, pick **Full access**, **Read-only**, or **Custom**, **Generate key**; shown once). Send it as `Authorization: Bearer eden_pat_…`. A PAT doesn't "expire mid-session" the way an OAuth access token rotates — if a PAT call returns `auth-expired`, the token was revoked or is wrong; regenerate it in Settings → API. A **Custom** key carries a level per area (the tool groups: Off / Read / Edit, and for Scheduling Off / Read / Drafts / Publish). Tools outside its access never appear in `tools/list`, so a missing tool may mean the key doesn't allow it, not that the tool doesn't exist; say so and point the user to Settings → API (access can't be edited; they make a new key). A call outside its access answers 403 with `code: "api_key_access"` and a message naming what it can't do. A **Drafts** key can call `eden_schedule_post` with `draft: true` and edit or delete drafts, but scheduling, publishing, or touching a scheduled post is refused. Asking a Custom AI and routines need **Full access** (they run Eden's AI with every tool). The same key also works on the store REST API at `https://api.eden.so/store-app/v1/*` (`GET` calls need Store at Read, changes need Edit or Full access); it reaches ONE store, picked when the key is made (else the main store), and `GET /store-app/v1/me` returns that `store`; see eden.so/help/api/use-the-eden-api/.

## Plain web calls (no MCP client)

Every tool here is also a plain HTTPS call on the same server, for scripts and automations that don't speak MCP: `GET https://mcp.eden.so/v1/tools` lists the tools this key can use (name, description, `input_schema` as JSON Schema, `read_only`, `destructive`), and `POST https://mcp.eden.so/v1/tools/<tool name>` runs one with its arguments as the JSON body. Same key (`Authorization: Bearer eden_pat_…` or an OAuth token), same rules, same credit charges, and the same 120 calls a minute shared with MCP. The answer is the tool's own `{ ok: true, ... }` / `{ ok: false, status, message }` envelope; the HTTP status mirrors `status` (401 `auth-expired`, 402 `upgrade-required` or out of credits, 403 `forbidden`, 404 `not-found`, 409 `conflict`, 422 `invalid` with an `errors` list for bad arguments, 429 `quota-exceeded` / `rate-limited`, 503 `unreachable`). Tools a connection has switched off answer 404. OpenAPI files: `https://mcp.eden.so/v1/openapi.json` (every public tool) and `https://api.eden.so/store-app/v1/openapi.json` (the store API). A file for a post from code is one call: `POST https://mcp.eden.so/v1/media` with the file as form data (`file`) or the raw body, up to 100 MB; it answers the `asset` for `eden_schedule_post`'s `media`. Talking to a Custom AI from code is `POST /v1/tools/eden_ask_custom_ai` (see custom-ai.md). If a user wants the workspace from code and has no MCP client, point them here.

## Reporting connection trouble upstream

If reconnecting reliably fails for a user on the hosted server, the useful signal for the Eden team is which layer refused: a `-32001` from `mcp.eden.so` means the bearer token was rejected at the transport; an `auth-expired` tool result means the token reached Eden's API and was rejected there. Include the exact error string and whether the client is on OAuth or a PAT. (Server internals live in `apps/servers/mcp-server-http`; the server is stateless, so "a redeploy dropped my session" is no longer a real failure mode.)
