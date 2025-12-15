/**
 * Node Definition Builder
 * Helper to build node definitions with fluent API
 */

import { NodeDefinition, PinSchema, PropertySchema, PinType } from "@verto/shared";

export class NodeDefinitionBuilder {
  private definition: Partial<NodeDefinition> = {
    inputPins: [],
    outputPins: [],
    properties: [],
    tags: [],
    isPure: false,
    isLatent: false,
    isEvent: false,
  };

  constructor(type: string, category: string, name: string) {
    this.definition.type = type;
    this.definition.category = category;
    this.definition.name = name;
  }

  description(desc: string): this {
    this.definition.description = desc;
    return this;
  }

  tags(...tags: string[]): this {
    this.definition.tags = tags;
    return this;
  }

  pure(): this {
    this.definition.isPure = true;
    return this;
  }

  latent(): this {
    this.definition.isLatent = true;
    return this;
  }

  event(): this {
    this.definition.isEvent = true;
    return this;
  }

  categoryColor(color: string): this {
    this.definition.categoryColor = color;
    return this;
  }

  in(name: string, type: PinType, displayName?: string, defaultValue?: unknown): this {
    if (!this.definition.inputPins) this.definition.inputPins = [];
    this.definition.inputPins.push({
      name,
      type,
      displayName: displayName || name,
      defaultValue,
    });
    return this;
  }

  inExec(name: string = "Exec"): this {
    if (!this.definition.inputPins) this.definition.inputPins = [];
    this.definition.inputPins.push({
      name,
      type: { baseType: "void", isArray: false, isReference: false },
      displayName: name,
    });
    return this;
  }

  out(name: string, type: PinType, displayName?: string): this {
    if (!this.definition.outputPins) this.definition.outputPins = [];
    this.definition.outputPins.push({
      name,
      type,
      displayName: displayName || name,
    });
    return this;
  }

  outExec(name: string = "Exec"): this {
    if (!this.definition.outputPins) this.definition.outputPins = [];
    this.definition.outputPins.push({
      name,
      type: { baseType: "void", isArray: false, isReference: false },
      displayName: name,
    });
    return this;
  }

  property(
    name: string,
    type: "string" | "number" | "boolean" | "select" | "color",
    displayName?: string,
    defaultValue?: unknown,
    options?: Array<{ value: unknown; label: string }>
  ): this {
    if (!this.definition.properties) this.definition.properties = [];
    this.definition.properties.push({
      name,
      type,
      displayName: displayName || name,
      defaultValue,
      options,
    });
    return this;
  }

  build(): NodeDefinition {
    if (!this.definition.type || !this.definition.category || !this.definition.name) {
      throw new Error("Missing required fields in node definition");
    }
    if (!this.definition.description) {
      this.definition.description = "";
    }
    return this.definition as NodeDefinition;
  }
}

/**
 * Helper to create float pin type
 */
export const FloatPin: PinType = {
  baseType: "float",
  isArray: false,
  isReference: false,
};

/**
 * Helper to create int pin type
 */
export const IntPin: PinType = {
  baseType: "int",
  isArray: false,
  isReference: false,
};

/**
 * Helper to create bool pin type
 */
export const BoolPin: PinType = {
  baseType: "bool",
  isArray: false,
  isReference: false,
};

/**
 * Helper to create string pin type
 */
export const StringPin: PinType = {
  baseType: "string",
  isArray: false,
  isReference: false,
};

/**
 * Helper to create vector3 pin type
 */
export const Vector3Pin: PinType = {
  baseType: "vector3",
  isArray: false,
  isReference: false,
};

/**
 * Helper to create vector2 pin type
 */
export const Vector2Pin: PinType = {
  baseType: "vector2",
  isArray: false,
  isReference: false,
};

/**
 * Helper to create color pin type
 */
export const ColorPin: PinType = {
  baseType: "color",
  isArray: false,
  isReference: false,
};

/**
 * Helper to create any pin type
 */
export const AnyPin: PinType = {
  baseType: "any",
  isArray: false,
  isReference: false,
};

/**
 * Create array variant of a type
 */
export function ArrayOf(pinType: PinType): PinType {
  return {
    ...pinType,
    isArray: true,
  };
}
