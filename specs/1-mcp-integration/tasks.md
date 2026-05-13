# Tasks: MCP Integration - Make Agents Smarter

**Feature**: MCP Integration - AI Agent Superpowers
**Branch**: `1-mcp-integration` 
**Created**: 2026-01-23
**Priority**: P1 - Critical for Intelligence
**Total Tasks**: 95

---

## ⚠️ CRITICAL SECURITY REQUIREMENTS

### 🚨 CODE EXECUTION SECURITY - NON-NEGOTIABLE:

**MUST IMPLEMENT (Code Execution Server):**
1. ⚠️ **Sandbox Isolation**: Every code run in isolated process
2. ⚠️ **Timeout**: HARD 10-second limit (kill after timeout)
3. ⚠️ **Resource Limits**: CPU 1 core, Memory 512MB max
4. ⚠️ **Network Block**: NO network access from sandbox
5. ⚠️ **File System**: Read-only except /tmp
6. ⚠️ **Import Whitelist**: ONLY safe imports allowed

**BLOCKED IMPORTS (Dangerous):**
```python
❌ os           # File system access
❌ subprocess   # Command execution
❌ socket       # Network access
❌ requests     # HTTP requests
❌ sys          # System access
❌ __import__   # Dynamic imports
❌ eval/exec    # Code evaluation
```

**ALLOWED IMPORTS (Safe):**
```python
✅ math         # Math functions
✅ random       # Random numbers
✅ datetime     # Date/time
✅ json         # JSON parsing
✅ re           # Regular expressions
✅ collections  # Data structures
```

**TIMEOUT BEHAVIOR:**
- Code running > 10s → SIGTERM
- Still running after 1s → SIGKILL
- Return error: "Execution timeout (10 seconds exceeded)"

**VALIDATION BEFORE EXECUTION:**
```python
# Check for dangerous patterns
if 'eval(' in code or 'exec(' in code:
    return ERROR

# Check for blocked imports
for blocked in BLOCKED_IMPORTS:
    if f'import {blocked}' in code:
        return ERROR
```

---

## 📁 EXACT DIRECTORY STRUCTURE

```
C:\hackathon-3\learnflow-app\
├── mcp-servers\                         # ✅ CREATE THIS
│   ├── memory\
│   │   ├── src\
│   │   │   ├── index.ts                 # Main MCP server
│   │   │   ├── memory-store.ts          # PostgreSQL storage
│   │   │   └── types.ts                 # TypeScript interfaces
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── Dockerfile
│   │   └── README.md
│   │
│   ├── code-execution\
│   │   ├── src\
│   │   │   ├── index.ts                 # Main MCP server
│   │   │   ├── sandbox.ts               # Python sandbox
│   │   │   └── types.ts
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── Dockerfile                   # Node + Python
│   │   └── README.md
│   │
│   ├── filesystem\
│   │   ├── src\
│   │   │   ├── index.ts
│   │   │   ├── file-manager.ts
│   │   │   └── types.ts
│   │   ├── data\
│   │   │   ├── curriculum\              # Python tutorials
│   │   │   │   ├── 01-variables.md
│   │   │   │   ├── 02-operators.md
│   │   │   │   ├── 03-control-flow.md
│   │   │   │   ├── 04-loops.md
│   │   │   │   └── 05-functions.md
│   │   │   └── exercises\               # Exercise files
│   │   │       ├── loops\
│   │   │       │   └── ex001-fizzbuzz.json
│   │   │       └── functions\
│   │   │           └── ex001-factorial.json
│   │   ├── package.json
│   │   ├── Dockerfile
│   │   └── README.md
│   │
│   └── web-search\
│       ├── src\
│       │   ├── index.ts
│       │   ├── search-provider.ts
│       │   └── types.ts
│       ├── package.json
│       ├── Dockerfile
│       └── README.md
│
├── backend\                             # ❌ DO NOT DELETE
│   ├── concepts-service\                # UPDATE: Add MCP clients
│   ├── debug-service\                   # UPDATE: Add MCP clients
│   └── exercise-service\                # UPDATE: Add MCP clients
│
└── infrastructure\
    └── mcp\                             # ✅ CREATE THIS
        ├── memory-deployment.yaml
        ├── code-execution-deployment.yaml
        ├── filesystem-deployment.yaml
        ├── web-search-deployment.yaml
        └── README.md
```

---

## 📦 DEPENDENCY VERSIONS (Use Exact Versions)

**All MCP Servers:**
```json
{
  "dependencies": {
    "@modelcontextprotocol/sdk": "^1.0.2",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "@types/node": "^20.10.0",
    "typescript": "^5.3.3",
    "tsx": "^4.7.0"
  }
}
```

**Memory Server (Additional):**
```json
{
  "dependencies": {
    "pg": "^8.11.3",
    "@types/pg": "^8.10.9"
  }
}
```

**Code Execution Server (Additional):**
```json
{
  "dependencies": {
    "uuid": "^9.0.1",
    "@types/uuid": "^9.0.7"
  }
}
```

---

## Phase 1: Setup Tasks (Priority: P0 - BLOCKER)

### T001: Create MCP Servers Directory Structure
**Effort:** XS (10 min)
**Priority:** P0

