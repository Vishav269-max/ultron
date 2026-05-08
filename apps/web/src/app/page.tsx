"use client";

import { motion } from "framer-motion";
import { NeonButton } from "@/components/ui/NeonButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import {
  Cpu,
  Zap,
  Shield,
  Smartphone,
  Globe,
  Sparkles,
  ChevronRight,
  Terminal,
  Layers,
  Code
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-cyber-black overflow-x-hidden selection:bg-cyber-blue selection:text-cyber-black">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyber-blue/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyber-pink/10 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-cyber-blue to-cyber-pink rounded-lg flex items-center justify-center font-bold text-xl text-white shadow-[0_0_20px_rgba(0,243,255,0.5)]">
            U
          </div>
          <span className="font-bold text-xl tracking-tighter neon-text-blue">ULTRON AI STUDIO</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-mono text-white/60">
          <Link href="#" className="hover:text-cyber-blue transition-colors">FEATURES</Link>
          <Link href="#" className="hover:text-cyber-blue transition-colors">MODELS</Link>
          <Link href="#" className="hover:text-cyber-blue transition-colors">AGENTS</Link>
          <Link href="#" className="hover:text-cyber-blue transition-colors">DOCS</Link>
        </div>
        <Link href="/dashboard">
          <NeonButton variant="blue">LAUNCH IDE</NeonButton>
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-cyber-blue/30 mb-8">
            <Sparkles size={14} className="text-cyber-blue animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-cyber-blue uppercase">Next-Gen Autonomous IDE</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8">
            VIBE CODE THE <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyber-blue via-white to-cyber-pink animate-gradient-x">
              FUTURE OF APPS.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-mono mb-12">
            The world’s most advanced AI-powered coding editor. Build, deploy, and scale full-stack applications with the speed of thought.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard">
              <NeonButton variant="blue" className="px-12 py-4 text-lg">
                GET STARTED FREE
              </NeonButton>
            </Link>
            <NeonButton variant="pink" glow={false} className="px-12 py-4 text-lg bg-white/5 border-white/10 text-white hover:text-cyber-pink">
              WATCH DEMO
            </NeonButton>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Cpu,
              title: "Multi-Model AI",
              desc: "Seamlessly switch between GPT-4o, Claude 3.5, Gemini Pro, and local LLMs.",
              variant: "blue" as const
            },
            {
              icon: Layers,
              title: "Autonomous Agents",
              desc: "Specialized AI agents for UI design, backend logic, and DevOps automation.",
              variant: "pink" as const
            },
            {
              icon: Smartphone,
              title: "Mobile Native",
              desc: "Build and preview Android/iOS apps directly from your browser with cloud build.",
              variant: "yellow" as const
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="p-8 text-left h-full group hover:border-cyber-blue/50 transition-all duration-500" variant={feature.variant}>
                <div className={cn(
                  "w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-transform group-hover:scale-110",
                  feature.variant === "blue" ? "bg-cyber-blue/10 text-cyber-blue" :
                  feature.variant === "pink" ? "bg-cyber-pink/10 text-cyber-pink" :
                  "bg-cyber-yellow/10 text-cyber-yellow"
                )}>
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{feature.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-cyber-blue to-cyber-pink rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000" />
          <GlassCard className="relative overflow-hidden border-white/5 aspect-video bg-cyber-gray">
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                   <div className="w-16 h-16 rounded-full bg-cyber-blue/20 flex items-center justify-center animate-pulse">
                      <Code className="text-cyber-blue" size={32} />
                   </div>
                   <span className="font-mono text-xs text-white/30 uppercase tracking-[0.3em]">System Interface Preview</span>
                </div>
             </div>
             {/* Decorative IDE UI */}
             <div className="absolute top-0 left-0 w-full h-8 bg-white/5 flex items-center px-4 gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
             </div>
          </GlassCard>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-white/30 text-xs font-mono">
            &copy; 2025 ULTRON AI STUDIO. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-8 text-white/30 text-xs font-mono uppercase tracking-widest">
            <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
            <Link href="#" className="hover:text-white transition-colors">GitHub</Link>
            <Link href="#" className="hover:text-white transition-colors">Discord</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
