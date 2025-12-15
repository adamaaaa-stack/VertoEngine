/**
 * Node Library Component
 * Browse and add nodes to the graph
 */

import React, { useState } from "react";
import { getNodeRegistry } from "@verto/core";
import { NODE_CATEGORY_COLORS, NodeCategory } from "@verto/shared";

const NodeLibrary: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const registry = getNodeRegistry();

  const categories = Object.values(NodeCategory);
  const filteredNodes = registry.searchNodes(searchQuery);
  const groupedByCategory = new Map<string, typeof filteredNodes>();

  for (const node of filteredNodes) {
    if (!groupedByCategory.has(node.category)) {
      groupedByCategory.set(node.category, []);
    }
    groupedByCategory.get(node.category)!.push(node);
  }

  const handleNodeDragStart = (e: React.DragEvent, nodeType: string) => {
    e.dataTransfer.effectAllowed = "copy";
    e.dataTransfer.setData("nodeType", nodeType);
  };

  return (
    <div className="node-library">
      <div style={{ padding: "8px" }}>
        <input
          type="search"
          className="search-input"
          placeholder="Search nodes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <div className="categories">
        {categories.map((category) => {
          const nodes = groupedByCategory.get(category) || [];
          if (nodes.length === 0) return null;

          return (
            <div key={category} className="category open">
              <div className="category-header">{category}</div>
              <div className="node-items">
                {nodes.map((node) => (
                  <div
                    key={node.type}
                    className="node-item"
                    draggable
                    onDragStart={(e) => handleNodeDragStart(e, node.type)}
                    title={node.description}
                  >
                    <strong style={{ fontSize: "12px" }}>{node.name}</strong>
                    <p style={{ fontSize: "10px", color: "#aaa", margin: "2px 0 0" }}>
                      {node.description.substring(0, 50)}...
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NodeLibrary;
