/**
 *
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Papa from "papaparse";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Users,
  RotateCw,
  Play,
  Pause,
  Info,
  Sparkles,
  DollarSign,
  Compass,
  HelpCircle,
  TrendingUp,
  Activity,
} from "lucide-react";
import { ClusterInfo, Point3D } from "../types";

export default function KMeansSection() {
  const [activeClusterFilter, setActiveClusterFilter] = useState<number | null>(
    null,
  );
  const [isRotating, setIsRotating] = useState(true);
  const [rotationAngle, setRotationAngle] = useState({ yaw: 0.8, pitch: 0.4 });
  const [hoveredPoint, setHoveredPoint] = useState<Point3D | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1.1);

  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const dragAngleRef = useRef({ yaw: 0.8, pitch: 0.4 });

  // Exact mock cluster data requested by user
  const clusters: ClusterInfo[] = [
    {
      id: 3,
      name: "Cluster 3 (VIPs)",
      userCount: 648,
      avgSpend: 2637,
      lastSeenDays: 390,
      description:
        "Highest average spend but slightly dormant. Target with premium product launches & exclusive event access.",
      color: "#E0A96D", // Rose Gold / Gold
      badgeClass:
        "bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-violet-600/15 border-rose-400/30 text-rose-300",
    },
    {
      id: 2,
      name: "Cluster 2 (Loyal Champions)",
      userCount: 1812,
      avgSpend: 668,
      lastSeenDays: 222,
      description:
        "Highly engaged, frequent cosmetics buyers. Leverage for subscription programs and early access items.",
      color: "#10B981", // Emerald Green
      badgeClass: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    },
    {
      id: 1,
      name: "Cluster 1 (Recent Buyers)",
      userCount: 9246,
      avgSpend: 249,
      lastSeenDays: 272,
      description:
        "Large pool of newer cosmetics enthusiasts. Prime audience for cross-selling and initial repurchase workflows.",
      color: "#60A5FA", // Sky Blue
      badgeClass: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    },
    {
      id: 0,
      name: "Cluster 0 (Churned)",
      userCount: 5709,
      avgSpend: 226,
      lastSeenDays: 994,
      description:
        "Dormant accounts with high historical makeup cart abandonment. Target with win-back coupons and core skincare offers.",
      color: "#EF4444", // Warning Red
      badgeClass: "bg-red-500/10 border-red-500/20 text-red-400",
    },
  ];

  // Let's pre-generate stable, authentic pseudo-random customer coordinates in 3D (X: Recency, Y: Frequency, Z: Monetary Value)
  const [points, setPoints] = useState<Point3D[]>([]);

  // Fetch and parse the actual Python-generated K-Means CSV
  useEffect(() => {
    fetch("/rfm_clusters_final.csv")
      .then((response) => response.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
          complete: (results) => {
            const rawData = results.data as any[];

            // Helper function to normalize values between -100 and 100 for the 3D chart
            const normalize = (val: number, min: number, max: number) => {
              if (max === min) return 0;
              return ((val - min) / (max - min)) * 100;
            };

            // Find min/max for scaling
            const recencies = rawData.map((d) => d.Recency || 0);
            const frequencies = rawData.map((d) => d.Frequency || 0);
            const monetaries = rawData.map((d) => d.Monetary || 0);

            const minR = Math.min(...recencies),
              maxR = Math.max(...recencies);
            const minF = Math.min(...frequencies),
              maxF = Math.max(...frequencies);
            const minM = Math.min(...monetaries),
              maxM = Math.max(...monetaries);

            const parsedPoints: Point3D[] = rawData.map((row, index) => {
              // Map Cluster IDs to match the UI colors (Ensure cluster 3 is VIP)
              const mlCluster = row.Cluster !== undefined ? row.Cluster : 1;

              return {
                id: index,
                x: normalize(row.Recency || 0, minR, maxR), // X Axis: Recency
                y: normalize(row.Frequency || 0, minF, maxF), // Y Axis: Frequency
                z: normalize(row.Monetary || 0, minM, maxM), // Z Axis: Monetary
                clusterId: mlCluster,
                label: `Customer ${row["Customer ID"] || `#${index}`}`,
                rawRecency: Math.round(row.Recency || 0),
                rawFrequency: Math.round(row.Frequency || 0),
                rawSpend: Math.round(row.Monetary || 0),
              };
            });

            // For performance, if the dataset is massive, sub-sample it for the 3D view
            const maxPointsToRender = 400;
            const displayPoints =
              parsedPoints.length > maxPointsToRender
                ? parsedPoints
                    .sort(() => 0.5 - Math.random())
                    .slice(0, maxPointsToRender)
                : parsedPoints;

            setPoints(displayPoints);
          },
        });
      })
      .catch((err) => console.error("Error loading K-Means data:", err));
  }, []);

  // 3D rotation animation loop
  useEffect(() => {
    if (!isRotating) {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      return;
    }

    const animate = () => {
      setRotationAngle((prev) => ({
        ...prev,
        yaw: (prev.yaw + 0.0035) % (Math.PI * 2),
      }));
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationFrameRef.current)
        cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isRotating]);

  // Handle Drag to Rotate
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    dragAngleRef.current = { ...rotationAngle };
    setIsRotating(false); // Pause auto-rotation when dragging
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    // Sensitivity scale
    const sens = 0.006;
    setRotationAngle({
      yaw: dragAngleRef.current.yaw + dx * sens,
      pitch: Math.max(
        -Math.PI / 2.5,
        Math.min(Math.PI / 2.5, dragAngleRef.current.pitch + dy * sens),
      ),
    });
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  // Touch controls for responsive rotation
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    dragAngleRef.current = { ...rotationAngle };
    setIsRotating(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - dragStartRef.current.x;
    const dy = e.touches[0].clientY - dragStartRef.current.y;
    const sens = 0.008;
    setRotationAngle({
      yaw: dragAngleRef.current.yaw + dx * sens,
      pitch: Math.max(
        -Math.PI / 2.5,
        Math.min(Math.PI / 2.5, dragAngleRef.current.pitch + dy * sens),
      ),
    });
  };

  // Math helper: Project 3D coordinate to 2D screen coordinate
  const projectPoint = (p: { x: number; y: number; z: number }) => {
    const cosY = Math.cos(rotationAngle.yaw);
    const sinY = Math.sin(rotationAngle.yaw);
    const cosP = Math.cos(rotationAngle.pitch);
    const sinP = Math.sin(rotationAngle.pitch);

    // Y-axis rotation (Yaw)
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.x * sinY + p.z * cosY;

    // X-axis rotation (Pitch)
    const y2 = p.y * cosP - z1 * sinP;
    const z2 = p.y * sinP + z1 * cosP;

    // Perspective projection parameters
    const distance = 300;
    const scale = (distance / (distance + z2)) * zoomLevel;

    // Viewport coordinates centered on (220, 180)
    const centerX = 220;
    const centerY = 180;

    return {
      screenX: centerX + x1 * scale * 1.3,
      screenY: centerY - y2 * scale * 1.3,
      depth: z2, // Used for sorting or sizes
    };
  };

  // Define 3D coordinate axes vectors (length 110)
  const axes = [
    { x: 120, y: 0, z: 0, label: "Spend ($$$)", color: "#F43F5E" }, // X Axis - Monetary Value (Rose Red)
    { x: 0, y: 120, z: 0, label: "Frequency (Qty)", color: "#34D399" }, // Y Axis - Order Frequency (Green)
    { x: 0, y: 0, z: 120, label: "Recency (Days)", color: "#3B82F6" }, // Z Axis - Last Active (Blue)
  ];

  // Grid floor in 3D representing ground reference plane
  const floorGridLines = [];
  for (let i = -100; i <= 100; i += 50) {
    floorGridLines.push({
      p1: { x: i, y: -100, z: -100 },
      p2: { x: i, y: -100, z: 100 },
    });
    floorGridLines.push({
      p1: { x: -100, y: -100, z: i },
      p2: { x: 100, y: -100, z: i },
    });
  }

  // Pre-project all points and store with depth info
  const projectedPoints = points
    .map((p) => {
      const { screenX, screenY, depth } = projectPoint(p);
      const isFiltered =
        activeClusterFilter !== null && p.clusterId !== activeClusterFilter;
      return {
        ...p,
        screenX,
        screenY,
        depth,
        isFiltered,
      };
    })
    .sort((a, b) => b.depth - a.depth); // Sort by depth (painters algorithm) for accurate overlap!

  // Pre-project floor lines
  const projectedFloorLines = floorGridLines.map((line, idx) => {
    const p1Pr = projectPoint(line.p1);
    const p2Pr = projectPoint(line.p2);
    return {
      id: idx,
      x1: p1Pr.screenX,
      y1: p1Pr.screenY,
      x2: p2Pr.screenX,
      y2: p2Pr.screenY,
    };
  });

  return (
    <div className="space-y-8" id="section-kmeans">
      {/* Introduction Banner explaining ML clustering */}
      <div className="glass-panel p-6 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1 md:max-w-2xl z-10">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
              <Compass className="w-4.5 h-4.5" />
            </span>
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase font-mono">
              Unsupervised Machine Learning Engine
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-100 font-display">
            Customer Segmentation via K-Means Clustering
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            By analyzing three primary metrics—**Recency**, **Frequency**, and
            **Monetary Value (RFM)**—our algorithm clusters 17,415 customers
            into four mathematically distinct profiles, enabling surgical
            marketing targeting.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-900/60 p-3 rounded-2xl border border-slate-800/60 font-mono shrink-0">
          <Activity className="w-4 h-4 text-[#E8C5A0] animate-pulse" />
          <div className="text-right">
            <span className="text-[10px] text-slate-500 block">
              K-MEANS ENGINE
            </span>
            <span className="text-xs text-[#E8C5A0] font-bold">
              K=4 clusters converged
            </span>
          </div>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Column: Interactive 3D Chart Card (7 columns) */}
        <div
          className="xl:col-span-7 glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between"
          style={{ minHeight: "520px" }}
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between z-10 mb-4">
            <div>
              <h4 className="text-sm font-bold text-slate-200 tracking-wide font-display flex items-center gap-1.5">
                <RotateCw className="w-4 h-4 text-[#E8C5A0]" />
                Interactive 3D Customer Matrix
              </h4>
              <p className="text-xs text-slate-500 font-mono">
                Drag to rotate • Click nodes for details
              </p>
            </div>

            {/* Orbit / Zoom Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsRotating(!isRotating)}
                className={`p-2 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-all duration-200 ${
                  isRotating
                    ? "bg-rose-500/10 border-rose-500/25 text-rose-400 hover:bg-rose-500/20"
                    : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
                title={isRotating ? "Pause auto-orbit" : "Start auto-orbit"}
              >
                {isRotating ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                <span className="hidden sm:inline">
                  {isRotating ? "Orbiting" : "Orbit"}
                </span>
              </button>

              <button
                onClick={() => setZoomLevel((z) => Math.min(1.5, z + 0.1))}
                className="p-2 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs font-bold w-9 h-9"
                title="Zoom In"
              >
                +
              </button>
              <button
                onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.1))}
                className="p-2 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs font-bold w-9 h-9"
                title="Zoom Out"
              >
                -
              </button>
            </div>
          </div>

          {/* Interactive 3D Chart Area */}
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUpOrLeave}
            className="flex-1 w-full h-[360px] bg-[#05080f]/40 border border-slate-900/60 rounded-2xl relative overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
          >
            {/* Grid background decor */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a12_1px,transparent_1px),linear-gradient(to_bottom,#0f172a12_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            {/* 3D Render Canvas */}
            <svg
              viewBox="0 0 440 360"
              className="w-full h-full max-w-[440px] max-h-[360px]"
            >
              {/* Floor grid lines */}
              <g stroke="rgba(148, 163, 184, 0.05)" strokeWidth="1">
                {projectedFloorLines.map((line) => (
                  <line
                    key={line.id}
                    x1={line.x1}
                    y1={line.y1}
                    x2={line.x2}
                    y2={line.y2}
                  />
                ))}
              </g>

              {/* 3D Coordinate Axes */}
              {axes.map((axis, idx) => {
                const originProj = projectPoint({ x: 0, y: 0, z: 0 });
                const axisProj = projectPoint({
                  x: axis.x * (idx === 0 ? 1 : 0),
                  y: axis.y * (idx === 1 ? 1 : 0),
                  z: axis.z * (idx === 2 ? 1 : 0),
                });

                return (
                  <g key={axis.label}>
                    {/* Axis Line */}
                    <line
                      x1={originProj.screenX}
                      y1={originProj.screenY}
                      x2={axisProj.screenX}
                      y2={axisProj.screenY}
                      stroke={axis.color}
                      strokeWidth="1.5"
                      strokeDasharray={idx === 2 ? "4 2" : undefined}
                      opacity="0.65"
                    />
                    {/* Axis Label */}
                    <text
                      x={axisProj.screenX + (idx === 0 ? 5 : -5)}
                      y={axisProj.screenY + (idx === 1 ? -6 : 10)}
                      fill="#94a3b8"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                      fontWeight="600"
                      textAnchor={
                        idx === 0 ? "start" : idx === 1 ? "middle" : "end"
                      }
                      opacity="0.8"
                    >
                      {axis.label}
                    </text>
                  </g>
                );
              })}

              {/* Origin Point indicator */}
              {(() => {
                const origin = projectPoint({ x: 0, y: 0, z: 0 });
                return (
                  <circle
                    cx={origin.screenX}
                    cy={origin.screenY}
                    r="3.5"
                    fill="#475569"
                    opacity="0.4"
                  />
                );
              })()}

              {/* Data Points (Rendered back-to-front with depth) */}
              <g>
                {projectedPoints.map((p) => {
                  const cluster = clusters.find((c) => c.id === p.clusterId);
                  const isHovered = hoveredPoint?.id === p.id;
                  const radius = isHovered
                    ? 8.5
                    : p.clusterId === 3
                    ? 5.5
                    : 4.5;

                  // Calculate opacity based on filter
                  let opacity = 0.85;
                  if (p.isFiltered) {
                    opacity = 0.12;
                  } else if (hoveredPoint && !isHovered) {
                    opacity = 0.4;
                  }

                  return (
                    <g key={p.id}>
                      {/* Interactive Trigger (transparent larger circle for easy touch/mouse trigger) */}
                      <circle
                        cx={p.screenX}
                        cy={p.screenY}
                        r="12"
                        fill="transparent"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredPoint(p)}
                        onMouseLeave={() => setHoveredPoint(null)}
                      />

                      {/* Node halo/shadow glow on hover */}
                      {isHovered && (
                        <circle
                          cx={p.screenX}
                          cy={p.screenY}
                          r={radius + 4}
                          fill={cluster?.color}
                          opacity="0.25"
                        />
                      )}

                      {/* Actual Data Node */}
                      <circle
                        cx={p.screenX}
                        cy={p.screenY}
                        r={radius}
                        fill={cluster?.color}
                        stroke="#090d16"
                        strokeWidth={isHovered ? 2 : 1}
                        opacity={opacity}
                        style={{
                          transition: "r 0.15s ease-out, opacity 0.2s ease",
                        }}
                      />
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Float HUD Information */}
            <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-800/80 pointer-events-none text-[10px] font-mono text-slate-400 space-y-0.5">
              <span className="text-[#E8C5A0] font-bold block mb-0.5">
                MATRIX STATUS: ENGINE ACTIVE
              </span>
              <span>Total Points: {points.length} nodes (Sub-sampled)</span>
            </div>

            {/* Rotate Indicator Overlay */}
            <div className="absolute top-3 right-3 flex gap-1 items-center bg-slate-900/60 px-2 py-1 rounded-md text-[10px] text-slate-400 font-mono pointer-events-none">
              <span>
                Yaw: {(rotationAngle.yaw * (180 / Math.PI)).toFixed(0)}°
              </span>
              <span className="text-slate-600">•</span>
              <span>
                Pitch: {(rotationAngle.pitch * (180 / Math.PI)).toFixed(0)}°
              </span>
            </div>

            {/* Floating Tooltip inside container */}
            <AnimatePresence>
              {hoveredPoint && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="absolute p-4 rounded-xl glass-panel border border-slate-800/80 shadow-xl max-w-xs pointer-events-none z-30"
                  style={{
                    left: `${Math.min(
                      75,
                      Math.max(
                        5,
                        (projectPoint(hoveredPoint).screenX / 440) * 100,
                      ),
                    )}%`,
                    top: `${Math.min(
                      65,
                      Math.max(
                        5,
                        (projectPoint(hoveredPoint).screenY / 360) * 100,
                      ),
                    )}%`,
                  }}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-100 font-display">
                        {hoveredPoint.label}
                      </span>
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{
                          backgroundColor: clusters.find(
                            (c) => c.id === hoveredPoint.clusterId,
                          )?.color,
                        }}
                      />
                    </div>

                    <div className="border-t border-slate-800/60 pt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[10px] font-mono">
                      <span className="text-slate-500">Segment:</span>
                      <span className="text-slate-200 font-semibold text-right">
                        {clusters
                          .find((c) => c.id === hoveredPoint.clusterId)
                          ?.name.split(" (")[1]
                          .replace(")", "")}
                      </span>

                      <span className="text-slate-500">Avg Spend:</span>
                      <span className="text-slate-200 font-bold text-right text-rose-300">
                        ${hoveredPoint.rawSpend}
                      </span>

                      <span className="text-slate-500">Purchases:</span>
                      <span className="text-slate-200 font-bold text-right">
                        {hoveredPoint.rawFrequency} orders
                      </span>

                      <span className="text-slate-500">Recency:</span>
                      <span className="text-slate-200 text-right">
                        {hoveredPoint.rawRecency} days ago
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick cluster color legend */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-800/40 pt-4 mt-2">
            {clusters.map((cluster) => (
              <button
                key={cluster.id}
                onClick={() =>
                  setActiveClusterFilter(
                    activeClusterFilter === cluster.id ? null : cluster.id,
                  )
                }
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl border text-left transition-all duration-200 ${
                  activeClusterFilter === cluster.id
                    ? "bg-slate-900 border-slate-700 shadow-sm"
                    : "bg-slate-950/20 border-transparent hover:bg-slate-900/30"
                }`}
              >
                <div
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: cluster.color }}
                />
                <div className="truncate">
                  <span className="text-[10px] font-semibold text-slate-300 block truncate leading-none">
                    {cluster.name.split(" (")[1].replace(")", "")}
                  </span>
                  <span className="text-[9px] font-mono text-slate-500">
                    K-means profile
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Customer Profiles Data Table (5 columns) */}
        <div className="xl:col-span-5 flex flex-col justify-between space-y-6">
          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-200 tracking-wide font-display">
                    Converged Cluster Profiles
                  </h4>
                  <p className="text-xs text-slate-500 font-mono">
                    Statistical cluster averages
                  </p>
                </div>
                {activeClusterFilter !== null && (
                  <button
                    onClick={() => setActiveClusterFilter(null)}
                    className="text-[10px] text-rose-400 hover:text-rose-300 font-mono border border-rose-500/20 px-2 py-0.5 rounded-md bg-rose-500/5 hover:bg-rose-500/10 transition-colors"
                  >
                    Reset Filter
                  </button>
                )}
              </div>

              {/* Clusters List / Sleek Data Cards */}
              <div className="space-y-3.5">
                {clusters.map((cluster) => {
                  const isSelected = activeClusterFilter === cluster.id;
                  const totalUsers = 17415;
                  const ratio = (
                    (cluster.userCount / totalUsers) *
                    100
                  ).toFixed(1);

                  return (
                    <div
                      key={cluster.id}
                      onClick={() =>
                        setActiveClusterFilter(
                          activeClusterFilter === cluster.id
                            ? null
                            : cluster.id,
                        )
                      }
                      className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                        isSelected
                          ? "bg-slate-900/80 border-[#E8C5A0]/60 shadow-lg"
                          : "bg-slate-950/20 border-slate-800/40 hover:bg-slate-900/30 hover:border-slate-800/90"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2.5">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-3 h-3 rounded-full shrink-0"
                            style={{ backgroundColor: cluster.color }}
                          />
                          <h5 className="text-xs font-bold text-slate-100 font-display">
                            {cluster.name}
                          </h5>
                        </div>
                        <span
                          className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border shrink-0 ${cluster.badgeClass}`}
                        >
                          {cluster.userCount} Users ({ratio}%)
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                        {cluster.description}
                      </p>

                      <div className="grid grid-cols-2 gap-4 border-t border-slate-800/40 pt-2.5 text-[10px] font-mono">
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                          <span className="text-slate-500">Avg Spend:</span>
                          <span className="text-rose-300 font-bold ml-1">
                            ${cluster.avgSpend}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 justify-end">
                          <Activity className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          <span className="text-slate-500">Last Seen:</span>
                          <span className="text-slate-300 font-bold ml-1">
                            {cluster.lastSeenDays} days
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-800/30 text-[11px] text-slate-500 leading-relaxed font-mono flex items-start gap-1.5">
              <Info className="w-4 h-4 text-slate-400 shrink-0" />
              <span>
                <strong>How to read:</strong> Click cluster rows to isolate
                customer distribution points within the 3D scatter plot. Points
                are mapped on raw Euclidean distance vectors across RFM
                variables.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
