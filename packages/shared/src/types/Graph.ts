/**
 * Core Graph Types
 * Defines the fundamental data structures for the visual scripting system
 */

export type PinKind = "exec" | "data";
export type PinDirection = "input" | "output";
export type DataType =
  | "void"
  | "bool"
  | "int"
  | "float"
  | "string"
  | "name"
  | "text"
  | "vector2"
  | "vector3"
  | "vector4"
  | "color"
  | "transform"
  | "entity"
  | "object"
  | "enum"
  | "any";

export interface PinType {
  baseType: DataType;
  isArray: boolean;
  isReference: boolean;
}

export interface IPin {
  id: string;
  name: string;
  pinType: PinType;
  direction: PinDirection;
  kind: PinKind;
  connections: string[]; // Connection IDs
  defaultValue?: unknown;
  tooltip?: string;
}

export interface INode {
  id: string;
  type: string; // e.g., "math.add", "flow.branch"
  category: string; // e.g., "math", "flow"
  position: { x: number; y: number };
  inputPins: IPin[];
  outputPins: IPin[];
  properties: Map<string, unknown>;
  comment?: string;
  isBreakpoint?: boolean;
}

export interface IConnection {
  id: string;
  fromNodeId: string;
  fromPinId: string;
  toNodeId: string;
  toPinId: string;
}

export interface IGraph {
  id: string;
  name: string;
  nodes: Map<string, INode>;
  connections: Map<string, IConnection>;
  entryPointId?: string;
  variables: IGraphVariable[];
  description?: string;
}

export interface IGraphVariable {
  id: string;
  name: string;
  type: PinType;
  defaultValue?: unknown;
  tooltip?: string;
}

/**
 * Serialized versions for storage
 */

export interface SerializedPin {
  id: string;
  name: string;
  pinType: PinType;
  direction: PinDirection;
  kind: PinKind;
  connections: string[];
  defaultValue?: unknown;
  tooltip?: string;
}

export interface SerializedNode {
  id: string;
  type: string;
  category: string;
  position: { x: number; y: number };
  inputPins: SerializedPin[];
  outputPins: SerializedPin[];
  properties: Record<string, unknown>;
  comment?: string;
  isBreakpoint?: boolean;
}

export interface SerializedConnection {
  id: string;
  fromNodeId: string;
  fromPinId: string;
  toNodeId: string;
  toPinId: string;
}

export interface SerializedGraphVariable {
  id: string;
  name: string;
  type: PinType;
  defaultValue?: unknown;
  tooltip?: string;
}

export interface SerializedGraph {
  id: string;
  name: string;
  nodes: SerializedNode[];
  connections: SerializedConnection[];
  entryPointId?: string;
  variables: SerializedGraphVariable[];
  description?: string;
  version: number;
  createdAt: string;
  updatedAt: string;
}
