/**
 * Node Definition Types
 * Defines the schema for node definitions and properties
 */

import { PinType } from "./Graph";

export interface PinSchema {
  name: string;
  type: PinType;
  displayName: string;
  tooltip?: string;
  defaultValue?: unknown;
}

export type PropertyType = "string" | "number" | "boolean" | "select" | "color";

export interface PropertySchema {
  name: string;
  type: PropertyType;
  displayName: string;
  tooltip?: string;
  defaultValue?: unknown;
  options?: Array<{ value: unknown; label: string }>;
}

export interface NodeDefinition {
  type: string; // Unique ID: "math.add", "flow.branch"
  category: string; // One of 22 categories
  name: string; // Display name: "Add Float"
  description: string;
  tags: string[]; // Search tags

  // Pin schema
  inputPins: PinSchema[];
  outputPins: PinSchema[];

  // Properties schema
  properties: PropertySchema[];

  // Behavior flags
  isPure: boolean; // Deterministic, no side effects
  isLatent: boolean; // Can be async
  isEvent: boolean; // Is an entry point

  // Color for category visualization
  categoryColor?: string;
}

export enum NodeCategory {
  FLOW = "flow",
  MATH = "math",
  LOGIC = "logic",
  STRING = "string",
  ARRAY = "array",
  OBJECT = "object",
  CASTING = "casting",
  COMPARISON = "comparison",
  EVENT = "event",
  ENTITY = "entity",
  PHYSICS = "physics",
  RENDERING = "rendering",
  AUDIO = "audio",
  ANIMATION = "animation",
  INPUT = "input",
  TIME = "time",
  RANDOM = "random",
  DATA_STRUCTURE = "datastructure",
  NETWORKING = "networking",
  FILE = "file",
  DATABASE = "database",
  DEBUG = "debug"
}

export const NODE_CATEGORY_COLORS: Record<string, string> = {
  [NodeCategory.FLOW]: "#FF6B6B",
  [NodeCategory.MATH]: "#4ECDC4",
  [NodeCategory.LOGIC]: "#95E1D3",
  [NodeCategory.STRING]: "#F38181",
  [NodeCategory.ARRAY]: "#FCBAD3",
  [NodeCategory.OBJECT]: "#AA96DA",
  [NodeCategory.CASTING]: "#FCBAD3",
  [NodeCategory.COMPARISON]: "#A8D8EA",
  [NodeCategory.EVENT]: "#FFE66D",
  [NodeCategory.ENTITY]: "#FF6B6B",
  [NodeCategory.PHYSICS]: "#95E1D3",
  [NodeCategory.RENDERING]: "#F38181",
  [NodeCategory.AUDIO]: "#FCBAD3",
  [NodeCategory.ANIMATION]: "#AA96DA",
  [NodeCategory.INPUT]: "#A8D8EA",
  [NodeCategory.TIME]: "#FFE66D",
  [NodeCategory.RANDOM]: "#95E1D3",
  [NodeCategory.DATA_STRUCTURE]: "#FCBAD3",
  [NodeCategory.NETWORKING]: "#AA96DA",
  [NodeCategory.FILE]: "#A8D8EA",
  [NodeCategory.DATABASE]: "#FFE66D",
  [NodeCategory.DEBUG]: "#F0F0F0"
};
