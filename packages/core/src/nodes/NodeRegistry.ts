/**
 * Node Registry
 * Central registry for all node types in the system
 * Enables extensible node support without hardcoding
 */

import { NodeDefinition } from "@verto/shared";

export class NodeRegistry {
  private definitions: Map<string, NodeDefinition> = new Map();

  /**
   * Register a node definition
   */
  register(definition: NodeDefinition): void {
    if (this.definitions.has(definition.type)) {
      console.warn(`Node type ${definition.type} already registered, overwriting`);
    }
    this.definitions.set(definition.type, definition);
  }

  /**
   * Register multiple node definitions
   */
  registerBatch(definitions: NodeDefinition[]): void {
    for (const def of definitions) {
      this.register(def);
    }
  }

  /**
   * Get a node definition by type
   */
  getDefinition(type: string): NodeDefinition | null {
    return this.definitions.get(type) || null;
  }

  /**
   * Check if a node type is registered
   */
  hasType(type: string): boolean {
    return this.definitions.has(type);
  }

  /**
   * Get all definitions in a category
   */
  getByCategory(category: string): NodeDefinition[] {
    return Array.from(this.definitions.values()).filter((d) => d.category === category);
  }

  /**
   * Get all event nodes
   */
  getEventNodes(): NodeDefinition[] {
    return Array.from(this.definitions.values()).filter((d) => d.isEvent);
  }

  /**
   * Get all pure nodes
   */
  getPureNodes(): NodeDefinition[] {
    return Array.from(this.definitions.values()).filter((d) => d.isPure);
  }

  /**
   * Get all latent nodes
   */
  getLatentNodes(): NodeDefinition[] {
    return Array.from(this.definitions.values()).filter((d) => d.isLatent);
  }

  /**
   * Get all node categories with their counts
   */
  getCategorySummary(): Record<string, number> {
    const summary: Record<string, number> = {};
    for (const def of this.definitions.values()) {
      summary[def.category] = (summary[def.category] || 0) + 1;
    }
    return summary;
  }

  /**
   * Search nodes by query
   * Searches across name, description, tags, and type
   */
  searchNodes(query: string): NodeDefinition[] {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.definitions.values()).filter((def) => {
      const nameMatch = def.name.toLowerCase().includes(lowerQuery);
      const descMatch = def.description.toLowerCase().includes(lowerQuery);
      const typeMatch = def.type.toLowerCase().includes(lowerQuery);
      const tagMatch = def.tags.some((tag) => tag.toLowerCase().includes(lowerQuery));
      return nameMatch || descMatch || typeMatch || tagMatch;
    });
  }

  /**
   * Get all registered node types
   */
  getAllTypes(): string[] {
    return Array.from(this.definitions.keys());
  }

  /**
   * Get all definitions
   */
  getAllDefinitions(): NodeDefinition[] {
    return Array.from(this.definitions.values());
  }

  /**
   * Get total number of registered nodes
   */
  getTotalCount(): number {
    return this.definitions.size;
  }

  /**
   * Clear all definitions (for testing)
   */
  clear(): void {
    this.definitions.clear();
  }
}

/**
 * Global singleton instance
 */
let globalRegistry: NodeRegistry | null = null;

export function getNodeRegistry(): NodeRegistry {
  if (!globalRegistry) {
    globalRegistry = new NodeRegistry();
  }
  return globalRegistry;
}

export function setNodeRegistry(registry: NodeRegistry): void {
  globalRegistry = registry;
}
