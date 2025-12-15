/**
 * Pin Class
 * Represents input/output pins on nodes
 */

import { IPin, PinKind, PinDirection, PinType } from "@verto/shared";

export class Pin implements IPin {
  id: string;
  name: string;
  pinType: PinType;
  direction: PinDirection;
  kind: PinKind;
  connections: string[] = [];
  defaultValue?: unknown;
  tooltip?: string;

  constructor(
    id: string,
    name: string,
    pinType: PinType,
    direction: PinDirection,
    kind: PinKind
  ) {
    this.id = id;
    this.name = name;
    this.pinType = pinType;
    this.direction = direction;
    this.kind = kind;
  }

  /**
   * Add a connection ID
   */
  addConnection(connId: string): void {
    if (!this.connections.includes(connId)) {
      this.connections.push(connId);
    }
  }

  /**
   * Remove a connection ID
   */
  removeConnection(connId: string): void {
    this.connections = this.connections.filter((id) => id !== connId);
  }

  /**
   * Check if pin is connected
   */
  isConnected(): boolean {
    return this.connections.length > 0;
  }

  /**
   * Get number of connections
   */
  connectionCount(): number {
    return this.connections.length;
  }

  /**
   * Set default value
   */
  setDefaultValue(value: unknown): void {
    this.defaultValue = value;
  }

  /**
   * Set tooltip
   */
  setTooltip(text: string): void {
    this.tooltip = text;
  }

  /**
   * Check if types are compatible
   */
  static areTypesCompatible(fromType: PinType, toType: PinType): boolean {
    // Same type is always compatible
    if (fromType.baseType === toType.baseType && fromType.isArray === toType.isArray) {
      return true;
    }

    // Any type is compatible with anything
    if (fromType.baseType === "any" || toType.baseType === "any") {
      return true;
    }

    // Numeric types can convert
    if (
      (fromType.baseType === "int" || fromType.baseType === "float") &&
      (toType.baseType === "int" || toType.baseType === "float")
    ) {
      return true;
    }

    // Text types can convert
    if (
      (fromType.baseType === "string" ||
        fromType.baseType === "name" ||
        fromType.baseType === "text") &&
      (toType.baseType === "string" || toType.baseType === "name" || toType.baseType === "text")
    ) {
      return true;
    }

    return false;
  }
}
