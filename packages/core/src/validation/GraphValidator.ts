/**
 * Graph Validator
 * Validates graphs before execution
 */

import { IGraph, ValidationResult, ValidationError } from "@verto/shared";
import { Pin } from "../graph/Pin";

export class GraphValidator {
  /**
   * Validate a graph
   */
  static validate(graph: IGraph): ValidationResult {
    const errors: ValidationError[] = [];

    // 1. Check all connections are valid
    for (const [connId, connection] of graph.connections) {
      const fromNode = graph.nodes.get(connection.fromNodeId);
      const toNode = graph.nodes.get(connection.toNodeId);

      if (!fromNode) {
        errors.push({
          type: "error",
          connectionId: connId,
          message: `Connection references missing node: ${connection.fromNodeId}`,
        });
        continue;
      }

      if (!toNode) {
        errors.push({
          type: "error",
          connectionId: connId,
          message: `Connection references missing node: ${connection.toNodeId}`,
        });
        continue;
      }

      // Find pins
      const fromPin = fromNode.outputPins.find((p) => p.id === connection.fromPinId);
      const toPin = toNode.inputPins.find((p) => p.id === connection.toPinId);

      if (!fromPin) {
        errors.push({
          type: "error",
          connectionId: connId,
          nodeId: connection.fromNodeId,
          message: `Output pin not found: ${connection.fromPinId}`,
        });
        continue;
      }

      if (!toPin) {
        errors.push({
          type: "error",
          connectionId: connId,
          nodeId: connection.toNodeId,
          message: `Input pin not found: ${connection.toPinId}`,
        });
        continue;
      }

      // Check pin type compatibility
      if (!Pin.areTypesCompatible(fromPin.pinType, toPin.pinType)) {
        errors.push({
          type: "warning",
          connectionId: connId,
          message: `Incompatible pin types: ${fromPin.pinType.baseType} -> ${toPin.pinType.baseType}`,
        });
      }

      // Check pin direction
      if (fromPin.direction !== "output" || toPin.direction !== "input") {
        errors.push({
          type: "error",
          connectionId: connId,
          message: "Invalid pin direction for connection",
        });
      }
    }

    // 2. Check for unconnected required exec pins
    for (const [nodeId, node] of graph.nodes) {
      // Skip entry point node
      if (nodeId === graph.entryPointId) {
        continue;
      }

      // Check required exec input pins
      for (const pin of node.inputPins) {
        if (pin.kind === "exec" && pin.connections.length === 0) {
          errors.push({
            type: "error",
            nodeId,
            message: `Exec input pin '${pin.name}' is not connected`,
          });
        }
      }
    }

    // 3. Check for cycles in data pins (data pins shouldn't have circular references)
    const visited = new Set<string>();
    const recursionStack = new Set<string>();

    for (const [nodeId] of graph.nodes) {
      if (!visited.has(nodeId)) {
        this.checkCycles(nodeId, graph, visited, recursionStack, errors);
      }
    }

    // 4. Check entry point exists if graph has exec flow
    const hasExecPins = Array.from(graph.nodes.values()).some((node) =>
      node.outputPins.some((p) => p.kind === "exec")
    );

    if (hasExecPins && !graph.entryPointId) {
      errors.push({
        type: "warning",
        message: "Graph has execution flow but no entry point defined",
      });
    }

    return {
      isValid: errors.filter((e) => e.type === "error").length === 0,
      errors: errors.filter((e) => e.type === "error"),
      warnings: errors.filter((e) => e.type === "warning"),
    };
  }

  /**
   * Check for cycles in graph
   */
  private static checkCycles(
    nodeId: string,
    graph: IGraph,
    visited: Set<string>,
    recursionStack: Set<string>,
    errors: ValidationError[]
  ): void {
    visited.add(nodeId);
    recursionStack.add(nodeId);

    const node = graph.nodes.get(nodeId);
    if (!node) return;

    // Check all outgoing data connections
    for (const connection of graph.connections.values()) {
      if (connection.fromNodeId === nodeId) {
        const fromPin = node.outputPins.find((p) => p.id === connection.fromPinId);

        // Skip exec pins - they form execution flow, not data flow
        if (fromPin && fromPin.kind === "data") {
          const toNodeId = connection.toNodeId;

          if (recursionStack.has(toNodeId)) {
            errors.push({
              type: "error",
              message: `Cycle detected: ${nodeId} -> ... -> ${toNodeId}`,
            });
          } else if (!visited.has(toNodeId)) {
            this.checkCycles(toNodeId, graph, visited, recursionStack, errors);
          }
        }
      }
    }

    recursionStack.delete(nodeId);
  }
}