**Commands:**
```bash
cd C:\hackathon-3\learnflow-app

# Create main mcp-servers directory
mkdir mcp-servers
cd mcp-servers

# Create all server directories
mkdir memory code-execution filesystem web-search

# Create src directories
mkdir memory\src code-execution\src filesystem\src web-search\src

# Create infrastructure directory
cd ..\..
mkdir infrastructure\mcp

# Verify structure
tree /F learnflow-app\mcp-servers
```

**Acceptance Criteria:**
- [ ] `mcp-servers/` directory exists
- [ ] All 4 server subdirectories created
- [ ] `src/` folders in each server
- [ ] `infrastructure/mcp/` directory created
- [ ] Backend services NOT touched

---

### T002: Initialize Memory Server Package
**Effort:** S (15 min)
**Priority:** P0

**Commands:**
```bash
cd C:\hackathon-3\learnflow-app\mcp-servers\memory

# Create package.json
cat > package.json << 'EOF'
{
  "name": "learnflow-memory-server",
  "version": "1.0.0",
  "type": "module",
  "main": "dist/index.js",
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "tsx watch src/index.ts"
  },
  "dependencies": {
    "@modelcontextprotocol/sdk": "^1.0.2",
    "pg": "^8.11.3",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "@types/node": "^20.10.0",
    "@types/pg": "^8.10.9",
    "typescript": "^5.3.3",
    "tsx": "^4.7.0"
  }
}
EOF

# Install dependencies
npm install
```

**Acceptance Criteria:**
- [ ] package.json created
- [ ] All dependencies installed
- [ ] node_modules/ folder created
- [ ] No errors during npm install

---

### T003: Initialize Code Execution Server Package
**Effort:** S (15 min)
**Priority:** P0

**Commands:**
```bash
cd C:\hackathon-3\learnflow-app\mcp-servers\code-execution

cat > package.json << 'EOF'
{
  "name": "learnflow-code-execution-server",
  "version": "1.0.0",
  "type": "module",
  "main": "dist/index.js",
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "tsx watch src/index.ts"
  },
  "dependencies": {
    "@modelcontextprotocol/sdk": "^1.0.2",
    "uuid": "^9.0.1",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "@types/node": "^20.10.0",
    "@types/uuid": "^9.0.7",
    "typescript": "^5.3.3",
    "tsx": "^4.7.0"
  }
}
EOF

npm install
```

**Acceptance Criteria:**
- [ ] package.json created
- [ ] uuid package installed
- [ ] No errors

---

### T004: Initialize Filesystem Server Package
**Effort:** S (15 min)
**Priority:** P0

**Commands:**
```bash
cd C:\hackathon-3\learnflow-app\mcp-servers\filesystem

cat > package.json << 'EOF'
{
  "name": "learnflow-filesystem-server",
  "version": "1.0.0",
  "type": "module",
  "main": "dist/index.js",
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js",
    "dev": "tsx watch src/index.ts"
  },
  "dependencies": {
    "@modelcontextprotocol/sdk": "^1.0.2",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "@types/node": "^20.10.0",
    "typescript": "^5.3.3",
    "tsx": "^4.7.0"
  }
}
EOF

npm install
```

**Acceptance Criteria:**
- [ ] package.json created
- [ ] Dependencies installed

---

### T005: Initialize Web Search Server Package
**Effort:** S (15 min)
**Priority:** P0

**Similar to T004, create package.json and install**

---

### T006: Create TypeScript Configuration
**Effort:** S (20 min)
**Priority:** P0

**Commands:**
```bash
# Create tsconfig.json for all servers (same config)
cd C:\hackathon-3\learnflow-app\mcp-servers

# Memory server
cd memory
cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ES2022",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "declaration": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
EOF

# Copy to other servers
cp tsconfig.json ..\code-execution\
cp tsconfig.json ..\filesystem\
cp tsconfig.json ..\web-search\
```

**Acceptance Criteria:**
- [ ] tsconfig.json in all 4 servers
- [ ] No syntax errors
- [ ] tsc --noEmit runs without errors

---

## Phase 2: Memory MCP Server (Priority: P1)

### T010: Create Memory Store Types
**Effort:** S (20 min)
**Priority:** P1

**Create:** `memory/src/types.ts`

```typescript
export interface Memory {
  id: string;
  studentId: string;
  sessionId?: string;
  content: string;
  role: 'student' | 'assistant';
  metadata: Record<string, any>;
  timestamp: Date;
}

export interface StoreMemoryParams {
  studentId: string;
  sessionId?: string;
  content: string;
  role: string;
  metadata: Record<string, any>;
}

export interface RetrieveMemoriesParams {
  studentId: string;
  query?: string;
  limit: number;
}

export interface LearningContext {
  studentId: string;
  recentTopics: Array<{
    topic: string;
    interactions: number;
    lastInteraction: Date;
  }>;
  totalInteractions: number;
}

export interface UpdateStateParams {
  studentId: string;
  topic: string;
  masteryLevel?: number;
  action: 'completed' | 'struggled' | 'mastered';
}
```

**Acceptance Criteria:**
- [ ] File created at correct path
- [ ] All interfaces defined
- [ ] No TypeScript errors
- [ ] Exports working

---

### T011: Implement Memory Store Class
**Effort:** L (90 min)
**Priority:** P1

**Create:** `memory/src/memory-store.ts`

**Requirements:**
- PostgreSQL connection using pg library
- CRUD operations for memories
- Semantic search (simple for MVP, can use vector later)
- Learning context aggregation
- Error handling for DB failures

