import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createLibreLeafMcpServer } from "./server.ts";

await createLibreLeafMcpServer().connect(new StdioServerTransport());
