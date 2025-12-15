/**
 * Node Class
 * Represents a single node in the graph
 */

import { INode, IPin, PinType } from "@verto/shared";
import { Pin } from "./Pin";

export class Node implements INode {
  id: string;
  type: string;
  category: string;
  position: { x: number; y: number } = { x: 0, y: 0 };
  inputPins: IPin[] = [];
  outputPins: IPin[] = [];
  properties: Map<string, unknown> = new Map();
  comment?: string;
  isBreakpoint: boolean = false;

  constructor(id: string, type: string, category: string) {
    this.id = id;
    this.type = type;
    this.category = category;
  }

  /**
   * Add an input pin to the node
   */
  addInputPin(pin: IPin): void {
    if (this.inputPins.find((p) => p.id === pin.id)) {
      throw new Error(`Input pin ${pin.id} already exists on node ${this.id}`);
    }
    this.inputPins.push(pin);
  }

  /**
   * Add an output pin to the node
   */
  addOutputPin(pin: IPin): void {
    if (this.outputPins.find((p) => p.id === pin.id)) {
      throw new Error(`Output pin ${pin.id} already exists on node ${this.id}`);
    }
    this.outputPins.push(pin);
  }

  /**
   * Remove an input pin
   */
  removeInputPin(pinId: string): void {
    this.inputPins = this.inputPins.filter((p) => p.id !== pinId);
  }

  /**
   * Remove an output pin
   */
  removeOutputPin(pinId: string): void {
    this.outputPins = this.outputPins.filter((p) => p.id !== pinId);
  }

  /**
   * Get a pin by ID
   */
  getPin(pinId: string): IPin | undefined {
    return [...this.inputPins, ...this.outputPins].find((p) => p.id === pinId);
  }

  /**
   * Set node position
   */
  setPosition(x: number, y: number): void {
    this.position = { x, y };
  }

  /**
   * Set a property value
   */
  setProperty(name: string, value: unknown): void {
    this.properties.set(name, value);
  }

  /**
   * Get a property value
   */
  getProperty(name: string): unknown {
    return this.properties.get(name);
  }

  /**
   * Set breakpoint on this node
   */
  setBreakpoint(enabled: boolean): void {
    this.isBreakpoint = enabled;
  }

  /**
   * Get exec input pins
   */
  getExecInputs(): IPin[] {
    return this.inputPins.filter((p) => p.kind === "exec");
  }

  /**
   * Get exec output pins
   */
  getExecOutputs(): IPin[] {
    return this.outputPins.filter((p) => p.kind === "exec");
  }

  /**
   * Get data input pins
   */
  getDataInputs(): IPin[] {
    return this.inputPins.filter((p) => p.kind === "data");
  }

  /**
   * Get data output pins
   */
  getDataOutputs(): IPin[] {
    return this.outputPins.filter((p) => p.kind === "data");
  }
}
