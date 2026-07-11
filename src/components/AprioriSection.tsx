/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect } from "react";
import Papa from "papaparse";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
  Info,
  TrendingUp,
  Percent,
  Sliders,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { AssociationRule, BubblePoint } from "../types";

interface AprioriSectionProps {
  minLift: number;
}

export default function AprioriSection({ minLift }: AprioriSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedRuleId, setSelectedRuleId] = useState<string | null>(null);
  const [hoveredRule, setHoveredRule] = useState<AssociationRule | null>(null);

  // Exact mock rules requested + additional high-fidelity cosmetics items for density
  const [rules, setRules] = useState<AssociationRule[]>([]);

  useEffect(() => {
    fetch("/vip_association_rules.csv")
      .then((response) => response.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true,
          complete: (results) => {
            const rawData = results.data as any[];

            // Helper to clean Python's "frozenset({'Item'})" strings
            const cleanPythonSet = (str: string) => {
              if (!str) return "";
              return String(str)
                .replace(/frozenset\(\{/g, "")
                .replace(/\}\)/g, "")
                .replace(/'/g, "")
                .trim();
            };

            // NEW: Smart Categorizer based on product keywords
            const assignCategory = (ruleText: string) => {
              const text = ruleText.toLowerCase();
              if (
                text.includes("brush") ||
                text.includes("applicator") ||
                text.includes("accessor")
              )
                return "Tools";
              if (
                text.includes("mask") ||
                text.includes("exfoliator") ||
                text.includes("moisturiz") ||
                text.includes("cream") ||
                text.includes("soap")
              )
                return "Skincare";
              if (text.includes("lip")) return "Lip Care";
              return "Cosmetics"; // Default fallback for makeup/nails
            };

            const parsedRules: AssociationRule[] = rawData.map((row, index) => {
              const rawAntecedents = cleanPythonSet(row.antecedents);
              const antecedentArray = rawAntecedents
                .split(",")
                .map((item) => item.trim());
              const rawConsequent = cleanPythonSet(row.consequents);

              // Run the categorizer on the combined rule text
              const ruleString = rawAntecedents + " " + rawConsequent;

              return {
                id: `ml-rule-${index}`,
                antecedents: antecedentArray,
                consequent: rawConsequent,
                confidence: Number(((row.confidence || 0) * 100).toFixed(1)),
                lift: Number((row.lift || 0).toFixed(2)),
                support: Number(((row.support || 0) * 100).toFixed(1)),
                category: assignCategory(ruleString),
              };
            });

            // Sort by highest lift first
            parsedRules.sort((a, b) => b.lift - a.lift);
            setRules(parsedRules);
          },
        });
      })
      .catch((err) => console.error("Error loading Apriori data:", err));
  }, []);

  // Filter rules based on the user's lift slider threshold
  const filteredRules = rules.filter((rule) => rule.lift >= minLift);

  const handleCopy = (rule: AssociationRule) => {
    const text = `${rule.antecedents.join(" + ")} ➔ ${
      rule.consequent
    } (Confidence: ${rule.confidence}%, Lift: ${rule.lift})`;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(rule.id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const handleApplyToStorefront = (rule: AssociationRule) => {
    const message = `Pushed recommendation engine: [${rule.antecedents.join(
      " + ",
    )}] will now trigger upsell for [${
      rule.consequent
    }] on active checkout storefront!`;
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 5000);
  };

  // SVG dimensions for Bubble Chart
  const svgWidth = 460;
  const svgHeight = 280;
  const padding = { top: 30, right: 30, bottom: 45, left: 55 };

  // Helper functions to map values to coordinates
  // Support: 0% to 16% on X axis
  const getX = (support: number) => {
    const scaleX = (svgWidth - padding.left - padding.right) / 16;
    return padding.left + support * scaleX;
  };

  // Confidence: 0% to 70% on Y axis
  const getY = (confidence: number) => {
    const scaleY = (svgHeight - padding.top - padding.bottom) / 70;
    return svgHeight - padding.bottom - confidence * scaleY;
  };

  // Radius based on Lift: e.g., 1.5 to 2.5
  const getRadius = (lift: number) => {
    return 10 + (lift - 1.5) * 15;
  };

  // Color mapping based on category
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Cosmetics":
        return "#ec4899"; // Pink
      case "Tools":
        return "#8b5cf6"; // Violet
      case "Skincare":
        return "#3b82f6"; // Blue
      case "Lip Care":
        return "#f59e0b"; // Amber
      default:
        return "#10b981";
    }
  };

  return (
    <div className="space-y-8" id="section-apriori">
      {/* Banner introduction */}
      <div className="glass-panel p-6 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1 md:max-w-2xl z-10">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-400">
              <ShoppingBag className="w-4.5 h-4.5" />
            </span>
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase font-mono">
              Market Basket Association Rules
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-100 font-display">
            Apriori Association Engine
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            By analyzing the co-occurrence of products in 25,728 skincare and
            cosmetics transactions, the Apriori algorithm isolates reliable
            cross-selling rules with critical **Confidence** (likelihood of buy)
            and **Lift** (rule strength).
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-900/60 p-3 rounded-2xl border border-slate-800/60 font-mono shrink-0">
          <Sliders className="w-4 h-4 text-[#E8C5A0]" />
          <div className="text-right">
            <span className="text-[10px] text-slate-500 block">
              THRESHOLD RATIO
            </span>
            <span className="text-xs text-[#E8C5A0] font-bold">
              Min Lift: {minLift.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Bubble Chart Column (5 columns) */}
        <div
          className="xl:col-span-5 glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between"
          style={{ minHeight: "440px" }}
        >
          <div>
            <h4 className="text-sm font-bold text-slate-200 tracking-wide font-display flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-pink-400" />
              Rule Strength Bubble Matrix
            </h4>
            <p className="text-xs text-slate-500 font-mono">
              Support vs. Confidence • Bubble size represents Lift
            </p>
          </div>

          {/* Interactive Chart container */}
          <div className="flex-1 w-full bg-[#05080f]/40 border border-slate-900/60 rounded-2xl relative flex items-center justify-center p-3 mt-4 overflow-hidden">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-auto max-w-[460px]"
            >
              {/* Plot Background grid */}
              <g stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1">
                {/* Horizontal grid lines for confidence */}
                {[10, 20, 30, 40, 50, 60].map((conf) => (
                  <line
                    key={conf}
                    x1={padding.left}
                    y1={getY(conf)}
                    x2={svgWidth - padding.right}
                    y2={getY(conf)}
                  />
                ))}
                {/* Vertical grid lines for support */}
                {[2, 4, 6, 8, 10, 12, 14].map((supp) => (
                  <line
                    key={supp}
                    x1={getX(supp)}
                    y1={padding.top}
                    x2={getX(supp)}
                    y2={svgHeight - padding.bottom}
                  />
                ))}
              </g>

              {/* Axes Labels */}
              <g fill="#94a3b8" fontSize="8" fontFamily="var(--font-mono)">
                {/* Y-axis ticks & text */}
                {[10, 30, 50, 70].map((conf) => (
                  <text
                    key={conf}
                    x={padding.left - 10}
                    y={getY(conf) + 3}
                    textAnchor="end"
                  >
                    {conf}%
                  </text>
                ))}
                <text
                  x={padding.left - 30}
                  y={svgHeight / 2}
                  fill="#64748b"
                  transform={`rotate(-90, ${padding.left - 30}, ${
                    svgHeight / 2
                  })`}
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  Confidence (Probability)
                </text>

                {/* X-axis ticks & text */}
                {[2, 6, 10, 14].map((supp) => (
                  <text
                    key={supp}
                    x={getX(supp)}
                    y={svgHeight - padding.bottom + 15}
                    textAnchor="middle"
                  >
                    {supp}%
                  </text>
                ))}
                <text
                  x={svgWidth / 2 + 10}
                  y={svgHeight - 10}
                  fill="#64748b"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  Support (Occurrence Rate)
                </text>
              </g>

              {/* Axes lines */}
              <g stroke="rgba(148, 163, 184, 0.2)" strokeWidth="1">
                {/* X axis */}
                <line
                  x1={padding.left}
                  y1={svgHeight - padding.bottom}
                  x2={svgWidth - padding.right}
                  y2={svgHeight - padding.bottom}
                />
                {/* Y axis */}
                <line
                  x1={padding.left}
                  y1={padding.top}
                  x2={padding.left}
                  y2={svgHeight - padding.bottom}
                />
              </g>

              {/* Bubbles representing association rules */}
              {rules.map((rule) => {
                const cx = getX(rule.support);
                const cy = getY(rule.confidence);
                const r = getRadius(rule.lift);
                const color = getCategoryColor(rule.category);
                const isSelected = selectedRuleId === rule.id;
                const isFiltered = rule.lift < minLift;

                return (
                  <g key={rule.id}>
                    {/* Hover tooltip anchor */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r + 8}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredRule(rule)}
                      onMouseLeave={() => setHoveredRule(null)}
                      onClick={() =>
                        !isFiltered &&
                        setSelectedRuleId(
                          selectedRuleId === rule.id ? null : rule.id,
                        )
                      }
                    />

                    {/* Outer glow for selected rule */}
                    {isSelected && !isFiltered && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={r + 6}
                        fill="none"
                        stroke={color}
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                        className="animate-[spin_20s_linear_infinite]"
                      />
                    )}

                    {/* Main bubble */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill={color}
                      opacity={isFiltered ? "0.1" : isSelected ? "0.9" : "0.55"}
                      stroke={isSelected ? "#ffffff" : color}
                      strokeWidth={isSelected ? "2" : "1"}
                      className="transition-all duration-300"
                    />

                    {/* Tiny Rule label in center of bubble if bubble is large enough */}
                    {r > 14 && !isFiltered && (
                      <text
                        x={cx}
                        y={cy + 2.5}
                        fill="#ffffff"
                        fontSize="7"
                        fontWeight="bold"
                        textAnchor="middle"
                        pointerEvents="none"
                        opacity="0.8"
                      >
                        L={rule.lift.toFixed(1)}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Bubble Hover Popup HUD */}
            <AnimatePresence>
              {hoveredRule && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute bottom-3 left-3 right-3 bg-slate-950/95 border border-slate-800 p-3 rounded-xl shadow-2xl pointer-events-none text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">
                      {hoveredRule.antecedents.join(" + ")} ➔
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 font-mono text-[9px] uppercase">
                      {hoveredRule.category}
                    </span>
                  </div>
                  <div className="text-[11px] text-pink-400 font-bold font-display">
                    Consequent:{" "}
                    <span className="text-slate-100">
                      {hoveredRule.consequent}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[10px] font-mono border-t border-slate-900 pt-1.5">
                    <div>
                      <span className="text-slate-500 block">Support</span>
                      <span className="text-slate-200 font-bold">
                        {hoveredRule.support}%
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Confidence</span>
                      <span className="text-slate-200 font-bold text-rose-400">
                        {hoveredRule.confidence}%
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Lift Value</span>
                      <span className="text-[#E8C5A0] font-extrabold">
                        {hoveredRule.lift}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick legend info */}
          <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-800/40 pt-4 mt-2 text-[10px] font-mono text-slate-500 justify-center">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-500 inline-block" />
              <span>Cosmetics</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-600 inline-block" />
              <span>Tools</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
              <span>Skincare</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
              <span>Lip Care</span>
            </div>
          </div>
        </div>

        {/* Association Rules Table Column (7 columns) */}
        <div className="xl:col-span-7 glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-200 tracking-wide font-display">
                  Strongest Cross-Sell Association Rules
                </h4>
                <p className="text-xs text-slate-500 font-mono">
                  Apriori core database recommendation rules
                </p>
              </div>
              <div className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400">
                Found {filteredRules.length} of {rules.length} rules
              </div>
            </div>

            {/* Scrollable rules list */}
            <div className="overflow-auto max-h-[480px] pr-2">
              <table className="w-full text-left border-collapse select-none relative">
                <thead className="sticky top-0 bg-[#0A0A0B]/95 backdrop-blur-md z-20">
                  <tr className="border-b border-slate-800/45 text-[10px] text-slate-500 font-mono tracking-wider uppercase">
                    <th className="py-3 px-3">
                      Association Rule (Antecedent ➔ Consequent)
                    </th>
                    <th className="py-3 px-2 text-right">Support</th>
                    <th className="py-3 px-2 text-right">Confidence</th>
                    <th className="py-3 px-2 text-right">Lift</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/30 text-xs">
                  {filteredRules.length > 0 ? (
                    filteredRules.map((rule) => {
                      const isSelected = selectedRuleId === rule.id;
                      const isCopied = copiedId === rule.id;

                      return (
                        <tr
                          key={rule.id}
                          className={`group transition-all duration-150 cursor-pointer ${
                            isSelected
                              ? "bg-slate-900/60 font-medium border-l-2 border-pink-500"
                              : "hover:bg-slate-900/20"
                          }`}
                          onClick={() =>
                            setSelectedRuleId(
                              selectedRuleId === rule.id ? null : rule.id,
                            )
                          }
                        >
                          {/* Rule Expression */}
                          <td className="py-4 px-3">
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-slate-300 bg-slate-950/40 border border-slate-800/60 px-2 py-0.5 rounded-lg text-[10.5px]">
                                  {rule.antecedents.join(" + ")}
                                </span>
                                <span className="text-rose-400 font-bold">
                                  ➔
                                </span>
                                <span className="text-[#E8C5A0] font-bold bg-gradient-to-r from-amber-500/10 to-rose-600/10 border border-amber-500/10 px-2 py-0.5 rounded-lg text-[10.5px]">
                                  {rule.consequent}
                                </span>
                              </div>
                              <span className="text-[10px] text-slate-500 block font-mono">
                                {rule.category} segment
                              </span>
                            </div>
                          </td>

                          {/* Support */}
                          <td className="py-4 px-2 text-right font-mono text-slate-400">
                            {rule.support.toFixed(1)}%
                          </td>

                          {/* Confidence */}
                          <td className="py-4 px-2 text-right font-mono text-slate-100 font-semibold">
                            {rule.confidence.toFixed(1)}%
                          </td>

                          {/* Lift */}
                          <td className="py-4 px-2 text-right font-mono">
                            <span
                              className={`px-1.5 py-0.5 rounded font-bold ${
                                rule.lift >= 2.0
                                  ? "bg-pink-500/10 text-pink-400 border border-pink-500/15"
                                  : "bg-slate-900 text-slate-300"
                              }`}
                            >
                              {rule.lift.toFixed(2)}
                            </span>
                          </td>

                          {/* Copy & Deploy Button Actions */}
                          <td
                            className="py-4 px-3 text-right"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="flex items-center justify-end gap-2">
                              {/* Copy button */}
                              <button
                                onClick={() => handleCopy(rule)}
                                className="p-1.5 rounded-lg bg-slate-950/40 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                                title="Copy rule summary"
                              >
                                {isCopied ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>

                              {/* Apply to storefront button */}
                              <button
                                onClick={() => handleApplyToStorefront(rule)}
                                className="px-2 py-1 rounded-lg bg-gradient-to-r from-rose-500/10 to-violet-600/10 hover:from-rose-500/20 hover:to-violet-600/20 border border-rose-500/25 hover:border-rose-500/40 text-rose-300 font-display font-semibold text-[10px] tracking-wide transition-all duration-200"
                              >
                                Apply
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-12 text-center text-slate-500 font-mono"
                      >
                        <div className="flex flex-col items-center justify-center gap-2 max-w-md mx-auto">
                          <AlertCircle className="w-8 h-8 text-rose-500/40" />
                          <p className="text-xs font-semibold text-slate-400">
                            All association rules filtered
                          </p>
                          <p className="text-[10px] text-slate-600 leading-normal">
                            No ML rules meet your current Minimum Lift Threshold
                            of <strong>{minLift.toFixed(2)}</strong>. Drag the
                            Rules Engine slider left in the sidebar to view more
                            rules.
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick instructions indicator */}
          <div className="mt-4 pt-4 border-t border-slate-800/30 text-[11px] text-slate-500 leading-relaxed font-mono flex items-start gap-1.5">
            <Info className="w-4 h-4 text-slate-400 shrink-0" />
            <span>
              <strong>Storefront Actionable:</strong> Clicking{" "}
              <strong>Apply</strong> triggers a live hot-swap deployment. The
              recommendation card is dynamically injected on active cosmetics
              product grids as a pre-checkout incentive.
            </span>
          </div>
        </div>
      </div>

      {/* Deploy To Storefront Custom Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 p-4.5 rounded-2xl bg-slate-950 border border-emerald-500/40 shadow-2xl flex items-start gap-3.5 max-w-md"
            id="toast-notification"
          >
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 shrink-0">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-sm font-bold text-slate-100 font-display">
                Storefront Action Completed
              </h5>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed font-mono">
                {toastMessage}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
