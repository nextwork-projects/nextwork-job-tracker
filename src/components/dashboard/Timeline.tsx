"use client";

import { useState } from "react";
import { PlusCircle, X, Trash2 } from "lucide-react";
import { TimelineEvent } from "@/types";

interface Props {
  events: TimelineEvent[];
  onAddEvent: (event: TimelineEvent) => void;
  onDeleteEvent: (id: string) => void;
}

export default function Timeline({ events, onAddEvent, onDeleteEvent }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [date, setDate] = useState("");
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    onAddEvent({
      id: crypto.randomUUID(),
      date: date.toUpperCase() || "TBD",
      title: title.trim().toUpperCase(),
      detail: detail.trim().toUpperCase() || "",
    });

    setDate("");
    setTitle("");
    setDetail("");
    setShowForm(false);
  }

  return (
    <aside>
      <h3 className="text-3xl font-black uppercase tracking-tight mb-8">
        NEXT_PHASE
      </h3>
      <div className="space-y-6">
        {events.length === 0 && !showForm && (
          <p className="mono text-xs opacity-30 uppercase">
            NO_EVENTS_SCHEDULED
          </p>
        )}

        {events.map((event, i) => (
          <div
            key={event.id}
            className="relative pl-8 border-l-4 border-black pb-8 group"
          >
            <div
              className={`absolute -left-[14px] top-0 w-6 h-6 border-4 border-black brutalist-shadow-sm ${
                i === 0
                  ? "bg-[#FF4F00] group-hover:scale-125"
                  : "bg-white group-hover:bg-black"
              } transition-all`}
            />
            <div className="flex items-start justify-between">
              <div>
                <p className="mono text-[10px] font-bold uppercase opacity-40">
                  {event.date}
                </p>
                <h4 className="text-xl font-black uppercase mt-1">
                  {event.title}
                </h4>
                {event.detail && (
                  <p className="text-sm font-medium italic">{event.detail}</p>
                )}
              </div>
              <button
                onClick={() => onDeleteEvent(event.id)}
                className="text-black/0 group-hover:text-black/20 hover:!text-red-600 transition-colors mt-1"
              >
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        ))}

        {/* Add event form */}
        {showForm ? (
          <form
            onSubmit={handleSubmit}
            className="border-4 border-black p-4 bg-white"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="mono text-[10px] font-bold uppercase opacity-40">
                NEW_EVENT
              </p>
              <button type="button" onClick={() => setShowForm(false)}>
                <X size={14} />
              </button>
            </div>
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="JAN 20 / 2:00PM"
              className="w-full border-2 border-black p-2 mono text-xs font-bold uppercase placeholder:text-black/20 focus:outline-none focus:border-[#FF4F00] mb-2"
            />
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="TECH_SCREEN"
              autoFocus
              className="w-full border-2 border-black p-2 mono text-xs font-bold uppercase placeholder:text-black/20 focus:outline-none focus:border-[#FF4F00] mb-2"
            />
            <input
              type="text"
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="COMPANY / DETAILS"
              className="w-full border-2 border-black p-2 mono text-xs font-bold uppercase placeholder:text-black/20 focus:outline-none focus:border-[#FF4F00] mb-4"
            />
            <button
              type="submit"
              disabled={!title.trim()}
              className="w-full px-4 py-2 bg-black text-white mono text-xs font-bold uppercase hover:bg-[#FF4F00] transition-colors disabled:opacity-30"
            >
              APPEND
            </button>
          </form>
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="w-full p-6 border-4 border-dashed border-black/20 hover:border-black transition-all cursor-pointer flex items-center justify-center gap-4 group"
          >
            <PlusCircle
              size={24}
              className="text-black/20 group-hover:text-black"
            />
            <span className="mono font-bold text-sm text-black/20 group-hover:text-black uppercase tracking-widest">
              APPEND_EVENT
            </span>
          </button>
        )}
      </div>
    </aside>
  );
}
