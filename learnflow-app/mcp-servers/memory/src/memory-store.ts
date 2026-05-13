import { Pool, ClientConfig } from 'pg';

interface Memory {
  id: string;
  studentId: string;
  sessionId?: string;
  content: string;
  role: 'student' | 'assistant';
  metadata: Record<string, any>;
  timestamp: Date;
}

interface StoreMemoryParams {
  studentId: string;
  sessionId?: string;
  content: string;
  role: string;
  metadata: Record<string, any>;
}

interface RetrieveMemoriesParams {
  studentId: string;
  query?: string;
  limit: number;
}

interface LearningContext {
  studentId: string;
  recentTopics: Array<{
    topic: string;
    interactions: number;
    lastInteraction: Date;
  }>;
  totalInteractions: number;
}

interface UpdateStateParams {
  studentId: string;
  topic: string;
  masteryLevel?: number;
  action: 'completed' | 'struggled' | 'mastered';
}

export class MemoryStore {
  private pool: Pool;

  constructor(config: ClientConfig) {
    this.pool = new Pool(config);
  }

  async initialize(): Promise<void> {
    // Create memories table if not exists
    await this.pool.query(`
      CREATE TABLE IF NOT EXISTS memories (
        id SERIAL PRIMARY KEY,
        student_id VARCHAR(255) NOT NULL,
        session_id VARCHAR(255),
        content TEXT NOT NULL,
        role VARCHAR(50) NOT NULL,
        metadata JSONB,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Create indexes
    await this.pool.query(`
      CREATE INDEX IF NOT EXISTS idx_student_id ON memories(student_id);
      CREATE INDEX IF NOT EXISTS idx_session_id ON memories(session_id);
      CREATE INDEX IF NOT EXISTS idx_timestamp ON memories(timestamp);
    `);
  }

  async storeMemory(params: StoreMemoryParams): Promise<string> {
    const result = await this.pool.query(
      `INSERT INTO memories (student_id, session_id, content, role, metadata)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [params.studentId, params.sessionId, params.content, params.role, params.metadata]
    );
    return result.rows[0].id.toString();
  }

  async retrieveMemories(params: RetrieveMemoriesParams): Promise<Memory[]> {
    let query = `SELECT * FROM memories WHERE student_id = $1`;
    const queryParams = [params.studentId];

    if (params.query) {
      // Simple text search - in production, use vector similarity search
      query += ` AND content ILIKE $2`;
      queryParams.push(`%${params.query}%`);
    }

    query += ` ORDER BY timestamp DESC LIMIT $3`;
    queryParams.push(params.limit.toString());

    const result = await this.pool.query(query, queryParams);

    return result.rows.map(row => ({
      id: row.id.toString(),
      studentId: row.student_id,
      sessionId: row.session_id,
      content: row.content,
      role: row.role,
      metadata: row.metadata,
      timestamp: row.timestamp
    }));
  }

  async getLearningContext(studentId: string): Promise<LearningContext> {
    // Get recent topics and interactions
    const result = await this.pool.query(
      `SELECT
         metadata->>'topic' as topic,
         COUNT(*) as interactions,
         MAX(timestamp) as last_interaction
       FROM memories
       WHERE student_id = $1
         AND metadata->>'topic' IS NOT NULL
       GROUP BY metadata->>'topic'
       ORDER BY last_interaction DESC
       LIMIT 5`,
      [studentId]
    );

    const recentTopics = result.rows.map(row => ({
      topic: row.topic,
      interactions: parseInt(row.interactions),
      lastInteraction: new Date(row.last_interaction)
    }));

    // Count total interactions
    const totalResult = await this.pool.query(
      `SELECT COUNT(*) as total FROM memories WHERE student_id = $1`,
      [studentId]
    );
    const totalInteractions = parseInt(totalResult.rows[0].total);

    return {
      studentId,
      recentTopics,
      totalInteractions
    };
  }

  async updateStudentState(params: UpdateStateParams): Promise<void> {
    // In a real implementation, we'd have a progress table to track mastery
    // For now, we'll just store this as a memory entry
    await this.storeMemory({
      studentId: params.studentId,
      content: `Student mastery level for topic "${params.topic}" updated to ${params.masteryLevel} after ${params.action} action`,
      role: 'system',
      metadata: {
        topic: params.topic,
        action: params.action,
        masteryLevel: params.masteryLevel,
        timestamp: new Date().toISOString()
      }
    });
  }
}