/**
 * Global Zustand Store
 * Central state management for the editor
 */

import { create } from "zustand";
import { IGraph } from "@verto/shared";
import { Graph, Node, Pin, Connection } from "@verto/core";
import { v4 as uuid } from "uuid";

/**
 * Graph Store
 */
interface GraphState {
  currentGraph: IGraph | null;
  graphs: Map<string, IGraph>;

  createGraph: (name: string) => IGraph;
  setCurrentGraph: (graph: IGraph) => void;
  saveGraph: (graph: IGraph) => void;

  addNode: (type: string, position: { x: number; y: number }) => string;
  removeNode: (nodeId: string) => void;
  moveNode: (nodeId: string, x: number, y: number) => void;

  addConnection: (
    fromNodeId: string,
    fromPinId: string,
    toNodeId: string,
    toPinId: string
  ) => string | null;
  removeConnection: (connId: string) => void;

  setNodeProperty: (nodeId: string, prop: string, value: unknown) => void;
}

export const useGraphStore = create<GraphState>((set, get) => ({
  currentGraph: null,
  graphs: new Map(),

  createGraph: (name: string) => {
    const graph = new Graph(uuid(), name);
    const { graphs, setCurrentGraph } = get();
    graphs.set(graph.id, graph);
    setCurrentGraph(graph);
    return graph;
  },

  setCurrentGraph: (graph: IGraph) => {
    set({ currentGraph: graph });
  },

  saveGraph: (graph: IGraph) => {
    const { graphs } = get();
    graphs.set(graph.id, graph);
    set({ graphs });
  },

  addNode: (type: string, position: { x: number; y: number }) => {
    const { currentGraph } = get();
    if (!currentGraph) return "";

    const nodeId = uuid();
    const node = new Node(nodeId, type, "unknown");
    node.setPosition(position.x, position.y);

    // TODO: Initialize pins based on node definition
    currentGraph.addNode(node);
    set({ currentGraph });

    return nodeId;
  },

  removeNode: (nodeId: string) => {
    const { currentGraph } = get();
    if (!currentGraph) return;

    currentGraph.removeNode(nodeId);
    set({ currentGraph });
  },

  moveNode: (nodeId: string, x: number, y: number) => {
    const { currentGraph } = get();
    if (!currentGraph) return;

    const node = currentGraph.nodes.get(nodeId);
    if (node) {
      node.setPosition(x, y);
      set({ currentGraph });
    }
  },

  addConnection: (fromNodeId: string, fromPinId: string, toNodeId: string, toPinId: string) => {
    const { currentGraph } = get();
    if (!currentGraph) return null;

    const connId = uuid();
    try {
      const connection = new Connection(connId, fromNodeId, fromPinId, toNodeId, toPinId);
      currentGraph.addConnection(connection);
      set({ currentGraph });
      return connId;
    } catch (error) {
      console.error("Failed to add connection:", error);
      return null;
    }
  },

  removeConnection: (connId: string) => {
    const { currentGraph } = get();
    if (!currentGraph) return;

    currentGraph.removeConnection(connId);
    set({ currentGraph });
  },

  setNodeProperty: (nodeId: string, prop: string, value: unknown) => {
    const { currentGraph } = get();
    if (!currentGraph) return;

    const node = currentGraph.nodes.get(nodeId);
    if (node) {
      node.setProperty(prop, value);
      set({ currentGraph });
    }
  },
}));

/**
 * Canvas Store - pan, zoom, selection
 */
interface CanvasState {
  zoom: number;
  panX: number;
  panY: number;
  selectedNodeIds: Set<string>;
  selectedConnIds: Set<string>;
  hoveredNodeId: string | null;

  setZoom: (zoom: number) => void;
  setPan: (x: number, y: number) => void;
  panBy: (dx: number, dy: number) => void;
  zoomBy: (delta: number) => void;

  selectNode: (nodeId: string, additive: boolean) => void;
  deselectNode: (nodeId: string) => void;
  clearSelection: () => void;
  isNodeSelected: (nodeId: string) => boolean;

  setHoveredNode: (nodeId: string | null) => void;
}

export const useCanvasStore = create<CanvasState>((set, get) => ({
  zoom: 1,
  panX: 0,
  panY: 0,
  selectedNodeIds: new Set(),
  selectedConnIds: new Set(),
  hoveredNodeId: null,

  setZoom: (zoom: number) => {
    const clampedZoom = Math.max(0.1, Math.min(3, zoom));
    set({ zoom: clampedZoom });
  },

  setPan: (x: number, y: number) => {
    set({ panX: x, panY: y });
  },

  panBy: (dx: number, dy: number) => {
    const { panX, panY } = get();
    set({ panX: panX + dx, panY: panY + dy });
  },

  zoomBy: (delta: number) => {
    const { zoom } = get();
    get().setZoom(zoom + delta);
  },

  selectNode: (nodeId: string, additive: boolean) => {
    const { selectedNodeIds } = get();
    if (additive) {
      selectedNodeIds.add(nodeId);
    } else {
      selectedNodeIds.clear();
      selectedNodeIds.add(nodeId);
    }
    set({ selectedNodeIds: new Set(selectedNodeIds) });
  },

  deselectNode: (nodeId: string) => {
    const { selectedNodeIds } = get();
    selectedNodeIds.delete(nodeId);
    set({ selectedNodeIds: new Set(selectedNodeIds) });
  },

  clearSelection: () => {
    set({ selectedNodeIds: new Set(), selectedConnIds: new Set() });
  },

  isNodeSelected: (nodeId: string) => {
    return get().selectedNodeIds.has(nodeId);
  },

  setHoveredNode: (nodeId: string | null) => {
    set({ hoveredNodeId: nodeId });
  },
}));

/**
 * Execution Store
 */
interface ExecutionState {
  isRunning: boolean;
  isPaused: boolean;
  currentNodeId: string | null;
  executionLog: string[];

  start: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  setCurrentNode: (nodeId: string | null) => void;
  addLog: (message: string) => void;
  clearLog: () => void;
}

export const useExecutionStore = create<ExecutionState>((set) => ({
  isRunning: false,
  isPaused: false,
  currentNodeId: null,
  executionLog: [],

  start: () => {
    set({ isRunning: true, isPaused: false, executionLog: [] });
  },

  pause: () => {
    set({ isPaused: true });
  },

  resume: () => {
    set({ isPaused: false });
  },

  stop: () => {
    set({ isRunning: false, isPaused: false, currentNodeId: null });
  },

  setCurrentNode: (nodeId: string | null) => {
    set({ currentNodeId: nodeId });
  },

  addLog: (message: string) => {
    set((state) => ({
      executionLog: [...state.executionLog, message],
    }));
  },

  clearLog: () => {
    set({ executionLog: [] });
  },
}));
