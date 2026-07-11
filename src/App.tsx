/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MetricCards from "./components/MetricCards";
import OverviewSection from "./components/OverviewSection";
import KMeansSection from "./components/KMeansSection";
import AprioriSection from "./components/AprioriSection";
import SettingsSection from "./components/SettingsSection";

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [minLift, setMinLift] = useState(1.5);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Map active tab ID to visual label
  const getTabLabel = (tab: string) => {
    switch (tab) {
      case "overview":
        return "Executive Overview";
      case "segmentation":
        return "K-Means Customer Segmentation";
      case "cross-sell":
        return "Apriori Cross-Sell Recommendation Rules";
      case "settings":
        return "ML Hyperparameters & Pipeline Setup";
      default:
        return "Analytics Dashboard";
    }
  };

  return (
    <div
      className="flex bg-[#0A0A0B] min-h-screen text-slate-100 overflow-x-hidden relative"
      id="retail-ai-dashboard"
    >
      {/* 1. Desktop Sidebar (Hidden on mobile) */}
      <div className="hidden md:block">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          minLift={minLift}
          setMinLift={setMinLift}
        />
      </div>

      {/* 2. Mobile Sidebar Overlay Menu (Framer Motion Drawer) */}
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSidebarOpen(false)}
              className="fixed inset-0 bg-[#020408] z-50 md:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 25 }}
              className="fixed top-0 bottom-0 left-0 w-[280px] z-50 md:hidden shadow-2xl"
            >
              <div className="absolute top-5 right-5 z-50">
                <button
                  onClick={() => setIsMobileSidebarOpen(false)}
                  className="p-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <Sidebar
                activeTab={activeTab}
                setActiveTab={(tab) => {
                  setActiveTab(tab);
                  setIsMobileSidebarOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                minLift={minLift}
                setMinLift={setMinLift}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 3. Main Display Canvas */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* Mobile Header bar (Provides drawer open trigger on small screens) */}
        <div className="md:hidden h-16 px-4 bg-[#0A0A0B]/90 backdrop-blur-md border-b border-slate-800/40 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-display font-bold text-sm text-slate-100 bg-gradient-to-r from-rose-400 via-pink-400 to-violet-500 bg-clip-text text-transparent">
              RetailAI
            </span>
          </div>
          <div className="text-[10px] bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-full font-mono text-rose-300">
            ML Engine v4.1
          </div>
        </div>

        {/* Global Desktop Header */}
        <Header activeTabLabel={getTabLabel(activeTab)} />

        {/* Inner Content Area */}
        <main className="flex-1 p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Executive metrics - Rendered dynamically or on top of pages. 
              Let's render it on Overview and Segmentation for high-level context! */}
          {(activeTab === "overview" || activeTab === "segmentation") && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-500 uppercase font-mono tracking-wider">
                  Live Executive Summary Metrics
                </h3>
                <div className="w-20 h-px bg-slate-800" />
              </div>
              <MetricCards />
            </div>
          )}

          {/* Staggered Sliding Tab Views */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="w-full"
            >
              {activeTab === "overview" && (
                <OverviewSection
                  setActiveTab={setActiveTab}
                  minLift={minLift}
                />
              )}
              {activeTab === "segmentation" && <KMeansSection />}
              {activeTab === "cross-sell" && (
                <AprioriSection minLift={minLift} />
              )}
              {activeTab === "settings" && <SettingsSection />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="py-6 px-8 bg-[#070a11] border-t border-slate-900/40 text-center text-[11px] text-slate-600 font-mono flex flex-col sm:flex-row items-center justify-between gap-4 max-w-7xl mx-auto w-full">
          <span>
            © 2026 Muhammad Amirul Husni. Developed for CSC649 Final Project,
            Universiti Teknologi MARA.
          </span>{" "}
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400 cursor-pointer">
              Security Protocol TLS 1.3
            </span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">
              Pipeline Status: Optimal
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
