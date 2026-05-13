import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { MemoryStore } from "./memory-store.js";
import { Pool } from 'pg';

// Initialize MemoryStore with PostgreSQL connection
const dbConfig = {
  connectionString: process.env.POSTGRES_URL || "postgresql://learnflow:learnflow_dev_pass@postgresql.postgres.svc.cluster.local:5432/learnflow_db"
};

const memoryStore = new MemoryStore(dbConfig);

// Create MCP Server
const server = new Server(
  {
    name: "learnflow-memory-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Initialize the memory store
await memoryStore.initialize();

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "store_memory",
      description: "Store a conversation or learning event in student's memory",
      inputSchema: {
        type: "object",
        properties: {
          student_id: { type: "string" },
          session_id: { type: "string" },
          content: { type: "string" },
          role: { type: "string", enum: ["student", "assistant"] },
          metadata: { type: "object" }
        },
        required: ["student_id", "content"]
      }
    },
    {
      name: "retrieve_memories",
      description: "Retrieve relevant past conversations for a student",
      inputSchema: {
        type: "object",
        properties: {
          student_id: { type: "string" },
          query: { type: "string" },
          limit: { type: "number", default: 5 }
        },
        required: ["student_id"]
      }
    },
    {
      name: "get_learning_context",
      description: "Get student's current learning state and context",
      inputSchema: {
        type: "object",
        properties: {
          student_id: { type: "string" }
        },
        required: ["student_id"]
      }
    },
    {
      name: "update_student_state",
      description: "Update student's learning progress for a topic",
      inputSchema: {
        type: "object",
        properties: {
          student_id: { type: "string" },
          topic: { type: "string" },
          mastery_level: { type: "number", minimum: 0, maximum: 100 },
          action: { type: "string", enum: ["completed", "struggled", "mastered"] }
        },
        required: ["student_id", "topic", "action"]
      }
    }
  ]
}));

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "store_memory":
      const memoryId = await memoryStore.storeMemory({
        studentId: args.student_id,
        sessionId: args.session_id,
        content: args.content,
        role: args.role || "student",
        metadata: args.metadata || {}
      });
      return {
        content: [{ type: "text", text: JSON.stringify({ memoryId, success: true }) }]
      };

    case "retrieve_memories":
      const memories = await memoryStore.retrieveMemories({
        studentId: args.student_id,
        query: args.query,
        limit: args.limit || 5
      });
      return {
        content: [{ type: "text", text: JSON.stringify({ memories, count: memories.length }) }]
      };

    case "get_learning_context":
      const context = await memoryStore.getLearningContext(args.student_id);
      return {
        content: [{ type: "text", text: JSON.stringify(context) }]
      };

    case "update_student_state":
      await memoryStore.updateStudentState({
        studentId: args.student_id,
        topic: args.topic,
        masteryLevel: args.mastery_level,
        action: args.action
      });
      return {
        content: [{ type: "text", text: JSON.stringify({ success: true }) }]
      };

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("LearnFlow Memory MCP Server running on stdio");
}

main().catch(console.error);