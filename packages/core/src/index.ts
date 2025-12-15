/**
 * Verto Engine Core
 * Main entry point for the core package
 */

// Graph system
export * from "./graph";

// Node registry
export { NodeRegistry, getNodeRegistry, setNodeRegistry } from "./nodes/NodeRegistry";
export { NodeDefinitionBuilder } from "./nodes/NodeDefinitionBuilder";

// Node registries
export {
  registerMathNodes,
  registerFlowNodes,
  registerLogicNodes,
  registerComparisonNodes,
  registerStringNodes,
  registerDebugNodes,
  registerEventNodes,
  registerArrayNodes,
  registerTimeNodes,
  registerRandomNodes,
  registerEntityNodes,
  registerPhysicsNodes,
  registerAudioNodes,
  registerAnimationNodes,
  registerInputNodes,
  registerDataStructureNodes,
  registerNetworkingNodes,
  registerFileNodes,
  registerDatabaseNodes,
  registerRenderingNodes,
  registerCastingNodes,
  registerObjectNodes,
} from "./nodes/categories";

// Execution
export { ExecutionEngine } from "./execution/ExecutionEngine";
export { ExecutionContextImpl } from "./execution/ExecutionContext";

// Validation
export { GraphValidator } from "./validation/GraphValidator";

// Types are re-exported from shared
export * from "@verto/shared";