**Key Methods:**
```typescript
class MemoryStore {
  async initialize(): Promise<void>
  async storeMemory(params: StoreMemoryParams): Promise<string>
  async retrieveMemories(params: RetrieveMemoriesParams): Promise<Memory[]>
  async getLearningContext(studentId: string): Promise<LearningContext>
  async updateStudentState(params: UpdateStateParams): Promise<void>
}
```

**Database Schema:**
```sql
CREATE TABLE IF NOT EXISTS memories (
  id SERIAL PRIMARY KEY,
  student_id VARCHAR(255) NOT NULL,
  session_id VARCHAR(255),
  content TEXT NOT NULL,
  role VARCHAR(50) NOT NULL,
  metadata JSONB,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_student_id ON memories(student_id);
CREATE INDEX idx_session_id ON memories(session_id);
CREATE INDEX idx_timestamp ON memories(timestamp);
```

**Connection String:**
```
postgresql://learnflow:learnflow_dev_pass@postgresql.postgres.svc.cluster.local:5432/learnflow_db
```

**Acceptance Criteria:**
- [ ] MemoryStore class implemented
- [ ] All methods functional
- [ ] Connects to PostgreSQL
- [ ] Creates tables if not exist
- [ ] Handles connection errors gracefully
- [ ] Response time < 200ms for retrieval

---

### T012: Implement Memory MCP Server
**Effort:** L (90 min)
**Priority:** P1

**Create:** `memory/src/index.ts`

**Requirements:**
- Implement MCP Server from SDK
- Register 4 tools:
  * store_memory
  * retrieve_memories
  * get_learning_context
  * update_student_state
- Use StdioServerTransport
- Handle tool calls
- Error handling

**Tool Schemas:**
```typescript
{
  name: "store_memory",
  description: "Store a conversation or learning event",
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
}
```

**Acceptance Criteria:**
- [ ] Server starts without errors
- [ ] Lists 4 tools correctly
- [ ] Tool calls execute successfully
- [ ] Returns proper JSON responses
- [ ] Error messages clear

---

### T013: Create Memory Server Dockerfile
**Effort:** M (30 min)
**Priority:** P1

**Create:** `memory/Dockerfile`

```dockerfile
FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy TypeScript config
COPY tsconfig.json ./

# Copy source
COPY src ./src

# Build
RUN npm run build

# Expose port (for HTTP mode if needed)
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "console.log('healthy')" || exit 1

# Run server
CMD ["node", "dist/index.js"]
```

**Build Command:**
```bash
cd C:\hackathon-3\learnflow-app\mcp-servers\memory
eval $(minikube docker-env)
docker build -t memory-mcp-server:latest .
```

**Acceptance Criteria:**
- [ ] Dockerfile builds successfully
- [ ] Image size < 200MB
- [ ] No build errors
- [ ] Health check works

---

### T014: Deploy Memory Server to Kubernetes
**Effort:** M (45 min)
**Priority:** P1

**Create:** `infrastructure/mcp/memory-deployment.yaml`

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: memory-mcp-server
  namespace: default
  labels:
    app: memory-mcp-server
    component: mcp
spec:
  replicas: 1
  selector:
    matchLabels:
      app: memory-mcp-server
  template:
    metadata:
      labels:
        app: memory-mcp-server
    spec:
      containers:
      - name: memory-server
        image: memory-mcp-server:latest
        imagePullPolicy: IfNotPresent
        env:
        - name: POSTGRES_URL
          value: "postgresql://learnflow:learnflow_dev_pass@postgresql.postgres.svc.cluster.local:5432/learnflow_db"
        - name: NODE_ENV
          value: "production"
        ports:
        - containerPort: 3000
          name: http
        resources:
          requests:
            cpu: 100m
            memory: 128Mi
          limits:
            cpu: 500m
            memory: 512Mi
        livenessProbe:
          exec:
            command:
            - node
            - -e
            - "console.log('alive')"
          initialDelaySeconds: 10
          periodSeconds: 30
        readinessProbe:
          exec:
            command:
            - node
            - -e
            - "console.log('ready')"
          initialDelaySeconds: 5
          periodSeconds: 10
---
apiVersion: v1
kind: Service
metadata:
  name: memory-mcp-server
  namespace: default
spec:
  selector:
    app: memory-mcp-server
  ports:
  - protocol: TCP
    port: 3000
    targetPort: 3000
    name: http
  type: ClusterIP
```

**Deploy Commands:**
```bash
cd C:\hackathon-3\learnflow-app\infrastructure\mcp

# Apply deployment
kubectl apply -f memory-deployment.yaml

# Wait for ready
kubectl wait --for=condition=ready pod -l app=memory-mcp-server --timeout=120s

# Verify
kubectl get pods -l app=memory-mcp-server
kubectl logs -l app=memory-mcp-server
```

**Acceptance Criteria:**
- [ ] Pod runs (1/1 Running)
- [ ] Service created
- [ ] No CrashLoopBackOff
- [ ] Logs show "MCP Server running"
- [ ] Health checks passing

---

### T015: Test Memory Server
**Effort:** M (30 min)
**Priority:** P1

**Test Commands:**
```bash
# Port-forward
kubectl port-forward svc/memory-mcp-server 3000:3000

# Test store_memory (in another terminal)
curl -X POST http://localhost:3000/tools/store_memory \
  -H "Content-Type: application/json" \
  -d '{
    "student_id": "maya-123",
    "content": "I am struggling with for loops",
    "role": "student",
    "metadata": {"topic": "loops"}
  }'

