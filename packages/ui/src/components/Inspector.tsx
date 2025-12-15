/**
 * Inspector Component
 * Shows properties and details of selected nodes
 */

import React from "react";
import { useGraphStore, useCanvasStore, useExecutionStore } from "../store/store";

const Inspector: React.FC = () => {
  const currentGraph = useGraphStore((s) => s.currentGraph);
  const setNodeProperty = useGraphStore((s) => s.setNodeProperty);
  const selectedNodeIds = useCanvasStore((s) => s.selectedNodeIds);
  const executionLog = useExecutionStore((s) => s.executionLog);

  if (!currentGraph) {
    return (
      <div className="card">
        <div className="card-title">Inspector</div>
        <p style={{ fontSize: "12px", color: "#888" }}>No graph loaded</p>
      </div>
    );
  }

  if (selectedNodeIds.size === 0) {
    return (
      <div className="card">
        <div className="card-title">Inspector</div>
        <p style={{ fontSize: "12px", color: "#888" }}>Select a node to inspect</p>
        <hr style={{ margin: "12px 0", borderColor: "#3d3d3d" }} />
        <div className="card-title" style={{ marginTop: "16px" }}>Execution Log</div>
        <div style={{ fontSize: "11px", maxHeight: "200px", overflow: "auto" }}>
          {executionLog.length === 0 ? (
            <p style={{ color: "#888" }}>No output yet</p>
          ) : (
            executionLog.map((log, i) => (
              <div key={i} style={{ color: "#aaa", marginBottom: "2px" }}>
                {log}
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  const nodeId = Array.from(selectedNodeIds)[0];
  const node = currentGraph.nodes.get(nodeId);

  if (!node) {
    return <div className="card">Node not found</div>;
  }

  return (
    <div className="card">
      <div className="card-title">{node.type}</div>

      <div className="inspector-section">
        <div className="section-title">Properties</div>
        {Array.from(node.properties.entries()).map(([key, value]) => (
          <div key={key} className="property-row">
            <label className="property-label">{key}</label>
            <input
              className="property-input"
              type="text"
              value={String(value)}
              onChange={(e) => setNodeProperty(nodeId, key, e.target.value)}
            />
          </div>
        ))}
        {node.properties.size === 0 && (
          <p style={{ fontSize: "12px", color: "#888" }}>No properties</p>
        )}
      </div>

      <div className="inspector-section">
        <div className="section-title">Input Pins ({node.inputPins.length})</div>
        {node.inputPins.map((pin) => (
          <div key={pin.id} style={{ fontSize: "11px", padding: "4px 0", color: "#aaa" }}>
            <strong>{pin.name}</strong> - {pin.pinType.baseType}
          </div>
        ))}
      </div>

      <div className="inspector-section">
        <div className="section-title">Output Pins ({node.outputPins.length})</div>
        {node.outputPins.map((pin) => (
          <div key={pin.id} style={{ fontSize: "11px", padding: "4px 0", color: "#aaa" }}>
            <strong>{pin.name}</strong> - {pin.pinType.baseType}
          </div>
        ))}
      </div>

      <hr style={{ margin: "12px 0", borderColor: "#3d3d3d" }} />

      <div className="card-title" style={{ marginTop: "0" }}>Execution Log</div>
      <div style={{ fontSize: "11px", maxHeight: "150px", overflow: "auto" }}>
        {executionLog.length === 0 ? (
          <p style={{ color: "#888" }}>Run the graph to see output</p>
        ) : (
          executionLog.map((log, i) => (
            <div key={i} style={{ color: "#aaa", marginBottom: "2px" }}>
              {log}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Inspector;
