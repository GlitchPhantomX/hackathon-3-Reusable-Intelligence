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
web_search_client = None

async def initialize_mcp_clients():
    global memory_client, web_search_client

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

        # Connect to Web Search MCP Server
        search_server = StdioServerParameters(
            command="node",
            args=["/app/mcp-servers/web-search/dist/index.js"]
        )
        web_search_client = await stdio_client(search_server)

        logger.info("MCP clients initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize MCP clients: {str(e)}")

app = FastAPI(title="LearnFlow Triage Service", version="1.0.0")


class StudentQuery(BaseModel):
    student_id: str
    session_id: str
    query: str
    context: Dict[str, Any] = {}


class TriageResponse(BaseModel):
    query_id: str
    student_id: str
    routed_to: str
    topic: str
    timestamp: str


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "triage-service",
        "timestamp": datetime.utcnow().isoformat()
    }


@app.post("/api/triage", response_model=TriageResponse)
async def triage_query(query_request: StudentQuery):
    """Submit a query for routing to appropriate specialist with MCP-enhanced intelligence"""
    try:
        query_id = f"q-{query_request.student_id}-{uuid.uuid4()}"

        # Initialize MCP clients if not already done
        await initialize_mcp_clients()

        # Get student's learning context from memory server (if MCP available)
        student_context = {}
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
                student_context = json.loads(memories.content[0].text)
            except Exception as e:
                logger.warning(f"Could not retrieve student context: {str(e)}")

        # Determine routing based on query content with enhanced context
        query_lower = query_request.query.lower()

        # Enhanced routing with context
        if any(keyword in query_lower for keyword in [
            "debug", "error", "fix", "problem", "not working", "exception", "bug", "traceback", "syntax", "traceback"
        ]):
            routed_to = "debug"
        elif any(keyword in query_lower for keyword in [
            "explain", "what is", "how does", "understand", "concept", "define", "meaning", "difference", "between"
        ]):
            routed_to = "concepts"
        elif any(keyword in query_lower for keyword in [
            "exercise", "practice", "quiz", "test", "assignment", "problem", "challenge", "solve", "implement"
        ]):
            routed_to = "exercise"
        else:
            # Use context to make better decision if keywords don't clearly indicate
            if student_context and 'recent_topics' in student_context:
                # If student has been working on exercises lately, route to exercise service
                recent_topics = student_context.get('recent_topics', [])
                if any('exercise' in topic.get('topic', '').lower() for topic in recent_topics):
                    routed_to = "exercise"
                elif any('debug' in topic.get('topic', '').lower() for topic in recent_topics):
                    routed_to = "debug"
                else:
                    routed_to = "concepts"
            else:
                # Default to concepts if uncertain
                routed_to = "concepts"

        # Define the Kafka topic for routing
        topic = f"learning.query.{routed_to}"

        # Create response
        response = TriageResponse(
            query_id=query_id,
            student_id=query_request.student_id,
            routed_to=routed_to,
            topic=topic,
            timestamp=datetime.utcnow().isoformat()
        )

        # Log the routing decision
        logger.info(f"Query {query_id} routed to {routed_to} service based on query content and student context")

        # Publish to Kafka topic via Dapr
        with DaprClient() as dapr_client:
            # Publish the query to the appropriate topic
            dapr_client.publish_event(
                pubsub_name="kafka-pubsub",
                topic_name=topic,
                data=json.dumps({
                    "query_id": query_id,
                    "student_id": query_request.student_id,
                    "session_id": query_request.session_id,
                    "query": query_request.query,
                    "context": {
                        **query_request.context,
                        "enhanced_by": "mcp_triangulation",
                        "routing_reasoning": f"MCP-enhanced routing based on query content and student learning history"
                    },
                    "routed_from": "triage",
                    "timestamp": datetime.utcnow().isoformat()
                }),
                data_content_type='application/json'
            )

            # Also publish acknowledgment to learning.response topic
            dapr_client.publish_event(
                pubsub_name="kafka-pubsub",
                topic_name="learning.response",
                data=json.dumps({
                    "query_id": query_id,
                    "student_id": query_request.student_id,
                    "message_type": "acknowledgment",
                    "content": f"Your query has been intelligently routed to the {routed_to} service based on your learning history and query content.",
                    "timestamp": datetime.utcnow().isoformat()
                }),
                data_content_type='application/json'
            )

        return response
        
    except Exception as e:
        logger.error(f"Error processing query: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing query: {str(e)}")


@app.get("/api/stats")
async def get_stats():
    """Get service statistics"""
    return {
        "service": "triage-service",
        "status": "operational",
        "routing_rules": {
            "debug_keywords": ["debug", "error", "fix", "problem", "not working", "exception", "bug"],
            "concepts_keywords": ["explain", "what is", "how does", "understand", "concept", "define"],
            "exercise_keywords": ["exercise", "practice", "quiz", "test", "assignment"]
        }
    }


if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=int(os.getenv("PORT", 8000)),
        workers=1
    )