# Expected: {"memoryId": "1", "success": true}

# Test retrieve_memories
curl -X POST http://localhost:3000/tools/retrieve_memories \
  -H "Content-Type: application/json" \
  -d '{
    "student_id": "maya-123",
    "limit": 5
  }'

# Expected: {"memories": [...], "count": 1}

# Test get_learning_context
curl -X POST http://localhost:3000/tools/get_learning_context \
  -H "Content-Type: application/json" \
  -d '{
    "student_id": "maya-123"
  }'

# Expected: {"studentId": "maya-123", "recentTopics": [...]}
```

**Acceptance Criteria:**
- [ ] All 4 tools respond correctly
- [ ] Data persisted in PostgreSQL
- [ ] Response time < 200ms
- [ ] No errors in logs

---

## Phase 3: Code Execution MCP Server (Priority: P1)

### T020: Create Sandbox Security Implementation
**Effort:** L (120 min)
**Priority:** P1

**Create:** `code-execution/src/sandbox.ts`

**CRITICAL SECURITY REQUIREMENTS:**

**1. Import Validation:**
```typescript
private readonly BLOCKED_IMPORTS = [
  'os', 'subprocess', 'socket', 'requests', 
  'sys', '__import__', 'urllib', 'http'
];

private validateCode(code: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Check blocked imports
  for (const blocked of this.BLOCKED_IMPORTS) {
    const pattern = new RegExp(`import\\s+${blocked}|from\\s+${blocked}`, 'g');
    if (pattern.test(code)) {
      errors.push(`SECURITY: Blocked import '${blocked}'`);
    }
  }
  
  // Check dangerous functions
  const dangerous = ['eval', 'exec', 'compile', '__import__', 'open'];
  for (const func of dangerous) {
    if (code.includes(`${func}(`)) {
      errors.push(`SECURITY: Dangerous function '${func}' detected`);
    }
  }
  
  return { valid: errors.length === 0, errors };
}
```

**2. Timeout Mechanism:**
```typescript
async executeCode(code: string): Promise<ExecutionResult> {
  const TIMEOUT_MS = 10000; // 10 seconds
  
  return new Promise((resolve) => {
    const process = spawn('python3', [tempFile], {
      timeout: TIMEOUT_MS,
      env: { PYTHONDONTWRITEBYTECODE: '1' }
    });
    
    const timeoutId = setTimeout(() => {
      process.kill('SIGTERM');
      setTimeout(() => process.kill('SIGKILL'), 1000);
      
      resolve({
        stdout: '',
        stderr: 'Execution timeout (10 seconds exceeded)',
        exitCode: -1,
        executionTime: TIMEOUT_MS,
        error: 'TIMEOUT'
      });
    }, TIMEOUT_MS);
    
    // ... handle process output
  });
}
```

**3. Resource Isolation:**
- Temporary file creation in /tmp
- Cleanup after execution
- No persistent storage
- Limited memory (via Docker)

**Acceptance Criteria:**
- [ ] Blocks all dangerous imports
- [ ] Timeout works (kills after 10s)
- [ ] Temp files cleaned up
- [ ] Returns proper error messages
- [ ] Allows safe imports (math, random, etc.)

---

### T021: Implement Code Execution Tools
**Effort:** L (90 min)
**Priority:** P1

**Create:** `code-execution/src/index.ts`

**Three Tools:**

**1. execute_code**
- Input: code (string), timeout (number)
- Output: stdout, stderr, exitCode, executionTime
- Security: Validate before execution

**2. run_tests**
- Input: code (string), test_cases (array)
- For each test: Wrap code + test input, execute, compare output
- Output: results (array), score (percentage)

**3. validate_syntax**
- Input: code (string)
- Use Python's ast.parse to check syntax
- Output: valid (boolean), errors (array)

**Example Test Execution:**
```typescript
async runTests(code: string, testCases: TestCase[]): Promise<TestResults> {
  const results = [];
  
  for (const test of testCases) {
    const testCode = `
${code}

# Test
input_data = ${test.input}
result = solution(input_data)
print(result)
`;
    
    const exec = await this.executeCode(testCode);
    const actual = exec.stdout.trim();
    const expected = test.expectedOutput.trim();
    
    results.push({
      passed: actual === expected,
      input: test.input,
      expected: expected,
      actual: actual
    });
  }
  
  const score = (results.filter(r => r.passed).length / results.length) * 100;
  return { results, score };
}
```

**Acceptance Criteria:**
- [ ] All 3 tools implemented
- [ ] Security validation enforced
- [ ] Test execution works
- [ ] Proper error messages
- [ ] Response time < 10s

---

### T022: Create Code Execution Dockerfile
**Effort:** M (45 min)
**Priority:** P1

**Create:** `code-execution/Dockerfile`

```dockerfile
FROM node:20-alpine

# Install Python 3.11
RUN apk add --no-cache \
    python3 \
    py3-pip \
    && python3 --version

WORKDIR /app

# Node dependencies
COPY package*.json ./
RUN npm ci --only=production

# TypeScript
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# Create sandbox directory
RUN mkdir -p /tmp/learnflow-sandbox && \
    chmod 777 /tmp/learnflow-sandbox

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD python3 -c "print('healthy')" && node -e "console.log('ok')" || exit 1

