"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Application, ApplicationStatus } from "@/types";

interface Props {
  studentName: string;
  onAddApplication: (app: Application) => void;
}

const statuses: ApplicationStatus[] = [
  "QUEUED",
  "APPLIED",
  "ASSESSMENT",
  "INTERVIEW_SET",
  "OFFERED",
  "REJECTED",
  "GHOSTED",
];

export default function PageHeader({ studentName, onAddApplication }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [entity, setEntity] = useState("");
  const [designation, setDesignation] = useState("");
  const [status, setStatus] = useState<ApplicationStatus>("APPLIED");
  const [url, setUrl] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!entity.trim() || !designation.trim()) return;

    const now = new Date();
    const stamp = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;

    onAddApplication({
      id: crypto.randomUUID(),
      entity: entity.trim().toUpperCase(),
      designation: designation.trim().toUpperCase(),
      status,
      stamp,
      ...(url.trim() && { url: url.trim() }),
      ...(location.trim() && { location: location.trim() }),
      ...(salary.trim() && { salary: salary.trim() }),
    });

    setEntity("");
    setDesignation("");
    setStatus("APPLIED");
    setUrl("");
    setLocation("");
    setSalary("");
    setShowForm(false);
  }

  return (
    <div className="mb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-none">
            {studentName
              ? `${studentName.split(" ")[0].toUpperCase()}'S`
              : "COMMAND"}
            <span className="text-[#FF4F00]">_</span>TRACKER
          </h2>
          <p className="mono text-xs font-bold uppercase opacity-40 mt-2">
            // REAL_TIME_PIPELINE_OVERVIEW
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-3 px-6 py-4 bg-black text-white mono text-xs font-bold uppercase tracking-widest brutalist-shadow hover:bg-[#FF4F00] transition-colors"
        >
          {showForm ? <X size={16} strokeWidth={3} /> : <Plus size={16} strokeWidth={3} />}
          {showForm ? "CANCEL" : "NEW_NODE"}
        </button>
      </div>

      {/* Add application form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-8 border-4 border-black p-6 brutalist-shadow bg-white"
        >
          <p className="mono text-xs font-bold uppercase opacity-40 mb-6">
            // ADD_NEW_APPLICATION
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="mono text-[10px] font-bold uppercase opacity-50 block mb-2">
                COMPANY *
              </label>
              <input
                type="text"
                value={entity}
                onChange={(e) => setEntity(e.target.value)}
                placeholder="STRIPE"
                autoFocus
                className="w-full border-4 border-black p-3 font-black uppercase tracking-tight placeholder:text-black/20 focus:outline-none focus:border-[#FF4F00] mono text-sm"
              />
            </div>
            <div>
              <label className="mono text-[10px] font-bold uppercase opacity-50 block mb-2">
                ROLE *
              </label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="SR_ENGINEER"
                className="w-full border-4 border-black p-3 font-black uppercase tracking-tight placeholder:text-black/20 focus:outline-none focus:border-[#FF4F00] mono text-sm"
              />
            </div>
            <div>
              <label className="mono text-[10px] font-bold uppercase opacity-50 block mb-2">
                STATUS
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
                className="w-full border-4 border-black p-3 font-black uppercase tracking-tight focus:outline-none focus:border-[#FF4F00] mono text-sm bg-white cursor-pointer"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Optional fields row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div>
              <label className="mono text-[10px] font-bold uppercase opacity-50 block mb-2">
                URL
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://jobs.example.com/..."
                className="w-full border-4 border-black p-3 font-medium tracking-tight placeholder:text-black/20 focus:outline-none focus:border-[#FF4F00] mono text-sm normal-case"
              />
            </div>
            <div>
              <label className="mono text-[10px] font-bold uppercase opacity-50 block mb-2">
                LOCATION
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="REMOTE / NYC"
                className="w-full border-4 border-black p-3 font-black uppercase tracking-tight placeholder:text-black/20 focus:outline-none focus:border-[#FF4F00] mono text-sm"
              />
            </div>
            <div>
              <label className="mono text-[10px] font-bold uppercase opacity-50 block mb-2">
                SALARY
              </label>
              <input
                type="text"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="$120K-150K"
                className="w-full border-4 border-black p-3 font-black uppercase tracking-tight placeholder:text-black/20 focus:outline-none focus:border-[#FF4F00] mono text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!entity.trim() || !designation.trim()}
            className="mt-6 px-8 py-3 bg-[#FF4F00] text-white mono text-xs font-bold uppercase tracking-widest brutalist-shadow-sm hover:bg-black transition-colors disabled:opacity-30"
          >
            COMMIT_NODE
          </button>
        </form>
      )}
    </div>
  );
}
