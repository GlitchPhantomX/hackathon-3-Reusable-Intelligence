import asyncio
import json
import os
import uuid
from datetime import datetime
from typing import Dict, Any

import uvicorn
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import logging

# Import Dapr packages
from dapr.clients import DaprClient

# Import MCP client
try:
    from mcp import ClientSession, StdioServerParameters
    from mcp.client.stdio import stdio_client
    MCP_AVAILABLE = True
except ImportError:
    MCP_AVAILABLE = False
    print("MCP client not available, proceeding without MCP integration")

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize MCP clients
memory_client = None
filesystem_client = None

async def initialize_mcp_clients():
    global memory_client, filesystem_client

    if not MCP_AVAILABLE:
        logger.warning("MCP clients not available, proceeding without MCP integration")
        return

    try:
        # Connect to Memory MCP Server
        memory_server = StdioServerParameters(
            command="node",
            args=["/app/mcp-servers/memory/dist/index.js"]
        )
        memory_client = await stdio_client(memory_server)

        # Connect to Filesystem MCP Server
        fs_server = StdioServerParameters(
            command="node",
            args=["/app/mcp-servers/filesystem/dist/index.js"]
        )
        filesystem_client = await stdio_client(fs_server)

        logger.info("MCP clients initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize MCP clients: {str(e)}")

app = FastAPI(title="LearnFlow Concepts Service", version="1.0.0")


class QueryRequest(BaseModel):
    query_id: str
    student_id: str
    session_id: str
    query: str
    context: Dict[str, Any] = {}
    routed_from: str = "triage"
    timestamp: str = ""


class ConceptResponse(BaseModel):
    query_id: str
    student_id: str
    content: str
    response_type: str = "explanation"
    ai_provider: str = "OpenAI"
    ai_model: str = "gpt-4o-mini"
    timestamp: str


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "concepts-service",
        "timestamp": datetime.utcnow().isoformat()
    }


@app.post("/api/process-query")
async def process_concept_query(query_request: QueryRequest):
    """Process concept explanation query using AI with MCP integration"""
    try:
        # Log the received query
        logger.info(f"Processing concept query: {query_request.query}")

        # Initialize MCP clients if not already done
        await initialize_mcp_clients()

        # Get context from memory server (if MCP available)
        memory_context = ""
        if memory_client:
            try:
                memories = await memory_client.call_tool(
                    "retrieve_memories",
                    arguments={
                        "student_id": query_request.student_id,
                        "query": query_request.query,
                        "limit": 3
                    }
                )
                memory_context = f"\n\nPrevious context from student:\n{json.dumps(memories)}"
            except Exception as e:
                logger.warning(f"Could not retrieve memory context: {str(e)}")

        # Get curriculum content from filesystem server (if MCP available)
        curriculum_content = ""
        topic_slug = extract_topic_slug(query_request.query)
        if filesystem_client:
            try:
                curriculum = await filesystem_client.call_tool(
                    "read_curriculum",
                    arguments={"topic_slug": topic_slug}
                )
                curriculum_content = f"\n\nReference curriculum content:\n{curriculum}"
            except Exception as e:
                logger.warning(f"Could not retrieve curriculum: {str(e)}")

        # Prepare the AI prompt with enhanced context
        prompt = f"""
        Explain the following Python programming concept in a clear, educational way suitable for a beginner:
        "{query_request.query}"

        {memory_context}

        {curriculum_content}

        Provide:
        1. A simple explanation
        2. Practical examples with code snippets
        3. Common use cases
        4. Tips for beginners
        5. Connect to student's previous learning if relevant

        Keep the explanation concise but comprehensive.
        """

        # Use OpenAI to generate the explanation
        import openai
        from dapr.conf import Settings
        from dapr.clients.grpc._state import StateItem

        # Get OpenAI API key from environment
        openai.api_key = os.getenv("OPENAI_API_KEY")
        openai_model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")

        if not openai.api_key:
            raise HTTPException(status_code=500, detail="OpenAI API key not configured")

        # Create OpenAI client
        client = openai.OpenAI(api_key=openai.api_key)

        # Call the OpenAI API
        openai_response = client.chat.completions.create(
            model=openai_model,
            messages=[
                {"role": "system", "content": "You are an expert Python tutor. Explain concepts clearly with examples and consider the student's learning history."},
                {"role": "user", "content": prompt}
            ],
            max_tokens=int(os.getenv("OPENAI_MAX_TOKENS", "2000")),
            temperature=float(os.getenv("OPENAI_TEMPERATURE", "0.7"))
        )

        explanation = openai_response.choices[0].message.content

        # Store this interaction in memory (if MCP available)
        if memory_client:
            try:
                await memory_client.call_tool(
                    "store_memory",
                    arguments={
                        "student_id": query_request.student_id,
                        "session_id": query_request.session_id,
                        "content": f"Q: {query_request.query}\nA: {explanation}",
                        "role": "assistant",
                        "metadata": {"topic": topic_slug, "query_type": "concept_explanation"}
                    }
                )
            except Exception as e:
                logger.warning(f"Could not store memory: {str(e)}")

        # Create response
        concept_response = ConceptResponse(
            query_id=query_request.query_id,
            student_id=query_request.student_id,
            content=explanation,
            timestamp=datetime.utcnow().isoformat()
        )

        # Publish response to Kafka via Dapr
        with DaprClient() as dapr_client:
            dapr_client.publish_event(
                pubsub_name="kafka-pubsub",
                topic_name="learning.response",
                data=json.dumps({
                    "query_id": query_request.query_id,
                    "student_id": query_request.student_id,
                    "content": explanation,
                    "response_type": "explanation",
                    "source_service": "concepts-service",
                    "timestamp": datetime.utcnow().isoformat()
                }),
                data_content_type='application/json'
            )

        return concept_response

    except Exception as e:
        logger.error(f"Error processing concept query: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing concept query: {str(e)}")


def extract_topic_slug(query: str) -> str:
    """Extract topic slug from query for curriculum lookup"""
    query_lower = query.lower()

    # Map common query patterns to curriculum slugs
    if "loop" in query_lower or "for " in query_lower or "while " in query_lower:
        return "04-loops"
    elif "variable" in query_lower or "type" in query_lower or "data type" in query_lower:
        return "01-variables-and-types"
    elif "function" in query_lower:
        return "05-functions"
    elif "operator" in query_lower:
        return "02-operators"
    elif "control" in query_lower or "if " in query_lower or "conditional" in query_lower:
        return "03-control-flow"
    else:
        # Default to a general topic
        return "01-variables-and-types"  # Default fallback


@app.get("/api/stats")
async def get_stats():
    """Get service statistics"""
    return {
        "service": "concepts-service",
        "status": "operational",
        "ai_model": os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
        "processed_queries": 0
    }


if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=int(os.getenv("PORT", 8000)),
        workers=1
    )
