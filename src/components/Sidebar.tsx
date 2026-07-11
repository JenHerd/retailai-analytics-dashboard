/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Sliders, 
  Percent,
  Compass
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  minLift: number;
  setMinLift: (lift: number) => void;
}

export default function Sidebar({ activeTab, setActiveTab, minLift, setMinLift }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'segmentation', label: 'Segmentation', icon: Users, subtitle: 'K-Means Clustering' },
    { id: 'cross-sell', label: 'Cross-Sell Rules', icon: ShoppingBag, subtitle: 'Apriori Analysis' },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <motion.div
      id="dashboard-sidebar"
      animate={{ width: isCollapsed ? '80px' : '280px' }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="h-screen bg-[#0F0F12] border-r border-slate-800/60 flex flex-col justify-between sticky top-0 z-40 select-none shrink-0"
    >
      {/* Top Header & Brand */}
      <div>
        <div className="p-5 flex items-center justify-between border-b border-slate-800/40 h-20">
          <AnimatePresence mode="wait">
            {!isCollapsed ? (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex items-center gap-2.5 font-display"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-500 via-pink-500 to-violet-600 flex items-center justify-center shadow-lg shadow-pink-500/10">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-slate-100 via-[#E8C5A0] to-rose-400 bg-clip-text text-transparent">
                    RetailAI
                  </h1>
                  <p className="text-[10px] text-slate-500 font-mono">ENTERPRISE ML v4.1</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mx-auto"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 via-pink-500 to-violet-600 flex items-center justify-center cursor-pointer shadow-md" onClick={() => setIsCollapsed(false)}>
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!isCollapsed && (
            <button
              onClick={() => setIsCollapsed(true)}
              className="p-1.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-slate-100 transition-colors"
              title="Collapse sidebar"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5 mt-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-gradient-to-r from-slate-900/80 to-slate-900/20 text-slate-100 border-l-2 border-rose-500 shadow-md shadow-pink-500/2'
                    : 'text-slate-400 hover:bg-slate-900/30 hover:text-slate-200'
                }`}
              >
                <div className={`p-1.5 rounded-lg transition-colors duration-200 ${
                  isActive 
                    ? 'bg-gradient-to-br from-pink-500/20 to-violet-600/10 text-pink-400' 
                    : 'bg-transparent text-slate-400 group-hover:text-slate-200'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                
                {!isCollapsed && (
                  <div className="text-left flex-1">
                    <p className="text-sm font-medium tracking-wide">{item.label}</p>
                    {item.subtitle && (
                      <p className="text-[10px] text-slate-500 font-mono font-medium truncate">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                )}

                {/* Collapsed Tooltip */}
                {isCollapsed && (
                  <div className="absolute left-20 bg-slate-950 text-slate-200 text-xs px-2.5 py-1.5 rounded-md opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-200 whitespace-nowrap shadow-lg border border-slate-800 z-50">
                    {item.label} {item.subtitle ? `(${item.subtitle})` : ''}
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Collapsible Interactive Filter (Minimum Lift Threshold Slider) */}
      <div className="p-4 border-t border-slate-800/40">
        <AnimatePresence>
          {!isCollapsed ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4 bg-slate-950/40 p-4 rounded-2xl border border-slate-800/40"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Sliders className="w-4 h-4 text-rose-400" />
                  <span className="text-xs font-semibold font-display">Rules Engine</span>
                </div>
                <div className="px-2 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/20 text-[10px] text-rose-300 font-mono">
                  Active
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Min Lift Threshold</span>
                  <span className="text-[#E8C5A0] font-mono font-bold">{minLift.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="2.5"
                  step="0.05"
                  value={minLift}
                  onChange={(e) => setMinLift(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>1.00 (Relaxed)</span>
                  <span>2.50 (Strict)</span>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 leading-relaxed bg-slate-900/40 p-2 rounded-lg border border-slate-800/30">
                Filters Apriori Market Basket rules dynamically based on their relative strength (Lift value).
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <button 
                onClick={() => setIsCollapsed(false)}
                className="w-10 h-10 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center text-rose-400 hover:text-rose-300 hover:bg-slate-900 transition-colors group relative"
                title="Rules Engine Settings"
              >
                <Sliders className="w-4 h-4" />
                <div className="absolute left-14 bg-slate-950 text-[#E8C5A0] text-xs px-2.5 py-1.5 rounded-md opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-200 whitespace-nowrap shadow-lg border border-slate-800 z-50">
                  Min Lift: {minLift.toFixed(2)}
                </div>
              </button>
              
              <button
                onClick={() => setIsCollapsed(false)}
                className="p-1.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-slate-100 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
