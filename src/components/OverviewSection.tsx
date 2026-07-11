/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  Users,
  ShoppingBag,
  CheckCircle,
  Activity,
  ArrowRight,
  TrendingUp,
  Sliders,
  DollarSign,
  Heart,
} from "lucide-react";

interface OverviewSectionProps {
  setActiveTab: (tab: string) => void;
  minLift: number;
}

export default function OverviewSection({
  setActiveTab,
  minLift,
}: OverviewSectionProps) {
  // Mini summaries for KMeans
  const clustersSummary = [
    {
      name: "Cluster 3 (VIPs)",
      count: 648,
      ratio: 3.7,
      color: "#E0A96D",
      avgSpend: "$2,637",
    },
    {
      name: "Cluster 2 (Loyal Champions)",
      count: 1812,
      ratio: 10.4,
      color: "#10B981",
      avgSpend: "$668",
    },
    {
      name: "Cluster 1 (Recent Buyers)",
      count: 9246,
      ratio: 53.1,
      color: "#60A5FA",
      avgSpend: "$249",
    },
    {
      name: "Cluster 0 (Churned)",
      count: 5709,
      ratio: 32.8,
      color: "#EF4444",
      avgSpend: "$226",
    },
  ];

  // Pipeline checklist
  const pipelineSteps = [
    {
      title: "Cosmetics Transaction Data Ingestion",
      desc: "Loaded 25,728 raw receipts.",
      status: "Completed",
    },
    {
      title: "K-Means Vector Convergence",
      desc: "RFM clusters resolved at K=4 inside 18 epochs.",
      status: "Optimal",
    },
    {
      title: "Apriori Association Mapping",
      desc: "Resolved rule metrics at lift value > 1.50.",
      status: "Verified",
    },
    {
      title: "Local CSV Data Pipeline",
      desc: "Apriori & K-Means results successfully routed to React frontend.",
      status: "Operational",
    },
  ];

  return (
    <div className="space-y-8" id="section-overview">
      {/* Hero Welcome banner */}
      <div className="relative rounded-3xl p-8 overflow-hidden glass-panel border border-slate-800/60">
        {/* Soft elegant gradient mesh */}
        <div className="absolute top-0 right-0 w-[450px] h-[350px] bg-gradient-to-bl from-rose-500/10 via-violet-600/10 to-transparent blur-3xl pointer-events-none -z-10" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-slate-900/40 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-rose-500/10 to-violet-600/10 border border-rose-500/20">
            <Sparkles className="w-4 h-4 text-rose-400" />
            <span className="text-xs font-semibold bg-gradient-to-r from-rose-400 to-violet-300 bg-clip-text text-transparent font-mono">
              RETAIL INTELLIGENCE PLATFORM
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display bg-gradient-to-r from-slate-50 via-[#E8C5A0] to-rose-300 bg-clip-text text-transparent">
            Analysing Purchasing Patterns in Cosmetic Retail Using Apriori and
            K-Means Clustering Dashboard
          </h1>

          <p className="text-sm md:text-base text-slate-400 leading-relaxed max-w-2xl">
            Welcome to the enterprise analytics command center. This platform
            leverages raw client purchase transaction logs to generate
            high-performing cluster groups and item association pairings for
            targeted storefront campaigns.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => setActiveTab("segmentation")}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-violet-600 text-white font-display font-semibold text-xs shadow-lg shadow-pink-500/5 hover:opacity-90 transition-opacity flex items-center gap-1.5"
            >
              Analyze Segments <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab("cross-sell")}
              className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-slate-100 font-display font-semibold text-xs hover:bg-slate-800 transition-colors flex items-center gap-1.5"
            >
              View Cross-Sell Rules <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main content summaries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Customer Segmentation Mini summary (6 cols) */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
                  <Users className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-200 tracking-wide font-display">
                  Segmentation Core Profiles
                </h3>
              </div>
              <button
                onClick={() => setActiveTab("segmentation")}
                className="text-[11px] text-[#E8C5A0] hover:underline font-mono"
              >
                Inspect 3D Matrix
              </button>
            </div>

            {/* Distribution bars */}
            <div className="space-y-4 mt-2">
              {clustersSummary.map((c) => (
                <div key={c.name} className="space-y-1.5">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-300 font-semibold">
                      {c.name}
                    </span>
                    <span className="text-slate-400 font-mono">
                      {c.count} users{" "}
                      <span className="text-[#E8C5A0] font-bold">
                        ({c.avgSpend})
                      </span>
                    </span>
                  </div>
                  {/* Progress bar representing ratio */}
                  <div className="w-full h-1.5 bg-slate-950/60 rounded-full overflow-hidden border border-slate-900">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${c.ratio}%`, backgroundColor: c.color }}
                    />
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                    <span>Cluster share</span>
                    <span>{c.ratio}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-slate-500 mt-6 leading-relaxed border-t border-slate-800/40 pt-4 font-mono">
            <strong>Active Target Recommendation:</strong> Cluster 3 (VIPs)
            shows high average spend of $2,637 but requires immediate
            re-engagement campaigns due to an average recency score of 390 days
            dormant.
          </p>
        </div>

        {/* Association Engine & Pipeline Health (6 cols) */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-400">
                  <Activity className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-slate-200 tracking-wide font-display">
                  Machine Learning Pipeline Checklist
                </h3>
              </div>
              <button
                onClick={() => setActiveTab("settings")}
                className="text-[11px] text-slate-400 hover:text-slate-200 font-mono flex items-center gap-1"
              >
                Config
              </button>
            </div>

            {/* Pipeline steps checklists */}
            <div className="space-y-3.5 mt-2">
              {pipelineSteps.map((step) => (
                <div
                  key={step.title}
                  className="flex items-start gap-3 bg-slate-950/20 p-3 rounded-2xl border border-slate-800/30"
                >
                  <div className="p-1 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0 border border-emerald-500/15">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-200 truncate font-display">
                        {step.title}
                      </h4>
                      <span className="text-[9px] font-mono font-bold bg-emerald-500/10 text-emerald-400 px-1.5 py-0.2 rounded border border-emerald-500/15 shrink-0">
                        {step.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800/40 text-[11px] text-slate-500 font-mono flex items-center gap-1">
            <Sliders className="w-3.5 h-3.5 text-[#E8C5A0]" />
            <span>
              Association rules filter active with minimum lift threshold set at{" "}
              <strong>{minLift.toFixed(2)}</strong>.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
