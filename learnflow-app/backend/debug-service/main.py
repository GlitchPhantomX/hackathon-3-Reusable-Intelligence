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
code_execution_client = None

async def initialize_mcp_clients():
    global code_execution_client

    if not MCP_AVAILABLE:
        logger.warning("MCP clients not available, proceeding without MCP integration")
        return

    try:
        # Connect to Code Execution MCP Server
        exec_server = StdioServerParameters(
            command="node",
            args=["/app/mcp-servers/code-execution/dist/index.js"]
        )
        code_execution_client = await stdio_client(exec_server)

        logger.info("MCP clients initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize MCP clients: {str(e)}")

app = FastAPI(title="LearnFlow Debug Service", version="1.0.0")


class QueryRequest(BaseModel):
    query_id: str
    student_id: str
    session_id: str
    query: str
    code: str = ""
    error_message: str = ""
    context: Dict[str, Any] = {}
    routed_from: str = "triage"
    timestamp: str = ""


class DebugResponse(BaseModel):
    query_id: str
    student_id: str
    content: str
    response_type: str = "debugging-assistance"
    ai_provider: str = "OpenAI"
    ai_model: str = "gpt-4o-mini"
    timestamp: str


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "debug-service",
        "timestamp": datetime.utcnow().isoformat()
    }


@app.post("/api/process-debug")
async def process_debug_query(query_request: QueryRequest):
    """Process debugging query using AI with MCP-enhanced code execution"""
    try:
        # Log the received query
        logger.info(f"Processing debug query: {query_request.query}")

        # Initialize MCP clients if not already done
        await initialize_mcp_clients()

        # If code is provided, execute it to get actual output/errors (if MCP available)
        execution_result = None
        if code_execution_client and query_request.code:
            try:
                # First validate syntax
                syntax_result = await code_execution_client.call_tool(
                    "validate_syntax",
                    arguments={"code": query_request.code}
                )

                syntax_validation = json.loads(syntax_result.content[0].text)

                # If syntax is valid, try to execute
                if syntax_validation.get("valid", False):
                    exec_result = await code_execution_client.call_tool(
                        "execute_code",
                        arguments={"code": query_request.code}
                    )
                    execution_result = json.loads(exec_result.content[0].text)
            except Exception as e:
                logger.warning(f"Could not execute code: {str(e)}")

        # Prepare the AI prompt for debugging with execution results
        enhanced_prompt = f"""
        You are an expert Python debugger. Analyze the following code and error:

        Code:
        {query_request.code}

        Original Error Message:
        {query_request.error_message}

        Actual Execution Result (if code ran):
        {f"Output: {execution_result.get('stdout', 'N/A') if execution_result else 'N/A'}" if execution_result else "Could not execute code"}

        {f"Actual Error: {execution_result.get('stderr', query_request.error_message) if execution_result else ''}" if execution_result else ''}

        User Query:
        {query_request.query}

        Provide:
        1. Clear explanation of what's wrong
        2. Corrected code with fixes
        3. Explanation of the fix
        4. Tips to prevent similar errors in the future
        5. Any best practices related to the issue

        Consider the actual execution result when available to provide precise debugging advice.
        Format your response clearly with headers and code examples.
        """

        # Use OpenAI to generate the debugging response
        import openai

        # Get OpenAI API key from environment
        openai.api_key = os.getenv("OPENAI_API_KEY")
        openai_model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")

        if not openai.api_key:
            raise HTTPException(status_code=500, detail="OpenAI API key not configured")

        # Create OpenAI client
        client = openai.OpenAI(api_key=openai.api_key)

        # Call the OpenAI API
        response = client.chat.completions.create(
            model=openai_model,
            messages=[
                {"role": "system", "content": "You are an expert Python debugger. Provide clear, educational debugging help with specific examples based on actual execution results when available."},
                {"role": "user", "content": enhanced_prompt}
            ],
            max_tokens=int(os.getenv("OPENAI_MAX_TOKENS", "2000")),
            temperature=float(os.getenv("OPENAI_TEMPERATURE", "0.7"))
        )

        debug_analysis = response.choices[0].message.content

        # Create response
        debug_response = DebugResponse(
            query_id=query_request.query_id,
            student_id=query_request.student_id,
            content=debug_analysis,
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
                    "content": debug_analysis,
                    "response_type": "debugging-assistance",
                    "source_service": "debug-service",
                    "execution_result": execution_result,  # Include execution result if available
                    "timestamp": datetime.utcnow().isoformat()
                }),
                data_content_type='application/json'
            )

        return debug_response

    except Exception as e:
        logger.error(f"Error processing debug query: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing debug query: {str(e)}")


@app.get("/api/stats")
async def get_stats():
    """Get service statistics"""
    return {
        "service": "debug-service",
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
