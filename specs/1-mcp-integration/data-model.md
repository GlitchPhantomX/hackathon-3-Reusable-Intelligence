# Data Model: MCP Integration

## Core Entities

### Memory
Represents a student's conversation history and learning context

**Fields**:
- `id`: String - Unique identifier for the memory entry
- `studentId`: String - Identifier for the student
- `sessionId`: String - Identifier for the conversation session
- `content`: String - The actual conversation content or learning event
- `role`: String - Role of the participant ("student" or "assistant")
- `metadata`: Object - Additional context information (topic, timestamp, etc.)
- `timestamp`: DateTime - When the memory was recorded

**Relationships**:
- Belongs to a student (via studentId)
- Part of a session (via sessionId)

**Validation Rules**:
- studentId must be present
- content must be present
- role must be either "student" or "assistant"
- timestamp defaults to current time

### Code Execution Result
Contains the output of executed Python code

**Fields**:
- `stdout`: String - Standard output from the code execution
- `stderr`: String - Standard error output
- `exitCode`: Integer - Exit code from the execution process
- `executionTime`: Number - Time taken to execute in milliseconds
- `error`: String - Any error that occurred during execution

**Validation Rules**:
- stdout and stderr should be strings (empty if none)
- exitCode must be a number
- executionTime must be positive

### Curriculum Content
Educational materials organized by topic

**Fields**:
- `topicSlug`: String - Unique identifier for the topic (e.g., "python-loops")
- `content`: String - The curriculum content in markdown format
- `metadata`: Object - Additional information (difficulty, estimated time, etc.)

**Validation Rules**:
- topicSlug must be unique
- content must be present

### Exercise
Structured learning activities with problem statements, test cases, and evaluation criteria

**Fields**:
- `id`: String - Unique identifier for the exercise
- `title`: String - Title of the exercise
- `description`: String - Detailed description of the problem
- `starterCode`: String - Code template to start with
- `testCases`: Array - Test cases to validate the solution
- `difficulty`: String - Difficulty level ("easy", "medium", "hard")

**Validation Rules**:
- id must be unique
- title and description must be present
- difficulty must be one of the allowed values

### Search Result
Information retrieved from web searches

**Fields**:
- `title`: String - Title of the search result
- `url`: String - URL of the resource
- `snippet`: String - Brief description of the content
- `relevanceScore`: Number - Score indicating relevance (0-1)

**Validation Rules**:
- title and url must be present
- relevanceScore must be between 0 and 1

## State Transitions

### Memory State
- Created when a new conversation turn or learning event is recorded
- Retrieved when the system needs to access past conversations
- Updated when new information is added to the learning context

### Code Execution State
- Pending when a code execution request is received
- Running when the code is being executed in the sandbox
- Completed when execution finishes (regardless of success/failure)
- Failed when an error occurs during execution

## Relationships

### Student Context
- A student has many memories (conversation history)
- A student has many code execution results (past attempts)
- A student interacts with many exercises (completed/in-progress)

### Topic Relationships
- Curriculum content is organized by topic
- Exercises are categorized by topic
- Memories may be tagged with topics for retrieval