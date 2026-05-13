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
filesystem_client = None
code_execution_client = None

async def initialize_mcp_clients():
    global filesystem_client, code_execution_client

    if not MCP_AVAILABLE:
        logger.warning("MCP clients not available, proceeding without MCP integration")
        return

    try:
        # Connect to Filesystem MCP Server
        fs_server = StdioServerParameters(
            command="node",
            args=["/app/mcp-servers/filesystem/dist/index.js"]
        )
        filesystem_client = await stdio_client(fs_server)

        # Connect to Code Execution MCP Server
        exec_server = StdioServerParameters(
            command="node",
            args=["/app/mcp-servers/code-execution/dist/index.js"]
        )
        code_execution_client = await stdio_client(exec_server)

        logger.info("MCP clients initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize MCP clients: {str(e)}")

app = FastAPI(title="LearnFlow Exercise Service", version="1.0.0")


class QueryRequest(BaseModel):
    query_id: str
    student_id: str
    session_id: str
    query: str
    context: Dict[str, Any] = {}
    routed_from: str = "triage"
    timestamp: str = ""


class ExerciseResponse(BaseModel):
    query_id: str
    student_id: str
    content: str
    response_type: str = "exercise-generation"
    ai_provider: str = "OpenAI"
    ai_model: str = "gpt-4o-mini"
    timestamp: str


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "exercise-service",
        "timestamp": datetime.utcnow().isoformat()
    }


@app.post("/api/process-exercise")
async def process_exercise_query(query_request: QueryRequest):
    """Process exercise generation/query using AI with MCP-enhanced capabilities"""
    try:
        # Log the received query
        logger.info(f"Processing exercise query: {query_request.query}")

        # Initialize MCP clients if not already done
        await initialize_mcp_clients()

        # Get relevant curriculum content from filesystem server (if MCP available)
        curriculum_content = ""
        topic_slug = extract_topic_from_query(query_request.query)
        if filesystem_client:
            try:
                curriculum = await filesystem_client.call_tool(
                    "read_curriculum",
                    arguments={"topic_slug": topic_slug}
                )
                curriculum_content = f"\n\nRelevant curriculum content:\n{curriculum.content[0].text}"
            except Exception as e:
                logger.warning(f"Could not retrieve curriculum: {str(e)}")

        # Prepare the AI prompt for exercise generation with curriculum context
        enhanced_prompt = f"""
        Generate a Python programming exercise based on the following request:
        "{query_request.query}"

        {curriculum_content}

        Provide:
        1. A clear problem statement
        2. A starter code template
        3. Sample test cases
        4. Expected output examples
        5. Learning objectives
        6. Difficulty level assessment

        Format the response in a clear, educational way suitable for students.
        """

        # Use OpenAI to generate the exercise
        import openai

        # Get OpenAI API key from environment
        openai.api_key = os.getenv("OPENAI_API_KEY")
        openai_model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")

        if not openai.api_key:
            raise HTTPException(status_code=500, detail="OpenAI API key not configured")

        # Create OpenAI client
        client = openai.OpenAI(api_key=openai.api_key)

        # Use OpenAI to generate the exercise
        response = client.chat.completions.create(
            model=openai_model,
            messages=[
                {"role": "system", "content": "You are an expert Python educator. Create engaging programming exercises that align with curriculum content."},
                {"role": "user", "content": enhanced_prompt}
            ],
            max_tokens=int(os.getenv("OPENAI_MAX_TOKENS", "2000")),
            temperature=float(os.getenv("OPENAI_TEMPERATURE", "0.7"))
        )

        exercise_content = response.choices[0].message.content

        # Create response
        exercise_response = ExerciseResponse(
            query_id=query_request.query_id,
            student_id=query_request.student_id,
            content=exercise_content,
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
                    "content": exercise_content,
                    "response_type": "exercise-generation",
                    "source_service": "exercise-service",
                    "curriculum_reference": topic_slug,  # Track which curriculum was used
                    "timestamp": datetime.utcnow().isoformat()
                }),
                data_content_type='application/json'
            )

        return exercise_response

    except Exception as e:
        logger.error(f"Error processing exercise query: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing exercise query: {str(e)}")


def extract_topic_from_query(query: str) -> str:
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
        "service": "exercise-service",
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