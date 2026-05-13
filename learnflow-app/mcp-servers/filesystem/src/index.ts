import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { FileManager } from "./file-manager.js";

// Create server
const server = new Server(
  {
    name: "learnflow-filesystem-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Initialize file manager
const fileManager = new FileManager('./data');

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "read_curriculum",
      description: "Read curriculum content for a topic",
      inputSchema: {
        type: "object",
        properties: {
          topic_slug: { type: "string", description: "Topic identifier (e.g., 'python-loops')" }
        },
        required: ["topic_slug"]
      }
    },
    {
      name: "list_exercises",
      description: "List exercises for a topic",
      inputSchema: {
        type: "object",
        properties: {
          topic_slug: { type: "string" },
          difficulty: { type: "string", enum: ["easy", "medium", "hard"] }
        },
        required: ["topic_slug"]
      }
    },
    {
      name: "get_exercise",
      description: "Get exercise details by ID",
      inputSchema: {
        type: "object",
        properties: {
          exercise_id: { type: "string" }
        },
        required: ["exercise_id"]
      }
    }
  ]
}));

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "read_curriculum":
      const curriculum = await fileManager.readCurriculum(args.topic_slug);
      return {
        content: [{ type: "text", text: curriculum }]
      };

    case "list_exercises":
      const exercises = await fileManager.listExercises(args.topic_slug, args.difficulty);
      return {
        content: [{ type: "text", text: JSON.stringify({ exercises }) }]
      };

    case "get_exercise":
      const exercise = await fileManager.getExercise(args.exercise_id);
      return {
        content: [{ type: "text", text: JSON.stringify(exercise) }]
      };

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("LearnFlow Filesystem MCP Server running on stdio");
}

main().catch(console.error);