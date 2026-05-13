# Quickstart: MCP Integration

## Prerequisites

- Node.js 20.x
- TypeScript 5.3+
- Docker
- Kubernetes cluster (Minikube recommended for development)
- PostgreSQL database

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd learnflow-app
```

### 2. Set Up MCP Servers

#### Memory Server
```bash
cd mcp-servers/memory
npm install
npm run build
```

#### Code Execution Server
```bash
cd mcp-servers/code-execution
npm install
npm run build
```

#### Filesystem Server
```bash
cd mcp-servers/filesystem
npm install
npm run build
```

#### Web Search Server
```bash
cd mcp-servers/web-search
npm install
npm run build
```

### 3. Configure Environment Variables

Create `.env` files for each MCP server with required configuration:

```bash
# mcp-servers/memory/.env
POSTGRES_URL=postgresql://user:password@host:port/database

# mcp-servers/web-search/.env
SEARCH_API_KEY=your_search_api_key
```

### 4. Build Docker Images

```bash
# Memory Server
docker build -t memory-mcp-server:latest mcp-servers/memory

# Code Execution Server
docker build -t code-execution-mcp-server:latest mcp-servers/code-execution

# Filesystem Server
docker build -t filesystem-mcp-server:latest mcp-servers/filesystem

# Web Search Server
docker build -t web-search-mcp-server:latest mcp-servers/web-search
```

### 5. Deploy to Kubernetes

```bash
kubectl apply -f infrastructure/mcp/memory-deployment.yaml
kubectl apply -f infrastructure/mcp/code-execution-deployment.yaml
kubectl apply -f infrastructure/mcp/filesystem-deployment.yaml
kubectl apply -f infrastructure/mcp/web-search-deployment.yaml
```

### 6. Update Backend Services

The backend services (concepts-service, debug-service, exercise-service) need to be updated to use MCP clients:

1. Install MCP client dependencies
2. Initialize MCP clients in each service
3. Update service logic to call MCP tools instead of handling functionality directly

### 7. Verify Deployment

Check that all MCP servers are running:

```bash
kubectl get pods | grep mcp
```

You should see all four MCP servers running:

```
memory-mcp-server-xxx             1/1     Running
code-execution-mcp-server-xxx     1/1     Running
filesystem-mcp-server-xxx         1/1     Running
web-search-mcp-server-xxx         1/1     Running
```

### 8. Test MCP Connectivity

You can test MCP server connectivity using the MCP client tools or by port-forwarding and sending requests directly:

```bash
# Test memory server
kubectl port-forward svc/memory-mcp-server 3000:3000
```

## Development

### Running MCP Servers Locally

For development, you can run MCP servers directly:

```bash
# Memory server
cd mcp-servers/memory
npm run dev

# Code execution server
cd mcp-servers/code-execution
npm run dev

# Filesystem server
cd mcp-servers/filesystem
npm run dev

# Web search server
cd mcp-servers/web-search
npm run dev
```

### Adding New MCP Tools

To add new tools to an MCP server:

1. Update the server's `index.ts` to register the new tool in the `ListToolsRequestSchema` handler
2. Implement the tool logic in the `CallToolRequestSchema` handler
3. Add appropriate validation and error handling
4. Update the corresponding backend service to use the new tool