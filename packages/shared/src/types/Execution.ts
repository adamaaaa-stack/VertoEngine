/**
 * Execution Types
 * Defines runtime execution context and results
 */

import { IGraph, INode, IPin } from "./Graph";

export interface ExecutionFrame {
  nodeId: string;
  outputPin?: string; // Which exec pin to follow
  dataStack: Map<string, unknown>; // Local scope
  parentFrame?: ExecutionFrame;
  timestamp: number;
}

export interface ExecutionResult {
  success: boolean;
  nextExecPin?: string; // Which output pin to follow next
  outputData: Map<string, unknown>; // Output pin values
  errors: string[];
  isLatent?: boolean; // If true, pause execution
  latentActionId?: string; // ID for resuming latent action
}

export interface ExecutionContext {
  graph: IGraph;
  currentNode: INode | null;
  nodeStack: ExecutionFrame[];
  variables: Map<string, unknown>;
  deltaTime: number;
  isRunning: boolean;
  isPaused: boolean;
  startTime: number;
  currentTime: number;
  executionLog: string[];
  errors: string[];

  // Stack operations
  pushFrame(frameId: string): ExecutionFrame;
  popFrame(): void;
  getCurrentFrame(): ExecutionFrame | null;

  // Variable operations
  getVariable(name: string): unknown;
  setVariable(name: string, value: unknown): void;

  // Logging
  log(message: string): void;
  error(message: string): void;
}

export interface ValidationError {
  type: "error" | "warning";
  nodeId?: string;
  connectionId?: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationError[];
}

export interface LatentAction {
  id: string;
  nodeId: string;
  promise: Promise<unknown>;
  timeout?: number;
  onComplete?: (result: unknown) => void;
  onError?: (error: Error) => void;
}
