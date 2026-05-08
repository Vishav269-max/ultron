"use client";

import { ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Files,
  Terminal as TerminalIcon,
  Settings,
  Cpu,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Globe,
  Database,
  Cloud
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Files, label: "Explorer", href: "/explorer" },
    { icon: Cpu, label: "AI Agents", href: "/agents" },
    { icon: MessageSquare, label: "AI Assistant", href: "/chat" },
    { icon: TerminalIcon, label: "Terminal", href: "/terminal" },
    { icon: Database, label: "Database", href: "/db" },
    { icon: Globe, label: "Deployment", href: "/deploy" },
    { icon: Cloud, label: "Cloud Sync", href: "/cloud" },
    { icon: Settings, label: "Settings", href: "/settings" },
  ];

  return (
    <div className="flex h-screen w-full bg-cyber-black text-foreground overflow-hidden font-sans">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarCollapsed ? "64px" : "240px" }}
        className="glass-panel border-r border-white/5 flex flex-col z-20"
      >
        <div className="p-4 flex items-center justify-between">
          <AnimatePresence mode="wait">
            {!isSidebarCollapsed && (
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-bold text-xl neon-text-blue tracking-tighter"
              >
                ULTRON AI
              </motion.h1>
            )}
          </AnimatePresence>
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-1 hover:bg-white/5 rounded-md transition-colors"
          >
            {isSidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-2">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 p-2 hover:bg-cyber-blue/10 rounded-lg cursor-pointer transition-all group"
            >
              <item.icon size={20} className="group-hover:text-cyber-blue transition-colors shrink-0" />
              {!isSidebarCollapsed && (
                <span className="text-sm font-medium group-hover:text-cyber-blue transition-colors truncate">
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyber-blue to-cyber-pink animate-pulse" />
            {!isSidebarCollapsed && (
              <div className="text-xs">
                <p className="font-bold">USER_01</p>
                <p className="text-white/50">PRO PLAN</p>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top Bar */}
        <header className="h-14 border-b border-white/5 flex items-center justify-between px-6 glass-panel z-10">
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-cyber-green flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-cyber-green" /> SYSTEM: ONLINE
            </span>
            <span className="text-white/30">|</span>
            <span className="text-cyber-blue">PROJECT: ULTRON_CORE</span>
          </div>
          <div className="flex gap-4">
            <div className="px-3 py-1 bg-white/5 rounded-md text-[10px] font-mono text-white/50 border border-white/10">
              MEM: 1.2GB / 16GB
            </div>
            <div className="px-3 py-1 bg-white/5 rounded-md text-[10px] font-mono text-white/50 border border-white/10">
              CPU: 12%
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto bg-[radial-gradient(circle_at_50%_50%,_rgba(0,243,255,0.03),_transparent)]">
          {children}
        </div>

        {/* Status Bar */}
        <footer className="h-6 bg-cyber-blue/10 border-t border-cyber-blue/20 flex items-center px-4 justify-between text-[10px] font-mono text-cyber-blue/70">
          <div className="flex gap-4">
            <span>READY</span>
            <span>UTF-8</span>
            <span>TypeScript JSX</span>
          </div>
          <div className="flex gap-4">
            <span>Line 42, Col 12</span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-pulse" /> AI AGENT ACTIVE
            </span>
          </div>
        </footer>
      </main>
    </div>
  );
}
