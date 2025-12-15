/**
 * Global Constants
 */

import { DataType } from "./types/Graph";

export const DEFAULT_PIN_COLORS: Record<DataType, string> = {
  void: "#999999",
  bool: "#4169E1",
  int: "#FFA500",
  float: "#32CD32",
  string: "#FF1493",
  name: "#FF1493",
  text: "#FF1493",
  vector2: "#00CED1",
  vector3: "#00CED1",
  vector4: "#00CED1",
  color: "#FFD700",
  transform: "#9370DB",
  entity: "#8B4513",
  object: "#8B4513",
  enum: "#FF69B4",
  any: "#CCCCCC"
};

export const EXEC_PIN_COLOR = "#FFFFFF";
export const EXEC_PIN_HOVER_COLOR = "#FFFF00";

export const GRID_SIZE = 20;
export const MIN_ZOOM = 0.1;
export const MAX_ZOOM = 3;
export const ZOOM_STEP = 0.1;

export const NODE_WIDTH = 200;
export const NODE_HEIGHT = 100;
export const PIN_SIZE = 10;
export const EDGE_STROKE_WIDTH = 2;

export const MAX_EXECUTION_STEPS = 100000; // Prevent infinite loops
export const LATENT_ACTION_TIMEOUT = 5000; // 5 seconds default timeout