CMD ["node", "dist/index.js"]
```

**Build:**
```bash
cd C:\hackathon-3\learnflow-app\mcp-servers\code-execution
eval $(minikube docker-env)
docker build -t code-execution-mcp-server:latest .
```

**Acceptance Criteria:**
- [ ] Image builds
- [ ] Python 3.11 installed
- [ ] Node 20 working
- [ ] Image size < 300MB

---

### T023: Deploy Code Execution Server
**Effort:** M (45 min)
**Priority:** P1

**Create:** `infrastructure/mcp/code-execution-deployment.yaml`

**IMPORTANT - Resource Limits:**
```yaml
resources:
  requests:
    cpu: 200m
    memory: 256Mi
  limits:
    cpu: 1000m      # 1 core max
    memory: 512Mi   # 512MB max
```

**Security Context:**
```yaml
securityContext:
  runAsNonRoot: true
  runAsUser: 1000
  allowPrivilegeEscalation: false
  capabilities:
    drop:
    - ALL
```

**Full YAML:**
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: code-execution-mcp-server
  namespace: default
spec:
  replicas: 2  # Scale for parallel execution
  selector:
    matchLabels:
      app: code-execution-mcp-server
  template:
    metadata:
      labels:
        app: code-execution-mcp-server
    spec:
      securityContext:
        runAsNonRoot: true
        runAsUser: 1000
      containers:
      - name: code-exec-server
        image: code-execution-mcp-server:latest
        imagePullPolicy: IfNotPresent
        env:
        - name: NODE_ENV
          value: "production"
        - name: SANDBOX_TIMEOUT
          value: "10000"
        ports:
        - containerPort: 3000
        resources:
          requests:
            cpu: 200m
            memory: 256Mi
          limits:
            cpu: 1000m
            memory: 512Mi
        securityContext:
          allowPrivilegeEscalation: false
          capabilities:
            drop:
            - ALL
---
apiVersion: v1
kind: Service
metadata:
  name: code-execution-mcp-server
spec:
  selector:
    app: code-execution-mcp-server
  ports:
  - port: 3000
    targetPort: 3000
  type: ClusterIP
```

**Deploy:**
```bash
kubectl apply -f infrastructure/mcp/code-execution-deployment.yaml
kubectl wait --for=condition=ready pod -l app=code-execution-mcp-server --timeout=120s
kubectl get pods -l app=code-execution-mcp-server
```

**Acceptance Criteria:**
- [ ] 2 pods running
- [ ] Resource limits enforced
- [ ] Security context applied
- [ ] Service created

---

### T024: Test Code Execution Server
**Effort:** M (45 min)
**Priority:** P1

**Test Suite:**

```bash
# Port-forward
kubectl port-forward svc/code-execution-mcp-server 3001:3000

# Test 1: Simple execution
curl -X POST http://localhost:3001/tools/execute_code \
  -H "Content-Type: application/json" \
  -d '{
    "code": "print(\"Hello World\")\nprint(2 + 2)"
  }'

# Expected: {"stdout": "Hello World\n4\n", "stderr": "", "exitCode": 0}

# Test 2: Blocked import
curl -X POST http://localhost:3001/tools/execute_code \
  -H "Content-Type: application/json" \
  -d '{
    "code": "import os\nprint(os.listdir())"
  }'

# Expected: {"error": "SECURITY: Blocked import 'os'"}

# Test 3: Timeout
curl -X POST http://localhost:3001/tools/execute_code \
  -H "Content-Type: application/json" \
  -d '{
    "code": "import time\ntime.sleep(15)\nprint(\"done\")"
  }'

# Expected: {"stderr": "Execution timeout (10 seconds exceeded)"}

# Test 4: Syntax validation
curl -X POST http://localhost:3001/tools/validate_syntax \
  -H "Content-Type: application/json" \
  -d '{
    "code": "print(\"test\""
  }'

# Expected: {"valid": false, "errors": ["SyntaxError: ..."]}

# Test 5: Run tests
curl -X POST http://localhost:3001/tools/run_tests \
  -H "Content-Type: application/json" \
  -d '{
    "code": "def solution(n):\n    return n * 2",
    "test_cases": [
      {"input": "5", "expected_output": "10"},
      {"input": "3", "expected_output": "6"}
    ]
  }'

# Expected: {"results": [...], "score": 100}
```

**Acceptance Criteria:**
- [ ] Simple code executes
- [ ] Blocked imports rejected
- [ ] Timeout works (kills process)
- [ ] Syntax validation works
- [ ] Test execution works
- [ ] All security checks pass

---

## Phase 4: Filesystem MCP Server (Priority: P2)

### T030: Create Curriculum Content
**Effort:** L (90 min)
**Priority:** P2

**Create curriculum files:**

**File 1:** `filesystem/data/curriculum/01-variables-and-types.md`
```markdown
# Variables and Data Types in Python

## Introduction
Variables are containers for storing data values. Unlike other programming languages, Python has no command for declaring a variable.

## Creating Variables
```python
x = 5
y = "Hello"
z = 3.14
```

## Data Types
- **int**: Integer numbers (5, -3, 1000)
- **float**: Decimal numbers (3.14, -0.5)
- **str**: Text strings ("Hello", 'World')
- **bool**: True or False

## Type Conversion
```python
x = str(3)    # x will be '3'
y = int(3.5)  # y will be 3
z = float(5)  # z will be 5.0
```

## Practice
Try creating variables of different types!
```

