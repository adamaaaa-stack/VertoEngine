/**
 * Graph Class
 * Core data structure for visual scripting graphs
 */

import {
  IGraph,
  INode,
  IConnection,
  IGraphVariable,
  SerializedGraph,
  SerializedNode,
  SerializedConnection,
} from "@verto/shared";
import { Node } from "./Node";
import { Connection } from "./Connection";

export class Graph implements IGraph {
  id: string;
  name: string;
  nodes: Map<string, INode> = new Map();
  connections: Map<string, IConnection> = new Map();
  entryPointId?: string;
  variables: IGraphVariable[] = [];
  description?: string;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }

  /**
   * Add a node to the graph
   */
  addNode(node: INode): void {
    if (this.nodes.has(node.id)) {
      throw new Error(`Node with id ${node.id} already exists`);
    }
    this.nodes.set(node.id, node);
  }

  /**
   * Remove a node and its connections
   */
  removeNode(nodeId: string): void {
    const node = this.nodes.get(nodeId);
    if (!node) {
      throw new Error(`Node with id ${nodeId} not found`);
    }

    // Remove all connections involving this node
    const connectionsToRemove: string[] = [];
    for (const [connId, conn] of this.connections) {
      if (conn.fromNodeId === nodeId || conn.toNodeId === nodeId) {
        connectionsToRemove.push(connId);
      }
    }

    connectionsToRemove.forEach((connId) => {
      this.connections.delete(connId);
    });

    // Remove node itself
    this.nodes.delete(nodeId);

    // Clear entry point if it was this node
    if (this.entryPointId === nodeId) {
      this.entryPointId = undefined;
    }
  }

  /**
   * Add a connection between two pins
   */
  addConnection(connection: IConnection): void {
    if (this.connections.has(connection.id)) {
      throw new Error(`Connection with id ${connection.id} already exists`);
    }

    const fromNode = this.nodes.get(connection.fromNodeId);
    const toNode = this.nodes.get(connection.toNodeId);

    if (!fromNode) {
      throw new Error(`From node ${connection.fromNodeId} not found`);
    }
    if (!toNode) {
      throw new Error(`To node ${connection.toNodeId} not found`);
    }

    // Find pins
    const fromPin = fromNode.outputPins.find((p) => p.id === connection.fromPinId);
    const toPin = toNode.inputPins.find((p) => p.id === connection.toPinId);

    if (!fromPin) {
      throw new Error(
        `From pin ${connection.fromPinId} not found in node ${connection.fromNodeId}`
      );
    }
    if (!toPin) {
      throw new Error(`To pin ${connection.toPinId} not found in node ${connection.toNodeId}`);
    }

    // Add connection to pin lists
    fromPin.connections.push(connection.id);
    toPin.connections.push(connection.id);

    // Add to graph
    this.connections.set(connection.id, connection);
  }

  /**
   * Remove a connection
   */
  removeConnection(connectionId: string): void {
    const connection = this.connections.get(connectionId);
    if (!connection) {
      throw new Error(`Connection with id ${connectionId} not found`);
    }

    const fromNode = this.nodes.get(connection.fromNodeId);
    const toNode = this.nodes.get(connection.toNodeId);

    if (fromNode) {
      const fromPin = fromNode.outputPins.find((p) => p.id === connection.fromPinId);
      if (fromPin) {
        fromPin.connections = fromPin.connections.filter((id) => id !== connectionId);
      }
    }

    if (toNode) {
      const toPin = toNode.inputPins.find((p) => p.id === connection.toPinId);
      if (toPin) {
        toPin.connections = toPin.connections.filter((id) => id !== connectionId);
      }
    }

    this.connections.delete(connectionId);
  }

  /**
   * Set entry point for graph execution
   */
  setEntryPoint(nodeId: string): void {
    if (!this.nodes.has(nodeId)) {
      throw new Error(`Node ${nodeId} not found`);
    }
    this.entryPointId = nodeId;
  }

  /**
   * Add a graph variable
   */
  addVariable(variable: IGraphVariable): void {
    if (this.variables.find((v) => v.id === variable.id)) {
      throw new Error(`Variable with id ${variable.id} already exists`);
    }
    this.variables.push(variable);
  }

  /**
   * Remove a graph variable
   */
  removeVariable(variableId: string): void {
    this.variables = this.variables.filter((v) => v.id !== variableId);
  }

  /**
   * Get all connections for a node
   */
  getNodeConnections(nodeId: string): IConnection[] {
    return Array.from(this.connections.values()).filter(
      (c) => c.fromNodeId === nodeId || c.toNodeId === nodeId
    );
  }

  /**
   * Get outgoing connections from a node
   */
  getNodeOutgoing(nodeId: string): IConnection[] {
    return Array.from(this.connections.values()).filter((c) => c.fromNodeId === nodeId);
  }

  /**
   * Get incoming connections to a node
   */
  getNodeIncoming(nodeId: string): IConnection[] {
    return Array.from(this.connections.values()).filter((c) => c.toNodeId === nodeId);
  }

  /**
   * Serialize graph to JSON
   */
  serialize(): SerializedGraph {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      entryPointId: this.entryPointId,
      nodes: Array.from(this.nodes.values()).map((node) => ({
        id: node.id,
        type: node.type,
        category: node.category,
        position: node.position,
        inputPins: node.inputPins,
        outputPins: node.outputPins,
        properties: Object.fromEntries(node.properties),
        comment: node.comment,
        isBreakpoint: node.isBreakpoint,
      })),
      connections: Array.from(this.connections.values()),
      variables: this.variables,
      version: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * Deserialize from JSON
   */
  static deserialize(data: SerializedGraph): Graph {
    const graph = new Graph(data.id, data.name);
    graph.description = data.description;
    graph.entryPointId = data.entryPointId;
    graph.variables = data.variables;

    // Reconstruct nodes
    for (const nodeData of data.nodes) {
      const node = new Node(nodeData.id, nodeData.type, nodeData.category);
      node.position = nodeData.position;
      node.comment = nodeData.comment;
      node.isBreakpoint = nodeData.isBreakpoint;
      node.inputPins = nodeData.inputPins;
      node.outputPins = nodeData.outputPins;
      node.properties = new Map(Object.entries(nodeData.properties || {}));
      graph.addNode(node);
    }

    // Reconstruct connections
    for (const connData of data.connections) {
      const connection = new Connection(
        connData.id,
        connData.fromNodeId,
        connData.fromPinId,
        connData.toNodeId,
        connData.toPinId
      );
      graph.addConnection(connection);
    }

    return graph;
  }

  /**
   * Clone the graph
   */
  clone(): Graph {
    return Graph.deserialize(this.serialize());
  }
}
