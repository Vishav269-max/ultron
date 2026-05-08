"use client";

import { useState } from "react";
import { Send, Sparkles, User, Bot, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I am ULTRON. How can I help you build today?" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", content: input } as Message];
    setMessages(newMessages);
    setInput("");

    // Mock AI Response
    setTimeout(() => {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: "I'm processing your request to refactor the workspace. Applying cyberpunk aesthetics and optimizing performance..."
        },
      ]);
    }, 1000);
  };

  return (
    <div className="h-full flex flex-col bg-cyber-black/50 border-l border-white/5 w-80 overflow-hidden">
      <div className="p-3 flex items-center gap-2 border-b border-white/5">
        <Sparkles size={16} className="text-cyber-pink" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">AI Assistant</span>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={cn(
              "flex gap-3 max-w-[90%]",
              msg.role === "user" ? "ml-auto flex-row-reverse" : ""
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
              msg.role === "user" ? "bg-cyber-blue/20 border border-cyber-blue/30" : "bg-cyber-pink/20 border border-cyber-pink/30"
            )}>
              {msg.role === "user" ? <User size={14} className="text-cyber-blue" /> : <Bot size={14} className="text-cyber-pink" />}
            </div>
            <div className={cn(
              "p-3 rounded-xl text-xs leading-relaxed",
              msg.role === "user" ? "bg-cyber-blue/10 text-white/90 border border-cyber-blue/20" : "bg-cyber-pink/10 text-white/90 border border-cyber-pink/20"
            )}>
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-white/5">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask ULTRON..."
            className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-3 pr-10 text-xs focus:outline-none focus:border-cyber-blue/50 transition-colors"
          />
          <button
            onClick={handleSend}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 hover:text-cyber-blue transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
        <div className="mt-3 flex gap-2">
          <div className="px-2 py-1 bg-cyber-blue/10 border border-cyber-blue/20 rounded text-[9px] text-cyber-blue flex items-center gap-1 cursor-pointer hover:bg-cyber-blue/20">
            <Zap size={10} /> REFACTOR
          </div>
          <div className="px-2 py-1 bg-cyber-pink/10 border border-cyber-pink/20 rounded text-[9px] text-cyber-pink flex items-center gap-1 cursor-pointer hover:bg-cyber-pink/20">
            <Sparkles size={10} /> EXPLAIN
          </div>
        </div>
      </div>
    </div>
  );
}
