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