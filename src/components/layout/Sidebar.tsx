"use client";

import { LayoutDashboard, Archive, CalendarDays, Settings, Pencil } from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "DASHBOARD", active: true },
  { icon: Archive, label: "ARCHIVE", active: false },
  { icon: CalendarDays, label: "INTERVIEWS", active: false },
  { icon: Settings, label: "CONFIGURE", active: false },
];

interface Props {
  studentName: string;
  onEditName: () => void;
}

export default function Sidebar({ studentName, onEditName }: Props) {
  return (
    <aside className="w-full lg:w-72 bg-black text-white p-6 lg:p-8 lg:min-h-screen flex flex-col">
      {/* Logo */}
      <div className="mb-12">
        <h1 className="text-2xl font-black uppercase tracking-tighter">
          TRACKER<span className="text-[#FF4F00]">/</span>
        </h1>
        <p className="mono text-[10px] font-bold uppercase opacity-40 mt-1">
          // SYS_V2.4
        </p>
      </div>

      {/* Student name */}
      {studentName && (
        <div className="mb-8 pb-6 border-b border-white/10">
          <p className="mono text-[10px] font-bold uppercase opacity-40 mb-1">
            OPERATOR
          </p>
          <button
            onClick={onEditName}
            className="flex items-center gap-2 text-sm font-black uppercase tracking-tight hover:text-[#FF4F00] transition-colors group"
          >
            {studentName}
            <Pencil size={12} className="opacity-0 group-hover:opacity-100" />
          </button>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex flex-row lg:flex-col gap-2 flex-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-4 px-4 py-3 text-left mono text-xs font-bold uppercase tracking-widest transition-all w-full ${
              item.active
                ? "bg-[#FF4F00] text-white"
                : "hover:bg-white/10 text-white/60 hover:text-white"
            }`}
          >
            <item.icon size={18} strokeWidth={2.5} />
            <span className="hidden lg:inline">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="hidden lg:block mt-auto pt-8 border-t border-white/10">
        <p className="mono text-[10px] font-bold uppercase opacity-30">
          // BUILT_RAW
        </p>
        <p className="mono text-[10px] font-bold uppercase opacity-30 mt-1">
          // NO_FRAMEWORKS
        </p>
      </div>
    </aside>
  );
}
