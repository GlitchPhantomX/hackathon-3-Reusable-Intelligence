import { spawn } from 'child_process';
import * as fs from 'fs/promises';
import * as path from 'path';
import { randomUUID } from 'crypto';

interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  executionTime: number;
  error?: string;
}

interface TestCase {
  input: string;
  expectedOutput: string;
}

interface TestResults {
  results: Array<{ passed: boolean; input: string; expected: string; actual: string }>;
  score: number;
}

export class PythonSandbox {
  private readonly TIMEOUT_MS = 10000; // 10 seconds
  private readonly TEMP_DIR = '/tmp/learnflow-sandbox';
  private readonly BLOCKED_IMPORTS = ['os', 'subprocess', 'socket', 'requests', 'sys', '__import__', 'urllib', 'http'];

  constructor() {
    this.ensureTempDir();
  }

  private async ensureTempDir() {
    try {
      await fs.mkdir(this.TEMP_DIR, { recursive: true });
    } catch (error) {
      console.error('Failed to create temp directory:', error);
    }
  }

  private validateCode(code: string): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Check for blocked imports
    for (const blockedImport of this.BLOCKED_IMPORTS) {
      const importPattern = new RegExp(`import\\s+${blockedImport}|from\\s+${blockedImport}`, 'g');
      if (importPattern.test(code)) {
        errors.push(`SECURITY: Blocked import '${blockedImport}'`);
      }
    }

    // Check for dangerous functions
    const dangerousFunctions = ['eval', 'exec', 'compile', '__import__', 'open'];
    for (const func of dangerousFunctions) {
      if (code.includes(`${func}(`)) {
        errors.push(`SECURITY: Dangerous function '${func}' detected`);
      }
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  async executeCode(code: string): Promise<ExecutionResult> {
    // Validate code first
    const validation = this.validateCode(code);
    if (!validation.valid) {
      return {
        stdout: '',
        stderr: validation.errors.join('\n'),
        exitCode: 1,
        executionTime: 0,
        error: 'Code validation failed'
      };
    }

    // Create temporary file
    const runId = randomUUID();
    const codeFile = path.join(this.TEMP_DIR, `${runId}.py`);

    try {
      await fs.writeFile(codeFile, code);

      const startTime = Date.now();

      return await new Promise((resolve) => {
        let stdout = '';
        let stderr = '';
        let killed = false;

        // Run Python with restrictions
        const process = spawn('python3', [codeFile], {
          timeout: this.TIMEOUT_MS,
          env: {
            PYTHONDONTWRITEBYTECODE: '1',
            PYTHONUNBUFFERED: '1'
          },
          cwd: this.TEMP_DIR
        });

        // Set up timeout
        const timeoutId = setTimeout(() => {
          if (!killed) {
            killed = true;
            process.kill('SIGTERM');
            setTimeout(() => process.kill('SIGKILL'), 1000);
            stderr += '\nExecution timeout (10 seconds exceeded)';
          }
        }, this.TIMEOUT_MS);

        process.stdout.on('data', (data) => {
          stdout += data.toString();
        });

        process.stderr.on('data', (data) => {
          stderr += data.toString();
        });

        process.on('close', (exitCode) => {
          clearTimeout(timeoutId);
          const executionTime = Date.now() - startTime;

          resolve({
            stdout,
            stderr,
            exitCode: exitCode || 0,
            executionTime,
            error: killed ? 'Timeout' : undefined
          });
        });

        process.on('error', (error) => {
          clearTimeout(timeoutId);
          resolve({
            stdout,
            stderr: error.message,
            exitCode: 1,
            executionTime: Date.now() - startTime,
            error: error.message
          });
        });
      });
    } finally {
      // Clean up
      try {
        await fs.unlink(codeFile);
      } catch (error) {
        console.error('Failed to delete temp file:', error);
      }
    }
  }

  async runTests(code: string, testCases: Array<{ input: string; expectedOutput: string }>): Promise<TestResults> {
    const results = [];

    for (const testCase of testCases) {
      // Wrap code with test input
      const testCode = `
${code}

# Test input
test_input = ${testCase.input}
result = solution(test_input) if 'solution' in dir() else None
print(result)
`;

      const execution = await this.executeCode(testCode);
      const actualOutput = execution.stdout.trim();
      const expectedOutput = testCase.expectedOutput.trim();

      results.push({
        passed: actualOutput === expectedOutput && execution.exitCode === 0,
        input: testCase.input,
        expected: expectedOutput,
        actual: actualOutput
      });
    }

    const passedCount = results.filter(r => r.passed).length;
    const score = Math.round((passedCount / testCases.length) * 100);

    return { results, score };
  }

  async validateSyntax(code: string): Promise<{ valid: boolean; errors: string[] }> {
    const validation = this.validateCode(code);
    if (!validation.valid) {
      return validation;
    }

    // Check Python syntax
    const checkCode = `
import ast
import sys

code = '''${code.replace(/'/g, "\\'")}'''

try:
    ast.parse(code)
    print("VALID")
except SyntaxError as e:
    print(f"SYNTAX_ERROR: {e}")
`;

    const result = await this.executeCode(checkCode);

    if (result.stdout.includes('VALID')) {
      return { valid: true, errors: [] };
    } else {
      return {
        valid: false,
        errors: [result.stdout.replace('SYNTAX_ERROR: ', '')]
      };
    }
  }
}