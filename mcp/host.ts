import { serve } from "@hono/node-server";
import { handleMcpRequest } from "./http.ts";

const port = Number(process.env.PORT ?? 8787);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}
const origin = new URL(process.env.MCP_ORIGIN ?? `http://127.0.0.1:${port}`).origin;

serve({
  hostname: "127.0.0.1",
  port,
  fetch(request) {
    const url = new URL(request.url);
    if (url.pathname !== "/mcp") return new Response(null, { status: 404 });
    const browserOrigin = request.headers.get("origin");
    if (url.host !== new URL(origin).host || (browserOrigin && browserOrigin !== origin)) {
      return new Response(null, { status: 403 });
    }
    return handleMcpRequest(request);
  },
});
