"use client";

import { Folder, File, ChevronDown, ChevronRight, Plus, Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface FileItem {
  name: string;
  type: "file" | "folder";
  isOpen?: boolean;
  children?: FileItem[];
}

export function FileExplorer() {
  const [files] = useState<FileItem[]>([
    {
      name: "src",
      type: "folder",
      isOpen: true,
      children: [
        {
          name: "components",
          type: "folder",
          children: [
            { name: "Editor.tsx", type: "file" },
            { name: "Terminal.tsx", type: "file" },
          ],
        },
        { name: "App.tsx", type: "file" },
        { name: "index.ts", type: "file" },
      ],
    },
    { name: "package.json", type: "file" },
    { name: "tsconfig.json", type: "file" },
    { name: "README.md", type: "file" },
  ]);

  return (
    <div className="h-full flex flex-col bg-cyber-black/50 border-r border-white/5 w-60 overflow-hidden">
      <div className="p-3 flex items-center justify-between border-b border-white/5">
        <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Explorer</span>
        <div className="flex gap-2 text-white/40">
          <Plus size={14} className="hover:text-cyber-blue cursor-pointer" />
          <Search size={14} className="hover:text-cyber-blue cursor-pointer" />
        </div>
      </div>
      <div className="flex-1 overflow-auto py-2">
        <div className="px-2">
          {files.map((file) => (
            <FileRow key={file.name} item={file} depth={0} />
          ))}
        </div>
      </div>
    </div>
  );
}

function FileRow({ item, depth }: { item: FileItem; depth: number }) {
  const [isOpen, setIsOpen] = useState(item.isOpen || false);

  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-2 py-1 px-2 rounded-md hover:bg-white/5 cursor-pointer text-sm transition-colors",
          depth > 0 && "ml-4"
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        {item.type === "folder" ? (
          <>
            {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            <Folder size={14} className="text-cyber-blue" />
          </>
        ) : (
          <>
            <div className="w-3.5" />
            <File size={14} className="text-white/60" />
          </>
        )}
        <span className={cn(item.type === "folder" ? "text-white/80" : "text-white/60")}>
          {item.name}
        </span>
      </div>
      {item.type === "folder" && isOpen && item.children && (
        <div>
          {item.children.map((child) => (
            <FileRow key={child.name} item={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
