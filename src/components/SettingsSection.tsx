/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Settings,
  Cpu,
  RefreshCw,
  Save,
  ExternalLink,
  ShieldCheck,
  Database,
  CloudLightning,
  Sparkles,
} from "lucide-react";

export default function SettingsSection() {
  const [isSyncing, setIsSyncing] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // State for ML hyperparameters
  const [kClusters, setKClusters] = useState(4);
  const [distanceMetric, setDistanceMetric] = useState("Euclidean");
  const [minSupport, setMinSupport] = useState(2.0); // Matches your Python Apriori 0.02 threshold!
  const [minConfidence, setMinConfidence] = useState(30);
  const [syncEndpoint, setSyncEndpoint] = useState(
    "localhost:3000/vip_association_rules.csv",
  );

  const handleSyncNow = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
    }, 2000);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 3000);
  };

  return (
    <div className="space-y-8" id="section-settings">
      {/* Banner */}
      <div className="glass-panel p-6 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1 md:max-w-2xl z-10">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-slate-500/10 border border-slate-500/20 text-slate-400">
              <Settings className="w-4.5 h-4.5" />
            </span>
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase font-mono">
              Dashboard & Pipeline Configuration
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-100 font-display">
            Hyperparameters & Integration Settings
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Configure the unsupervised learning pipeline metrics, connection
            keys for e-commerce storefront webhooks, and default filtering
            parameters.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSaveSettings}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        {/* ML Hyperparameters Left Column (7 columns) */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <h4 className="text-sm font-bold text-slate-200 tracking-wide font-display flex items-center gap-2">
              <Cpu className="w-4.5 h-4.5 text-rose-400" />
              Machine Learning Model Pipeline Settings
            </h4>

            {/* K-Means clustering hyperparams */}
            <div className="space-y-4 border-t border-slate-800/40 pt-4">
              <span className="text-[10px] font-bold text-slate-500 font-mono uppercase tracking-wider block">
                K-Means Clustering Hyperparameters
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 font-medium flex justify-between">
                    <span>Number of Clusters (K)</span>
                    <span className="text-[#E8C5A0] font-mono font-bold">
                      {kClusters}
                    </span>
                  </label>
                  <input
                    type="range"
                    min="2"
                    max="8"
                    value={kClusters}
                    onChange={(e) => setKClusters(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
                  />
                  <span className="text-[9px] text-slate-500 font-mono block">
                    Optimal elbow point resolved at K=4
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 font-medium">
                    Distance Metric
                  </label>
                  <select
                    value={distanceMetric}
                    onChange={(e) => setDistanceMetric(e.target.value)}
                    className="w-full text-xs bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-rose-500/40"
                  >
                    <option value="Euclidean">
                      Euclidean Distance (Standard)
                    </option>
                    <option value="Manhattan">Manhattan Distance</option>
                    <option value="Cosine">Cosine Similarity</option>
                  </select>
                  <span className="text-[9px] text-slate-500 font-mono block">
                    Evaluates multi-dimensional RFM vectors
                  </span>
                </div>
              </div>
            </div>

            {/* Apriori parameters */}
            <div className="space-y-4 border-t border-slate-800/40 pt-4">
              <span className="text-[10px] font-bold text-slate-500 font-mono uppercase tracking-wider block">
                Apriori Market Basket Parameters
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 font-medium flex justify-between">
                    <span>Minimum Support (%)</span>
                    <span className="text-pink-400 font-mono font-bold">
                      {minSupport}%
                    </span>
                  </label>
                  <input
                    type="range"
                    min="1.0"
                    max="15.0"
                    step="0.5"
                    value={minSupport}
                    onChange={(e) => setMinSupport(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 font-medium flex justify-between">
                    <span>Minimum Confidence (%)</span>
                    <span className="text-violet-400 font-mono font-bold">
                      {minConfidence}%
                    </span>
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="75"
                    step="5"
                    value={minConfidence}
                    onChange={(e) => setMinConfidence(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800/40 pt-6 mt-6">
            <span className="text-[11px] text-slate-500 font-mono">
              Note: Changing core parameters triggers automatic pipeline
              recalculations.
            </span>
            <button
              type="submit"
              className="px-4 py-2 bg-gradient-to-r from-rose-500 via-pink-500 to-violet-600 hover:opacity-90 rounded-xl font-display font-bold text-xs text-white shadow-lg flex items-center gap-1.5 transition-all duration-200"
            >
              <Save className="w-4 h-4" />
              Save Pipeline Changes
            </button>
          </div>
        </div>

        {/* Storefront Integration Right Column (5 columns) */}
        <div className="lg:col-span-5 glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <h4 className="text-sm font-bold text-slate-200 tracking-wide font-display flex items-center gap-2">
              <Database className="w-4.5 h-4.5 text-violet-400" />
              Data Pipeline Integrations
            </h4>

            <div className="space-y-4 border-t border-slate-800/40 pt-4">
              <span className="text-[10px] font-bold text-slate-500 font-mono uppercase tracking-wider block">
                Backend Data Source Endpoint
              </span>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 font-medium">
                    Platform Connector
                  </label>
                  <select
                    className="w-full text-xs bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none"
                    defaultValue="csv"
                  >
                    <option value="csv">Local CSV Engine (PapaParse)</option>
                    <option value="mysql">MySQL Database Extract</option>
                    <option value="python">Python Pandas Export</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-slate-300 font-medium">
                    Production Endpoint
                  </label>
                  <input
                    type="text"
                    value={syncEndpoint}
                    onChange={(e) => setSyncEndpoint(e.target.value)}
                    className="w-full text-xs bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-rose-500/40 font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Sync status metrics card inside Settings */}
            <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/40 space-y-3">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-400">Sync Status</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Optimal
                </span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-400">Last Synced</span>
                <span className="text-slate-300">Today, 11:42 AM</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-400">Total Items Transferred</span>
                <span className="text-slate-300">42 recommendation sets</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800/40 pt-4">
            <button
              type="button"
              onClick={handleSyncNow}
              disabled={isSyncing}
              className={`w-full py-2.5 rounded-xl border font-display font-semibold text-xs tracking-wide flex items-center justify-center gap-1.5 transition-all duration-200 ${
                isSyncing
                  ? "bg-slate-900 border-slate-800 text-slate-500 cursor-not-allowed"
                  : "bg-slate-950/40 hover:bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-slate-100"
              }`}
            >
              <RefreshCw
                className={`w-4 h-4 ${isSyncing ? "animate-spin" : ""}`}
              />
              {isSyncing ? "Synchronizing Data..." : "Sync Local Data Now"}
            </button>
          </div>
        </div>
      </form>

      {/* Floating saved confirmation toast */}
      <AnimatePresence>
        {isSaved && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-6 right-6 p-4 bg-emerald-500/15 border border-emerald-500/30 rounded-2xl text-xs text-emerald-400 font-mono font-bold flex items-center gap-2 shadow-2xl z-50"
          >
            <ShieldCheck className="w-4 h-4" /> Pipeline configurations compiled
            and saved successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
