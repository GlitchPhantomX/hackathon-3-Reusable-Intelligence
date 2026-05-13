import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { PythonSandbox } from "./sandbox.js";

// Create server
const server = new Server(
  {
    name: "learnflow-code-execution-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Initialize sandbox
const sandbox = new PythonSandbox();

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "execute_code",
      description: "Execute Python code in a secure sandbox",
      inputSchema: {
        type: "object",
        properties: {
          code: { type: "string", description: "Python code to execute" },
          timeout: { type: "number", default: 10, description: "Timeout in seconds" }
        },
        required: ["code"]
      }
    },
    {
      name: "run_tests",
      description: "Run code against test cases",
      inputSchema: {
        type: "object",
        properties: {
          code: { type: "string" },
          test_cases: {
            type: "array",
            items: {
              type: "object",
              properties: {
                input: { type: "string" },
                expected_output: { type: "string" }
              }
            }
          }
        },
        required: ["code", "test_cases"]
      }
    },
    {
      name: "validate_syntax",
      description: "Validate Python syntax without executing",
      inputSchema: {
        type: "object",
        properties: {
          code: { type: "string" }
        },
        required: ["code"]
      }
    }
  ]
}));

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "execute_code":
      const execResult = await sandbox.executeCode(args.code);
      return {
        content: [{ type: "text", text: JSON.stringify(execResult) }]
      };

    case "run_tests":
      const testResults = await sandbox.runTests(args.code, args.test_cases);
      return {
        content: [{ type: "text", text: JSON.stringify(testResults) }]
      };

    case "validate_syntax":
      const syntaxResult = await sandbox.validateSyntax(args.code);
      return {
        content: [{ type: "text", text: JSON.stringify(syntaxResult) }]
      };

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("LearnFlow Code Execution MCP Server running on stdio");
}

main().catch(console.error);