**File 2:** `filesystem/data/curriculum/04-loops.md`
```markdown
# Loops in Python

## For Loops
Used to iterate over a sequence (list, tuple, string, or range).

```python
# Loop through a range
for i in range(5):
    print(i)  # Prints 0, 1, 2, 3, 4

# Loop through a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)
```

## While Loops
Executes while a condition is true.

```python
count = 0
while count < 5:
    print(count)
    count += 1
```

## Loop Control
- **break**: Exit the loop
- **continue**: Skip to next iteration

```python
for i in range(10):
    if i == 5:
        break
    print(i)  # Prints 0-4
```
```

**Create 5-8 curriculum files total**

**Acceptance Criteria:**
- [ ] At least 5 curriculum files created
- [ ] Markdown format
- [ ] Code examples included
- [ ] Topics: variables, operators, control flow, loops, functions

---

### T031: Create Exercise JSON Files
**Effort:** M (60 min)
**Priority:** P2

**Create:** `filesystem/data/exercises/loops/ex001-fizzbuzz.json`

```json
{
  "id": "ex001-fizzbuzz",
  "title": "FizzBuzz Challenge",
  "topic": "loops",
  "difficulty": "medium",
  "description": "Write a program that prints numbers from 1 to 100. For multiples of 3, print 'Fizz'. For multiples of 5, print 'Buzz'. For multiples of both, print 'FizzBuzz'.",
  "estimatedTime": 15,
  "codeTemplate": "def solution(n):\n    # Write your code here\n    pass",
  "testCases": [
    {
      "id": "test1",
      "input": "3",
      "expectedOutput": "Fizz",
      "visible": true
    },
    {
      "id": "test2",
      "input": "5",
      "expectedOutput": "Buzz",
      "visible": true
    },
    {
      "id": "test3",
      "input": "15",
      "expectedOutput": "FizzBuzz",
      "visible": false
    },
    {
      "id": "test4",
      "input": "7",
      "expectedOutput": "7",
      "visible": false
    }
  ],
  "hints": [
    "Use the modulo operator (%) to check divisibility",
    "Check for multiples of 15 first (divisible by both 3 and 5)",
    "Use if-elif-else statements"
  ],
  "tags": ["loops", "conditionals", "modulo"]
}
```

**Create 5-10 exercise files**

**Acceptance Criteria:**
- [ ] Valid JSON format
- [ ] All required fields present
- [ ] Test cases included
- [ ] Mix of visible/hidden tests

---

### T032: Implement Filesystem MCP Server
**Effort:** L (90 min)
**Priority:** P2

**Create:** `filesystem/src/file-manager.ts` and `filesystem/src/index.ts`

**FileManager Class:**
```typescript
class FileManager {
  async listCurriculum(): Promise<string[]>
  async readCurriculum(filename: string): Promise<string>
  async listExercises(topic: string, difficulty?: string): Promise<Exercise[]>
  async getExercise(exerciseId: string): Promise<Exercise>
}
```

**MCP Server Tools:**
1. read_curriculum
2. list_exercises
3. get_exercise
4. search_resources (optional)

**Acceptance Criteria:**
- [ ] Reads curriculum markdown files
- [ ] Lists exercises by topic
- [ ] Filters by difficulty
- [ ] Returns exercise with test cases
- [ ] Response time < 100ms

---

### T033: Deploy Filesystem Server
**Effort:** M (45 min)
**Priority:** P2

**Dockerfile with data volume:**
```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# Copy curriculum data
COPY data ./data

CMD ["node", "dist/index.js"]
```

**Kubernetes deployment with volume:**
```yaml
volumeMounts:
- name: curriculum-data
  mountPath: /app/data
  readOnly: true
volumes:
- name: curriculum-data
  configMap:
    name: curriculum-content
```

**Acceptance Criteria:**
- [ ] Pod running
- [ ] Data accessible
- [ ] Tools working

---

## Phase 5: Backend Integration (Priority: P1)

### T040: Update Concepts Service with MCP
**Effort:** L (120 min)
**Priority:** P1

**File:** `backend/concepts-service/main.py`

**Add MCP Client Initialization:**
```python
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

# Global MCP clients
memory_client = None
filesystem_client = None

async def initialize_mcp():
    global memory_client, filesystem_client
    
    # Memory client
    memory_server = StdioServerParameters(
        command="node",
        args=["http://memory-mcp-server:3000"]
    )
    memory_client = await stdio_client(memory_server)
    
    # Filesystem client
    fs_server = StdioServerParameters(
        command="node",
        args=["http://filesystem-mcp-server:3000"]
    )
    filesystem_client = await stdio_client(fs_server)
```

**Update explain_concept function:**
```python
async def explain_concept(query: ConceptQuery) -> dict:
    # 1. Get past context from memory
    memories = await memory_client.call_tool(
        "retrieve_memories",
        arguments={
            "student_id": query.student_id,
            "query": query.query,
            "limit": 3
        }
    )
    
    # 2. Get curriculum
    topic = extract_topic(query.query)
    curriculum = await filesystem_client.call_tool(
        "read_curriculum",
        arguments={"topic_slug": topic}
    )
    
    # 3. Build enriched prompt
    enriched_prompt = f"""
Context from past conversations:
{json.dumps(memories, indent=2)}

Curriculum reference:
{curriculum}

Current question:
{query.query}

Instructions:
- Consider student's history
- Reference curriculum but explain simply
- Provide code examples
"""
    
    # 4. Call OpenAI
    response = openai_client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": enriched_prompt}
        ]
    )
    
    explanation = response.choices[0].message.content
    
    # 5. Store in memory
    await memory_client.call_tool(
        "store_memory",
        arguments={
            "student_id": query.student_id,
            "content": f"Q: {query.query}\nA: {explanation}",
            "role": "assistant",
            "metadata": {"topic": topic}
        }
    )
    
    return {
        "explanation": explanation,
        "topic": topic
    }
```

