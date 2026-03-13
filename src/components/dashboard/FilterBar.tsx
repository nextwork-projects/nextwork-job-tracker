"use client";

import { Search } from "lucide-react";
import { ApplicationStatus } from "@/types";

const allStatuses: {
  value: ApplicationStatus;
  activeClass: string;
  inactiveClass: string;
}[] = [
  { value: "QUEUED", activeClass: "bg-zinc-300 text-zinc-700 border-zinc-400", inactiveClass: "border-zinc-300 text-zinc-500 hover:bg-zinc-100" },
  { value: "APPLIED", activeClass: "bg-blue-600 text-white border-blue-600", inactiveClass: "border-blue-300 text-blue-600 hover:bg-blue-50" },
  { value: "ASSESSMENT", activeClass: "bg-purple-600 text-white border-purple-600", inactiveClass: "border-purple-300 text-purple-600 hover:bg-purple-50" },
  { value: "INTERVIEW_SET", activeClass: "bg-[#FF4F00] text-white border-[#FF4F00]", inactiveClass: "border-orange-300 text-[#FF4F00] hover:bg-orange-50" },
  { value: "OFFERED", activeClass: "bg-emerald-500 text-white border-emerald-500", inactiveClass: "border-emerald-300 text-emerald-600 hover:bg-emerald-50" },
  { value: "REJECTED", activeClass: "bg-red-600 text-white border-red-600", inactiveClass: "border-red-300 text-red-600 hover:bg-red-50" },
  { value: "GHOSTED", activeClass: "bg-zinc-400 text-white border-zinc-400", inactiveClass: "border-zinc-300 text-zinc-400 hover:bg-zinc-50" },
];

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: ApplicationStatus | null;
  onStatusFilterChange: (status: ApplicationStatus | null) => void;
}

export default function FilterBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
}: Props) {
  return (
    <div className="mb-8 space-y-4">
      {/* Search */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="SEARCH COMPANY OR ROLE..."
          className="w-full border-4 border-black pl-12 pr-4 py-3 font-bold uppercase tracking-tight placeholder:text-black/20 focus:outline-none focus:border-[#FF4F00] mono text-xs"
        />
      </div>

      {/* Status pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onStatusFilterChange(null)}
          className={`px-4 py-2 mono text-[10px] font-bold uppercase tracking-widest border-2 border-black transition-colors ${
            statusFilter === null
              ? "bg-black text-white"
              : "bg-white text-black hover:bg-black/5"
          }`}
        >
          ALL
        </button>
        {allStatuses.map((s) => (
          <button
            key={s.value}
            onClick={() =>
              onStatusFilterChange(statusFilter === s.value ? null : s.value)
            }
            className={`px-4 py-2 mono text-[10px] font-bold uppercase tracking-widest border-2 transition-colors ${
              statusFilter === s.value
                ? s.activeClass
                : s.inactiveClass
            }`}
          >
            {s.value}
          </button>
        ))}
      </div>
    </div>
  );
}
