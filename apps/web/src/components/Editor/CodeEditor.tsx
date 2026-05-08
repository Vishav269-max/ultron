"use client";

import Editor from "@monaco-editor/react";
import { useEffect, useState } from "react";

interface CodeEditorProps {
  code?: string;
  language?: string;
  onChange?: (value: string | undefined) => void;
}

export function CodeEditor({
  code = "// Start vibe coding with ULTRON...",
  language = "typescript",
  onChange
}: CodeEditorProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-full bg-cyber-black" />;

  return (
    <div className="w-full h-full border border-white/5 rounded-lg overflow-hidden">
      <Editor
        height="100%"
        defaultLanguage={language}
        defaultValue={code}
        theme="vs-dark"
        onChange={onChange}
        options={{
          minimap: { enabled: true },
          fontSize: 14,
          fontFamily: "'JetBrains Mono', monospace",
          lineNumbers: "on",
          roundedSelection: true,
          scrollBeyondLastLine: false,
          readOnly: false,
          automaticLayout: true,
          padding: { top: 16 },
        }}
        onMount={(editor, monaco) => {
          monaco.editor.defineTheme('ultron-theme', {
            base: 'vs-dark',
            inherit: true,
            rules: [
              { token: 'comment', foreground: '6272a4', fontStyle: 'italic' },
              { token: 'keyword', foreground: 'ff79c6' },
              { token: 'string', foreground: 'f1fa8c' },
            ],
            colors: {
              'editor.background': '#050505',
              'editor.foreground': '#f8f8f2',
              'editorLineNumber.foreground': '#44475a',
              'editorLineNumber.activeForeground': '#00f3ff',
              'editor.selectionBackground': '#44475a',
              'editorCursor.foreground': '#00f3ff',
            }
          });
          monaco.editor.setTheme('ultron-theme');
        }}
      />
    </div>
  );
}
