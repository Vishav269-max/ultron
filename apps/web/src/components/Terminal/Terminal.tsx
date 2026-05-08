"use client";

import { useEffect, useRef } from "react";
import { Terminal as XTerm } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";

export function Terminal() {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<XTerm | null>(null);

  useEffect(() => {
    if (!terminalRef.current || xtermRef.current) return;

    const term = new XTerm({
      cursorBlink: true,
      theme: {
        background: "#050505",
        foreground: "#00ff41", // Classic terminal green
        cursor: "#00f3ff",
        selectionBackground: "rgba(0, 243, 255, 0.3)",
      },
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 13,
      allowTransparency: true,
    });

    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);

    term.open(terminalRef.current);
    fitAddon.fit();

    term.writeln("\x1b[1;34mULTRON AI STUDIO\x1b[0m v1.0.0");
    term.writeln("System initializing...");
    term.writeln("\x1b[32m✔\x1b[0m AI Agent connected");
    term.writeln("\x1b[32m✔\x1b[0m Localhost server ready");
    term.writeln("");
    term.write("\x1b[1;36muser@ultron\x1b[0m:\x1b[1;34m~/project\x1b[0m$ ");

    term.onData((data) => {
      const code = data.charCodeAt(0);
      if (code === 13) { // Enter
        term.write("\r\n\x1b[1;36muser@ultron\x1b[0m:\x1b[1;34m~/project\x1b[0m$ ");
      } else if (code < 32) {
        // Control characters
      } else {
        term.write(data);
      }
    });

    xtermRef.current = term;

    const handleResize = () => {
      fitAddon.fit();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      term.dispose();
      xtermRef.current = null;
    };
  }, []);

  return (
    <div className="w-full h-full bg-cyber-black p-2 border border-white/5 rounded-lg overflow-hidden">
      <div ref={terminalRef} className="w-full h-full" />
    </div>
  );
}
