"use client";

import { useState } from "react";

interface Props {
  onSubmit: (name: string) => void;
}

export default function SetupModal({ onSubmit }: Props) {
  const [name, setName] = useState("");

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
      <div className="bg-white border-4 border-black brutalist-shadow p-8 w-full max-w-md">
        <h2 className="text-3xl font-black uppercase tracking-tight mb-2">
          IDENTIFY<span className="text-[#FF4F00]">_</span>YOURSELF
        </h2>
        <p className="mono text-xs font-bold uppercase opacity-40 mb-8">
          // ENTER_YOUR_NAME_TO_INITIALIZE
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (name.trim()) onSubmit(name.trim());
          }}
        >
          <label className="mono text-xs font-bold uppercase opacity-50 block mb-2">
            FULL_NAME
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="JOHN DOE"
            autoFocus
            className="w-full border-4 border-black p-4 text-xl font-black uppercase tracking-tight placeholder:text-black/20 focus:outline-none focus:border-[#FF4F00] mono"
          />
          <button
            type="submit"
            disabled={!name.trim()}
            className="mt-6 w-full px-6 py-4 bg-black text-white mono text-sm font-bold uppercase tracking-widest brutalist-shadow hover:bg-[#FF4F00] transition-colors disabled:opacity-30 disabled:hover:bg-black"
          >
            INITIALIZE_TRACKER
          </button>
        </form>
      </div>
    </div>
  );
}