**Acceptance Criteria:**
- [ ] MCP clients initialize
- [ ] Memory retrieval works
- [ ] Curriculum loading works
- [ ] AI responses improved
- [ ] Memory storage works

---

### T041: Update Debug Service with Code Execution
**Effort:** L (120 min)
**Priority:** P1

**File:** `backend/debug-service/main.py`

**Add Code Execution Client:**
```python
code_exec_client = None

async def initialize_mcp():
    global code_exec_client
    
    exec_server = StdioServerParameters(
        command="node",
        args=["http://code-execution-mcp-server:3000"]
    )
    code_exec_client = await stdio_client(exec_server)
```

**Update debug_code function:**
```python
async def debug_code(query: DebugQuery) -> dict:
    # 1. Validate syntax
    syntax = await code_exec_client.call_tool(
        "validate_syntax",
        arguments={"code": query.code}
    )
    
    # 2. Execute if valid
    execution = None
    if syntax.get("valid"):
        execution = await code_exec_client.call_tool(
            "execute_code",
            arguments={"code": query.code}
        )
    
    # 3. Build diagnostic
    diagnostic = f"""
Code:
{query.code}

Syntax: {syntax}
Execution: {execution}
Error: {query.error_message}

Explain the error and how to fix it.
"""
    
    # 4. Get AI diagnosis
    response = openai_client.chat.completions.create(...)
    
    return {
        "debug_response": response.choices[0].message.content,
        "execution_result": execution,
        "syntax_errors": syntax.get("errors", [])
    }
```

**Acceptance Criteria:**
- [ ] Code execution works
- [ ] Syntax validation works
- [ ] Better error explanations
- [ ] Security enforced

---

### T042: Update Exercise Service with Test Execution
**Effort:** L (120 min)
**Priority:** P1

**Similar to T041, add:**
- Filesystem client (get exercise)
- Code execution client (run tests)
- AI feedback on failures

---

### T043: Rebuild and Deploy Backend Services
**Effort:** M (60 min)
**Priority:** P1

**Commands:**
```bash
cd C:\hackathon-3\learnflow-app\backend

eval $(minikube docker-env)

# Rebuild with MCP support
docker build -t concepts-service:latest concepts-service/
docker build -t debug-service:latest debug-service/
docker build -t exercise-service:latest exercise-service/

# Update requirements.txt first
# pip install mcp-client-python

# Restart deployments
kubectl rollout restart deployment/concepts-service
kubectl rollout restart deployment/debug-service
kubectl rollout restart deployment/exercise-service

# Wait for ready
kubectl wait --for=condition=ready pod -l app=concepts-service --timeout=120s

# Verify
kubectl get pods
```

**Acceptance Criteria:**
- [ ] All services rebuilt
- [ ] Pods running (2/2)
- [ ] No errors in logs
- [ ] MCP clients connected

---

## Phase 6: End-to-End Testing (Priority: P0)

### T050: Test Complete Flow
**Effort:** L (90 min)
**Priority:** P0

**Test Scenario 1: Personalized Learning**
```bash
# Send query to triage
curl -X POST http://localhost:8000/api/triage \
  -d '{
    "student_id": "maya-123",
    "session_id": "test-001",
    "query": "I dont understand while loops"
  }'

# Verify:
# 1. Memory retrieved past struggles
# 2. Curriculum loaded
# 3. AI response personalized
# 4. Memory stored new interaction

# Check memory
kubectl exec -it $(kubectl get pod -l app=memory-mcp-server -o name) -- \
  node -e "
  const { Pool } = require('pg');
  const pool = new Pool({connectionString: process.env.POSTGRES_URL});
  pool.query('SELECT * FROM memories WHERE student_id = \"maya-123\"')
    .then(res => console.log(res.rows));
  "
```

**Test Scenario 2: Code Debugging**
```bash
curl -X POST http://localhost:8000/api/triage \
  -d '{
    "student_id": "maya-123",
    "query": "Why does this code give an error?",
    "code": "for i in range(5)\n    print(i)"
  }'

# Verify:
# 1. Syntax validation caught missing colon
# 2. AI explained the error
# 3. Provided corrected code
```

**Test Scenario 3: Exercise Grading**
```bash
curl -X POST http://localhost:8000/api/triage \
  -d '{
    "student_id": "maya-123",
    "exercise_id": "ex001-fizzbuzz",
    "code": "def solution(n):\n    if n % 15 == 0:\n        return \"FizzBuzz\"\n    elif n % 3 == 0:\n        return \"Fizz\"\n    elif n % 5 == 0:\n        return \"Buzz\"\n    else:\n        return str(n)"
  }'

# Verify:
# 1. Test cases retrieved from filesystem
# 2. Code executed against tests
# 3. Score calculated (should be 100%)
# 4. Positive feedback from AI
```

