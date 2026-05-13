import * as fs from 'fs/promises';
import * as path from 'path';

interface Exercise {
  id: string;
  title: string;
  topic: string;
  difficulty: string;
  description: string;
  estimatedTime: number;
  codeTemplate: string;
  testCases: Array<{
    id: string;
    input: string;
    expectedOutput: string;
    visible: boolean;
  }>;
  hints: string[];
  tags: string[];
}

export class FileManager {
  private readonly dataDir: string;

  constructor(dataDir: string = './data') {
    this.dataDir = dataDir;
  }

  async listCurriculum(): Promise<string[]> {
    const curriculumDir = path.join(this.dataDir, 'curriculum');
    const files = await fs.readdir(curriculumDir);
    return files.filter(file => file.endsWith('.md'));
  }

  async readCurriculum(filename: string): Promise<string> {
    const filePath = path.join(this.dataDir, 'curriculum', filename);
    return await fs.readFile(filePath, 'utf8');
  }

  async listExercises(topic?: string, difficulty?: string): Promise<Exercise[]> {
    const exercisesDir = path.join(this.dataDir, 'exercises');

    // Get all topic directories
    const topicDirs = await fs.readdir(exercisesDir);

    let allExercises: Exercise[] = [];

    for (const topicDir of topicDirs) {
      if (topic && topicDir !== topic) continue;

      const topicExercisesDir = path.join(exercisesDir, topicDir);
      const stat = await fs.stat(topicExercisesDir);

      if (stat.isDirectory()) {
        const exerciseFiles = await fs.readdir(topicExercisesDir);

        for (const file of exerciseFiles) {
          if (file.endsWith('.json')) {
            const exercisePath = path.join(topicExercisesDir, file);
            const exerciseData = await fs.readFile(exercisePath, 'utf8');
            const exercise: Exercise = JSON.parse(exerciseData);

            if (!difficulty || exercise.difficulty === difficulty) {
              allExercises.push(exercise);
            }
          }
        }
      }
    }

    return allExercises;
  }

  async getExercise(exerciseId: string): Promise<Exercise> {
    // Look for the exercise across all topic directories
    const exercisesDir = path.join(this.dataDir, 'exercises');
    const topicDirs = await fs.readdir(exercisesDir);

    for (const topicDir of topicDirs) {
      const topicExercisesDir = path.join(exercisesDir, topicDir);
      const stat = await fs.stat(topicExercisesDir);

      if (stat.isDirectory()) {
        const exerciseFiles = await fs.readdir(topicExercisesDir);

        for (const file of exerciseFiles) {
          if (file.endsWith('.json')) {
            const exercisePath = path.join(topicExercisesDir, file);
            const exerciseData = await fs.readFile(exercisePath, 'utf8');
            const exercise: Exercise = JSON.parse(exerciseData);

            if (exercise.id === exerciseId) {
              return exercise;
            }
          }
        }
      }
    }

    throw new Error(`Exercise with id ${exerciseId} not found`);
  }
}