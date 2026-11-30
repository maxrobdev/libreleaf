import { handleMcpRequest } from "../../mcp/http";

export const config = {
  path: "/mcp",
  rateLimit: {
    windowLimit: 30,
    windowSize: 60,
    aggregateBy: ["ip", "domain"],
  },
};

export default async function mcp(request: Request): Promise<Response> {
  return handleMcpRequest(request, {
    searchHandler(searchRequest) {
      const incoming = new URL(searchRequest.url);
      const resolver = new URL("/api/search", request.url);
      resolver.search = incoming.search;
      return fetch(resolver, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(10_000)]),
      });
    },
  });
}
