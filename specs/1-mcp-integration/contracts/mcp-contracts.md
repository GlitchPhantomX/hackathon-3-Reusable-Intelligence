# MCP API Contracts: LearnFlow MCP Integration

## Memory MCP Server

### `store_memory` Tool
**Description**: Store a conversation or learning event in student's memory

**Input Schema**:
```json
{
  "type": "object",
  "properties": {
    "student_id": {
      "type": "string",
      "description": "Unique identifier for the student"
    },
    "session_id": {
      "type": "string",
      "description": "Identifier for the conversation session"
    },
    "content": {
      "type": "string",
      "description": "The conversation content or learning event"
    },
    "role": {
      "type": "string",
      "enum": ["student", "assistant"],
      "description": "Role of the participant in the conversation"
    },
    "metadata": {
      "type": "object",
      "description": "Additional context information"
    }
  },
  "required": ["student_id", "content"]
}
```

**Response**:
```json
{
  "type": "object",
  "properties": {
    "content": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "type": {
            "type": "string",
            "enum": ["text"]
          },
          "text": {
            "type": "string",
            "description": "JSON string containing memoryId and success status"
          }
        }
      }
    }
  }
}
```

### `retrieve_memories` Tool
**Description**: Retrieve relevant past conversations for a student

**Input Schema**:
```json
{
  "type": "object",
  "properties": {
    "student_id": {
      "type": "string",
      "description": "Unique identifier for the student"
    },
    "query": {
      "type": "string",
      "description": "Semantic search query to find relevant memories"
    },
    "limit": {
      "type": "number",
      "default": 5,
      "description": "Maximum number of memories to retrieve"
    }
  },
  "required": ["student_id"]
}
```

**Response**:
```json
{
  "type": "object",
  "properties": {
    "content": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "type": "string",
          "enum": ["text"]
        },
        "text": {
          "type": "string",
          "description": "JSON string containing memories and count"
        }
      }
    }
  }
}
```

## Code Execution MCP Server

### `execute_code` Tool
**Description**: Execute Python code in a secure sandbox

**Input Schema**:
```json
{
  "type": "object",
  "properties": {
    "code": {
      "type": "string",
      "description": "Python code to execute"
    },
    "timeout": {
      "type": "number",
      "default": 10,
      "description": "Timeout in seconds"
    }
  },
  "required": ["code"]
}
```

**Response**:
```json
{
  "type": "object",
  "properties": {
    "content": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "type": "string",
          "enum": ["text"]
        },
        "text": {
          "type": "string",
          "description": "JSON string containing execution results"
        }
      }
    }
  }
}
```

### `run_tests` Tool
**Description**: Run code against test cases

**Input Schema**:
```json
{
  "type": "object",
  "properties": {
    "code": {
      "type": "string",
      "description": "Python code to test"
    },
    "test_cases": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "input": {
            "type": "string"
          },
          "expected_output": {
            "type": "string"
          }
        }
      }
    }
  },
  "required": ["code", "test_cases"]
}
```

## Filesystem MCP Server

### `read_curriculum` Tool
**Description**: Read curriculum content for a topic

**Input Schema**:
```json
{
  "type": "object",
  "properties": {
    "topic_slug": {
      "type": "string",
      "description": "Topic identifier (e.g., 'python-loops')"
    }
  },
  "required": ["topic_slug"]
}
```

## Web Search MCP Server

### `search_web` Tool
**Description**: Search the web for Python tutorials and examples

**Input Schema**:
```json
{
  "type": "object",
  "properties": {
    "query": {
      "type": "string",
      "description": "Search query"
    },
    "max_results": {
      "type": "number",
      "default": 5,
      "description": "Maximum number of results to return"
    }
  },
  "required": ["query"]
}
```