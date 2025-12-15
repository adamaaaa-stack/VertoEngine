/**
 * Toolbar Component
 * Top toolbar with save, load, play, and other controls
 */

import React from "react";
import { useGraphStore, useExecutionStore } from "../store/store";

const Toolbar: React.FC = () => {
  const currentGraph = useGraphStore((s) => s.currentGraph);
  const isRunning = useExecutionStore((s) => s.isRunning);
  const start = useExecutionStore((s) => s.start);
  const stop = useExecutionStore((s) => s.stop);

  return (
    <div className="toolbar">
      <button>New</button>
      <button>Open</button>
      <button>Save</button>
      <div className="toolbar-separator" />
      <button className="primary" onClick={() => (isRunning ? stop() : start())}>
        {isRunning ? "Stop" : "Run"}
      </button>
      <div style={{ marginLeft: "auto", fontSize: "12px", color: "#888" }}>
        {currentGraph ? currentGraph.name : "No Graph"}
      </div>
    </div>
  );
};

export default Toolbar;
