/**
 * Execution Context Implementation
 * Manages runtime state during graph execution
 */

import { IGraph, ExecutionContext, ExecutionFrame } from "@verto/shared";

export class ExecutionContextImpl implements ExecutionContext {
  graph: IGraph;
  currentNode: any = null;
  nodeStack: ExecutionFrame[] = [];
  variables: Map<string, unknown> = new Map();
  deltaTime: number = 0;
  isRunning: boolean = true;
  isPaused: boolean = false;
  startTime: number = Date.now();
  currentTime: number = 0;
  executionLog: string[] = [];
  errors: string[] = [];

  constructor(graph: IGraph) {
    this.graph = graph;

    // Initialize graph variables
    for (const variable of graph.variables) {
      this.variables.set(variable.name, variable.defaultValue);
    }
  }

  pushFrame(frameId: string): ExecutionFrame {
    const frame: ExecutionFrame = {
      nodeId: frameId,
      dataStack: new Map(),
      timestamp: Date.now(),
    };

    if (this.nodeStack.length > 0) {
      frame.parentFrame = this.nodeStack[this.nodeStack.length - 1];
    }

    this.nodeStack.push(frame);
    return frame;
  }

  popFrame(): void {
    this.nodeStack.pop();
  }

  getCurrentFrame(): ExecutionFrame | null {
    return this.nodeStack.length > 0 ? this.nodeStack[this.nodeStack.length - 1] : null;
  }

  getVariable(name: string): unknown {
    return this.variables.get(name);
  }

  setVariable(name: string, value: unknown): void {
    this.variables.set(name, value);
  }

  log(message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${message}`;
    this.executionLog.push(logEntry);
    console.log(logEntry);
  }

  error(message: string): void {
    const timestamp = new Date().toISOString();
    const errorEntry = `[ERROR] [${timestamp}] ${message}`;
    this.errors.push(errorEntry);
    this.executionLog.push(errorEntry);
    console.error(errorEntry);
  }
}
