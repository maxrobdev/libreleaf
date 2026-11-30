# LibreLeaf MCP server

Run the read-only MCP server on your computer or on infrastructure you manage. The process queries the book catalogues directly.

Main-site reference: [`/docs/mcp`](https://libreleaf-books.netlify.app/docs/mcp/)

## Run locally

With Node.js 22.13 or later and Git installed, run:

```sh
git clone https://github.com/maxrobdev/libreleaf.git
cd libreleaf
npm ci
```

In an MCP client that supports local commands, select **stdio** and use the
following configuration. Replace the example path with the absolute path to
your checkout. The client starts the process and exchanges messages over stdin
and stdout. Catalogue queries go from your machine directly to the providers.

```json
{
  "mcpServers": {
    "libreleaf": {
      "command": "node",
      "args": ["--experimental-strip-types", "/absolute/path/to/libreleaf/mcp/stdio.ts"]
    }
  }
}
```

## Tool contract

`search(query)` and `fetch(id)` implement OpenAI's read-only compatibility
contract for ChatGPT research and company knowledge. `search` returns only a
stable LibreLeaf work ID, title and canonical citation URL. `fetch` refreshes
that ID against the catalogues and returns the complete resolver record as both
structured content and the same JSON-encoded text content. Its record includes
authors, provenance, source-labelled routes, rights context and partial-source
status; it does not return or reproduce a book's copyrighted text.

Stable IDs are produced by the shared web/API identity module from normalized work title and primary author. For a
record without usable author metadata, the ID also retains its source and
source record ID. This makes IDs independent of whichever catalogue answered
first while avoiding title-only merges. Citation URLs select and open that exact
work in the browser resolver.

`search_books(query, search_by?, limit?, region?)` searches Project Gutenberg,
Open Library, Wikisource, DOAB, the Library of Congress and LibriVox. `search_by` accepts `q`, `title`, `author`, or
`subject`; `limit` is bounded to 1–20 records. Results preserve download,
borrow, preview, read and listen access types and include validated source URLs.

`resolve_access(title, author?, region?)` returns one canonical best match plus
every validated offer attached to that work. The result includes:

- each offer's source, access type, URL, format and rights metadata where supplied;
- the source records retained in the canonical match;
- an `exact`, `strong`, `possible`, or `none` match quality;
- the numeric ranking score, candidate count and a plain-language explanation.

The resolver normalises title and optional-author metadata, then uses source and
route counts only as tie-breakers. Its explanation makes that ordering
auditable. A separate `explain_result` tool is deliberately omitted because the
resolver already returns the underlying match reasons and ranking method.

The focused tools accept `region` as `GB`, `US`, or `GLOBAL`. Region changes the rights
context reported by sources; it does not make a legal determination. In
particular, Project Gutenberg and LibriVox public-domain assessments are US-specific unless
an offer supplies separate applicable rights metadata.

The server has no authentication, user accounts, writes, or custom UI. It does
not request personal data; each host controls its request logs. All four tools are annotated:

- `readOnlyHint: true`
- `destructiveHint: false`
- `openWorldHint: true`

## Host it yourself

On your own server, clone the repository, run `npm ci`, then run `npm run mcp:host`.
Connect your Streamable HTTP client to `http://127.0.0.1:8787/mcp` on that machine.
The server uses the same four tools and catalogue adapters as stdio.

For remote clients, run the process behind your own HTTPS reverse proxy.
Set `MCP_ORIGIN` to the external origin (for example, `https://books.example.org`),
preserve the original Host header, and proxy only `/mcp` to the loopback listener.
Set `PORT` to change the local port. Configure access controls and rate limits on
your proxy before sharing the URL. Catalogue traffic and hosting charges belong
to the operator. The project website does not provide a shared MCP endpoint.

Run the offline protocol and tool tests with:

```sh
npm run test:mcp
```

## ChatGPT connection and submission

After deploying to a stable public HTTPS origin, connect the `/mcp` URL in
ChatGPT developer mode and run MCP Inspector against production. Public plugin
submission also requires a verified OpenAI developer or business identity,
public website/support/privacy/terms URLs, domain verification, starter prompts,
and documented positive and negative test cases. No OAuth is needed while the
server remains public and read-only.

The submission must describe all six sources accurately. LibreLeaf must never
label borrow, preview, read or listen records as downloads, and must not present
a source-jurisdiction assessment as globally applicable.

The standard tool shapes follow OpenAI's current
[remote MCP guidance](https://developers.openai.com/api/docs/guides/tools-connectors-mcp), and
the deployment checklist follows the current
[plugin MCP server guidance](https://developers.openai.com/plugins/build/mcp-server#deploy-the-endpoint).
