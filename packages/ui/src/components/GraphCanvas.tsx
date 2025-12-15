/**
 * Graph Canvas Component
 * Main editing area where nodes are placed and connected
 */

import React, { useRef, useState, useEffect } from "react";
import { useGraphStore, useCanvasStore } from "../store/store";
import { NODE_CATEGORY_COLORS } from "@verto/shared";

const GraphCanvas: React.FC = () => {
  const canvasRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const currentGraph = useGraphStore((s) => s.currentGraph);
  const addNode = useGraphStore((s) => s.addNode);

  const { zoom, panX, panY, setPan, setZoom, clearSelection, selectNode } = useCanvasStore();

  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);

  if (!currentGraph) {
    return <div className="canvas-container">Loading...</div>;
  }

  // Handle canvas drag for panning
  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (e.target === canvasRef.current || e.target === containerRef.current) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - panX, y: e.clientY - panY });
      clearSelection();
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && dragStart) {
      setPan(e.clientX - dragStart.x, e.clientY - dragStart.y);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setDragStart(null);
  };

  // Handle wheel for zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setZoom(zoom + delta);
  };

  // Handle drag and drop for adding nodes
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const nodeType = e.dataTransfer.getData("nodeType");
    if (!nodeType || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - panX) / zoom;
    const y = (e.clientY - rect.top - panY) / zoom;

    addNode(nodeType, { x, y });
  };

  return (
    <div
      ref={containerRef}
      className="canvas-container"
      onMouseDown={handleCanvasMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <svg
        ref={canvasRef}
        className="canvas-svg"
        style={{
          transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
          transformOrigin: "0 0",
        }}
      >
        {/* Grid background */}
        <defs>
          <pattern
            id="grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${panX / zoom}, ${panY / zoom})`}
          >
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#333" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="10000" height="10000" fill="url(#grid)" />

        {/* Render nodes */}
        {Array.from(currentGraph.nodes.values()).map((node) => {
          const color = NODE_CATEGORY_COLORS[node.category] || "#666";
          return (
            <g
              key={node.id}
              className="node"
              transform={`translate(${node.position.x}, ${node.position.y})`}
              onClick={(e) => {
                e.stopPropagation();
                selectNode(node.id, e.ctrlKey || e.metaKey);
              }}
            >
              <rect
                className="node-rect"
                width="180"
                height="80"
                fill={color}
                fillOpacity="0.8"
                stroke="#fff"
              />
              <text className="node-title" x="8" y="20">
                {node.type.split(".").pop()}
              </text>
              <text className="node-category" x="8" y="35" fontSize="10" fill="#aaa">
                {node.category}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Hint text */}
      {currentGraph.nodes.size === 0 && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "#666",
            fontSize: "14px",
            textAlign: "center",
          }}
        >
          <p>Drag nodes from the left panel</p>
          <p style={{ fontSize: "12px", marginTop: "8px" }}>or use Ctrl+Mouse to pan</p>
        </div>
      )}
    </div>
  );
};

export default GraphCanvas;
