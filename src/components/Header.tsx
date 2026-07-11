/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Bell, Search, Calendar, ShieldCheck, Sun, Moon } from "lucide-react";

interface HeaderProps {
  userEmail?: string;
  activeTabLabel: string;
}

export default function Header({
  userEmail = "betatester1234@gmail.com",
  activeTabLabel,
}: HeaderProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = time.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const formattedTime = time.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return (
    <header className="h-20 bg-[#0A0A0B]/80 backdrop-blur-md border-b border-slate-800/40 px-8 flex items-center justify-between sticky top-0 z-30">
      {/* Left section: Breadcrumb / Active view */}
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-6 bg-gradient-to-b from-rose-500 to-violet-600 rounded-full" />
        <div>
          <span className="text-xs text-slate-500 font-mono tracking-wider uppercase">
            Analytics Engine
          </span>
          <h2 className="text-lg font-bold tracking-tight text-slate-100 font-display">
            {activeTabLabel}
          </h2>
        </div>
      </div>

      {/* Right section: Search, System Date, Clock & Profile */}
      <div className="flex items-center gap-6">
        {/* ML Status Pill */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-mono">
          <ShieldCheck className="w-4 h-4" />
          <span>Models Loaded & Optimal</span>
        </div>

        {/* Date / Time */}
        <div className="hidden md:flex items-center gap-3 text-slate-400 border-r border-slate-800/60 pr-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-rose-400" />
            <span className="text-xs font-medium font-mono">
              {formattedDate}
            </span>
          </div>
          <div className="text-xs text-[#E8C5A0] font-mono font-bold tracking-wider bg-slate-900/60 px-2.5 py-1 rounded-lg border border-slate-800/40 shadow-sm">
            {formattedTime}
          </div>
        </div>

        {/* System Notifications */}
        <button className="relative p-2 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-slate-100 transition-colors">
          <Bell className="w-4.5 h-4.5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3.5 pl-2 border-l border-slate-800/20">
          <div className="text-right hidden sm:block">
            <h4 className="text-xs font-semibold text-slate-200">
              Admin Panel
            </h4>
            <p
              className="text-[10px] text-slate-500 font-mono"
              title={userEmail}
            >
              {userEmail.length > 20
                ? `${userEmail.substring(0, 18)}...`
                : userEmail}
            </p>
          </div>
          <div className="relative group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#E8C5A0] via-rose-500 to-violet-600 p-[1.5px] shadow-md shadow-violet-500/5">
              <div className="w-full h-full bg-[#0A0A0B] rounded-[10px] flex items-center justify-center overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
                  alt="Profile"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Simple Hover state ring */}
            <div className="absolute -inset-0.5 bg-gradient-to-tr from-pink-500 to-violet-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition duration-300 -z-10" />
          </div>
        </div>
      </div>
    </header>
  );
}
