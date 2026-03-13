"use client";

import { Pencil } from "lucide-react";

interface Props {
  studentName: string;
  onEditName: () => void;
}

export default function TopBar({ studentName, onEditName }: Props) {
  return (
    <header className="w-full bg-black text-white px-6 py-4 flex items-center justify-between">
      <h1 className="text-2xl font-black uppercase tracking-tighter">
        TRACKER<span className="text-[#FF4F00]">/</span>
      </h1>

      {studentName && (
        <button
          onClick={onEditName}
          className="flex items-center gap-2 mono text-xs font-bold uppercase tracking-tight hover:text-[#FF4F00] transition-colors group"
        >
          {studentName}
          <Pencil size={12} className="opacity-0 group-hover:opacity-100" />
        </button>
      )}
    </header>
  );
}
