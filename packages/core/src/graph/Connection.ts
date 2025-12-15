/**
 * Connection Class
 * Represents a connection between two pins
 */

import { IConnection } from "@verto/shared";

export class Connection implements IConnection {
  id: string;
  fromNodeId: string;
  fromPinId: string;
  toNodeId: string;
  toPinId: string;

  constructor(id: string, fromNodeId: string, fromPinId: string, toNodeId: string, toPinId: string) {
    this.id = id;
    this.fromNodeId = fromNodeId;
    this.fromPinId = fromPinId;
    this.toNodeId = toNodeId;
    this.toPinId = toPinId;
  }
}
