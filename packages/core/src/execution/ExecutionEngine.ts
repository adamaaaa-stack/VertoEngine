/**
 * Execution Engine
 * Traverses and executes graphs
 */

import { IGraph, ExecutionContext, ExecutionResult, MAX_EXECUTION_STEPS } from "@verto/shared";
import { GraphValidator } from "../validation/GraphValidator";
import { ExecutionContextImpl } from "./ExecutionContext";

export class ExecutionEngine {
  private graph: IGraph;
  private context: ExecutionContext;
  private executionSteps: number = 0;

  constructor(graph: IGraph) {
    this.graph = graph;
    this.context = new ExecutionContextImpl(graph);
  }

  /**
   * Validate the graph before execution
   */
  validate() {
    return GraphValidator.validate(this.graph);
  }

  /**
   * Execute the graph
   */
  async execute(): Promise<{success: boolean; output: Map<string, unknown>; logs: string[]}> {
    // Validate first
    const validation = this.validate();
    if (!validation.isValid) {
      return {
        success: false,
        output: new Map(),
        logs: validation.errors.map((e) => e.message),
      };
    }

    this.executionSteps = 0;
    this.context = new ExecutionContextImpl(this.graph);

    try {
      // Find entry point
      let currentNodeId = this.graph.entryPointId;

      if (!currentNodeId) {
        // No entry point, look for event nodes
        const eventNodes = Array.from(this.graph.nodes.values()).filter(
          (n) => n.category === "event"
        );
        if (eventNodes.length === 0) {
          return {
            success: false,
            output: new Map(),
            logs: ["No entry point or event nodes found"],
          };
        }
        currentNodeId = eventNodes[0].id;
      }

      // Execute from entry point
      let nextExecPin = undefined;

      while (currentNodeId && this.executionSteps < MAX_EXECUTION_STEPS) {
        this.executionSteps++;

        const node = this.graph.nodes.get(currentNodeId);
        if (!node) {
          break;
        }

        this.context.currentNode = node;

        // Execute the node
        const result = await this.executeNode(node);

        if (!result.success) {
          this.context.error(`Node ${node.id} (${node.type}) failed: ${result.errors.join(", ")}`);
        }

        // Determine next node
        if (result.nextExecPin) {
          const outPin = node.outputPins.find((p) => p.id === result.nextExecPin);
          if (outPin) {
            // Find connected node
            const nextConnection = Array.from(this.graph.connections.values()).find(
              (c) => c.fromNodeId === currentNodeId && c.fromPinId === result.nextExecPin
            );

            if (nextConnection) {
              currentNodeId = nextConnection.toNodeId;
            } else {
              break;
            }
          } else {
            break;
          }
        } else {
          break;
        }
      }

      if (this.executionSteps >= MAX_EXECUTION_STEPS) {
        this.context.error("Execution exceeded maximum steps (infinite loop protection)");
        return {
          success: false,
          output: new Map(),
          logs: this.context.executionLog,
        };
      }

      return {
        success: true,
        output: this.context.variables,
        logs: this.context.executionLog,
      };
    } catch (error) {
      this.context.error(`Execution error: ${error instanceof Error ? error.message : String(error)}`);
      return {
        success: false,
        output: new Map(),
        logs: this.context.executionLog,
      };
    }
  }

  /**
   * Execute a single node
   */
  private async executeNode(node: any): Promise<ExecutionResult> {
    // This is a stub - actual execution depends on node type
    // In a real implementation, this would look up the node definition
    // and call its execute function

    return {
      success: true,
      outputData: new Map(),
      errors: [],
    };
  }

  /**
   * Get current execution context
   */
  getContext(): ExecutionContext {
    return this.context;
  }

  /**
   * Step through execution
   */
  step(): ExecutionResult {
    // Advance execution by one step
    return {
      success: true,
      outputData: new Map(),
      errors: [],
    };
  }
}
