import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { SearchProvider } from "./search-provider.js";

// Create server
const server = new Server(
  {
    name: "learnflow-web-search-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Initialize search provider
const searchProvider = new SearchProvider();

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "search_web",
      description: "Search the web for Python tutorials and examples",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "Search query" },
          max_results: { type: "number", default: 5, description: "Maximum number of results" }
        },
        required: ["query"]
      }
    },
    {
      name: "search_docs",
      description: "Search official Python documentation",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string" }
        },
        required: ["query"]
      }
    },
    {
      name: "search_stackoverflow",
      description: "Search Stack Overflow for Python questions",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string" },
          tags: { type: "array", items: { type: "string" }, default: ["python"] }
        },
        required: ["query"]
      }
    }
  ]
}));

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "search_web":
      const webResults = await searchProvider.searchWeb(args.query, args.max_results || 5);
      return {
        content: [{ type: "text", text: JSON.stringify({ results: webResults }) }]
      };

    case "search_docs":
      const docResults = await searchProvider.searchPythonDocs(args.query);
      return {
        content: [{ type: "text", text: JSON.stringify({ results: docResults }) }]
      };

    case "search_stackoverflow":
      const soResults = await searchProvider.searchStackOverflow(args.query, args.tags);
      return {
        content: [{ type: "text", text: JSON.stringify({ results: soResults }) }]
      };

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("LearnFlow Web Search MCP Server running on stdio");
}

main().catch(console.error);