/**
 * Main App Component
 * Root component for the VertoEngine editor
 */

import React, { useEffect } from "react";
import { useGraphStore } from "./store/store";
import "./styles/globals.css";

// Components
import Toolbar from "./components/Toolbar";
import NodeLibrary from "./components/NodeLibrary";
import GraphCanvas from "./components/GraphCanvas";
import Inspector from "./components/Inspector";

export const App: React.FC = () => {
  const createGraph = useGraphStore((s) => s.createGraph);

  // Create initial graph on mount
  useEffect(() => {
    createGraph("Untitled Graph");
  }, [createGraph]);

  return (
    <div className="layout">
      <Toolbar />
      <div className="main-content">
        <aside className="sidebar">
          <NodeLibrary />
        </aside>
        <main className="canvas-area">
          <GraphCanvas />
        </main>
        <aside className="inspector">
          <Inspector />
        </aside>
      </div>
    </div>
  );
};

export default App;
