/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Users, Receipt, Crown, TrendingUp, ArrowUpRight } from "lucide-react";

interface Metric {
  id: string;
  title: string;
  value: string;
  subtext: string;
  trend: string;
  trendUp: boolean;
  icon: React.ComponentType<any>;
  gradient: string; // Tailwind gradient classes
  borderGlow: string; // Glow styling
}

export default function MetricCards() {
  const metrics: Metric[] = [
    {
      id: "total-customers",
      title: "Total Customers",
      value: "17,415",
      subtext: "Active in past 12 months",
      trend: "+12.4%",
      trendUp: true,
      icon: Users,
      gradient: "from-[#FFD1A9]/10 to-[#E8C5A0]/20",
      borderGlow: "hover:border-[#E8C5A0]/30",
    },
    {
      id: "total-transactions",
      title: "Total Transactions",
      value: "25,728",
      subtext: "Cart purchases processed",
      trend: "+8.7%",
      trendUp: true,
      icon: Receipt,
      gradient: "from-pink-500/10 to-rose-500/20",
      borderGlow: "hover:border-rose-500/30",
    },
    {
      id: "vip-spend",
      title: "VIP Average Spend",
      value: "$2,637",
      subtext: "Highest percentile bracket",
      trend: "+15.2%",
      trendUp: true,
      icon: Crown,
      gradient: "from-amber-400/10 to-violet-600/20",
      borderGlow: "hover:border-violet-500/30",
    },
    {
      id: "strongest-lift",
      title: "Strongest Rule Lift",
      value: "2.06",
      subtext: "Market Basket confidence booster",
      trend: "Optimal",
      trendUp: true,
      icon: TrendingUp,
      gradient: "from-cyan-500/10 to-blue-600/20",
      borderGlow: "hover:border-cyan-500/30",
    },
  ];

  // Container variants for staggered child animation
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 260,
        damping: 20,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <motion.div
            key={metric.id}
            variants={itemVariants}
            className={`glass-panel p-6 rounded-3xl relative overflow-hidden group flex flex-col justify-between h-[155px] ${metric.borderGlow} glass-panel-hover`}
            id={`metric-card-${metric.id}`}
          >
            {/* Soft decorative background glow */}
            <div
              className={`absolute -right-10 -bottom-10 w-28 h-28 rounded-full bg-gradient-to-tr ${metric.gradient} blur-2xl opacity-40 group-hover:opacity-75 transition-opacity duration-300 pointer-events-none`}
            />

            {/* Header part */}
            <div className="flex items-start justify-between">
              <span className="text-xs font-semibold font-display text-slate-400 tracking-wide uppercase">
                {metric.title}
              </span>
              <div
                className={`p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-300 group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>

            {/* Bottom Content (Value + Subtext) */}
            <div className="space-y-1.5 z-10">
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl font-extrabold tracking-tight font-display text-slate-100">
                  {metric.value}
                </span>
                <span className="text-[10px] font-bold font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" />
                  {metric.trend}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-mono tracking-wide truncate">
                {metric.subtext}
              </p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