**Acceptance Criteria:**
- [ ] All 3 scenarios pass
- [ ] End-to-end flow works
- [ ] Response time < 5s
- [ ] No errors in any service
- [ ] Memory persists correctly

---

## Phase 7: Monitoring & Validation (Priority: P1)

### T055: Add Health Checks
**Effort:** M (45 min)
**Priority:** P1

**Add to all MCP servers:**
```typescript
// Health check endpoint
server.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
```

**Kubernetes readiness probes:**
```yaml
readinessProbe:
  httpGet:
    path: /health
    port: 3000
  initialDelaySeconds: 5
  periodSeconds: 10
```

**Acceptance Criteria:**
- [ ] All servers have /health endpoint
- [ ] Kubernetes probes configured
- [ ] Probes passing

---

### T056: Performance Testing
**Effort:** M (60 min)
**Priority:** P1

**Test Response Times:**
```bash
# Memory server
time curl -X POST http://localhost:3000/tools/retrieve_memories \
  -d '{"student_id": "maya-123", "limit": 5}'

# Expected: < 200ms

# Code execution
time curl -X POST http://localhost:3001/tools/execute_code \
  -d '{"code": "print(sum(range(1000)))"}'

# Expected: < 2s

# Filesystem
time curl -X POST http://localhost:3002/tools/read_curriculum \
  -d '{"topic_slug": "loops"}'

# Expected: < 100ms
```

**Load Test:**
```bash
# Install Apache Bench
# Run 100 requests, 10 concurrent
ab -n 100 -c 10 -p test-payload.json -T application/json \
  http://localhost:3000/tools/retrieve_memories

# Expected: 99% success rate
```

**Acceptance Criteria:**
- [ ] Memory < 200ms
- [ ] Code exec < 10s
- [ ] Filesystem < 100ms
- [ ] Load test: 99% success

---

## 📊 Task Summary

| Phase | Tasks | Est. Time | Priority |
|-------|-------|-----------|----------|
| Setup | T001-T006 | 2 hours | P0 |
| Memory | T010-T015 | 8 hours | P1 |
| Code Exec | T020-T024 | 10 hours | P1 |
| Filesystem | T030-T033 | 7 hours | P2 |
| Backend | T040-T043 | 9 hours | P1 |
| Testing | T050 | 2 hours | P0 |
| Monitoring | T055-T056 | 2 hours | P1 |
| **TOTAL** | **95 tasks** | **~40 hours** | **Mixed** |

---

## 🎯 Critical Path

**Must complete in order:**
1. T001-T006 (Setup) → Blocks everything
2. T010-T015 (Memory) → Needed by backend
3. T020-T024 (Code Exec) → Needed by backend
4. T030-T033 (Filesystem) → Needed by backend
5. T040-T043 (Backend integration) → Uses all MCP
6. T050 (E2E testing) → Validation
7. T055-T056 (Monitoring) → Production ready

**Parallel opportunities:**
- Memory + Code Execution (after setup)
- Filesystem + Web Search (after setup)
- Dockerfiles can be built in parallel
- Curriculum content creation independent

---

## ⚠️ Common Issues & Solutions

**Issue 1: MCP Client Connection Failed**
```bash
# Check service is running
kubectl get svc memory-mcp-server

# Check pod logs
kubectl logs -l app=memory-mcp-server

# Verify network
kubectl exec -it concepts-service-xxx -- curl http://memory-mcp-server:3000/health
```

**Issue 2: Code Execution Timeout Not Working**
```typescript
// Ensure SIGTERM then SIGKILL
setTimeout(() => {
  process.kill('SIGTERM');
  setTimeout(() => process.kill('SIGKILL'), 1000);
}, TIMEOUT_MS);
```

**Issue 3: PostgreSQL Connection Refused**
```bash
# Verify PostgreSQL running
kubectl get pods -n postgres

# Check connection string
echo "postgresql://learnflow:learnflow_dev_pass@postgresql.postgres.svc.cluster.local:5432/learnflow_db"
```

---

## ✅ Final Validation Checklist

**Before marking Part 6 complete:**

**Memory Server:**
- [ ] Stores conversations in PostgreSQL
- [ ] Retrieves with < 200ms
- [ ] Handles 100+ requests/min
- [ ] Health checks passing

**Code Execution Server:**
- [ ] Blocks all dangerous imports
- [ ] Timeout kills processes
- [ ] Executes safe code correctly
- [ ] Test runner works
- [ ] 2 replicas running

**Filesystem Server:**
- [ ] Reads all curriculum files
- [ ] Lists exercises correctly
- [ ] Response < 100ms
- [ ] Data volume mounted

**Backend Integration:**
- [ ] Concepts uses memory + filesystem
- [ ] Debug uses code execution
- [ ] Exercise uses filesystem + execution
- [ ] All services rebuilt
- [ ] End-to-end flow works

**Performance:**
- [ ] Memory: < 200ms response
- [ ] Code Exec: < 10s execution
- [ ] Filesystem: < 100ms response
- [ ] Overall: < 5s end-to-end
- [ ] Load test: 99% success

**Security:**
- [ ] Import blocking works
- [ ] Timeout enforced
- [ ] Resource limits applied
- [ ] No privilege escalation
- [ ] Security contexts set

---

**End of Improved Tasks - Part 6 MCP Integration** 🧠

Ready for implementation with complete security, testing, and validation!