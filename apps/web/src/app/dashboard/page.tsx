"use client";

import { MainLayout } from "@/components/Layout/MainLayout";
import { FileExplorer } from "@/components/Sidebar/FileExplorer";
import { CodeEditor } from "@/components/Editor/CodeEditor";
import { Terminal } from "@/components/Terminal/Terminal";
import { AIAssistant } from "@/components/AI/AIAssistant";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("Editor.tsx");

  return (
    <MainLayout>
      <div className="flex h-full">
        {/* Left: Explorer */}
        <FileExplorer />

        {/* Center: Editor & Terminal */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Tabs */}
          <div className="flex bg-cyber-black/80 border-b border-white/5">
            {["Editor.tsx", "Terminal.tsx", "App.tsx"].map((tab) => (
              <div
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-[11px] font-mono border-r border-white/5 cursor-pointer transition-colors ${
                  activeTab === tab
                    ? "bg-cyber-blue/10 text-cyber-blue border-b border-b-cyber-blue"
                    : "text-white/40 hover:bg-white/5"
                }`}
              >
                {tab}
              </div>
            ))}
          </div>

          {/* Workspace Area */}
          <div className="flex-1 flex flex-col p-4 gap-4 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 min-h-0"
            >
              <CodeEditor />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="h-1/3 min-h-[150px]"
            >
              <Terminal />
            </motion.div>
          </div>
        </div>

        {/* Right: AI Assistant */}
        <AIAssistant />
      </div>
    </MainLayout>
  );
}
