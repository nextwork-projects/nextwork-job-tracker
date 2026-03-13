"use client";

import { useState } from "react";
import { Trash2, ChevronDown, ChevronRight, ExternalLink } from "lucide-react";
import { Application, ApplicationStatus } from "@/types";

const statuses: ApplicationStatus[] = [
  "QUEUED",
  "APPLIED",
  "ASSESSMENT",
  "INTERVIEW_SET",
  "OFFERED",
  "REJECTED",
  "GHOSTED",
];

function statusStyle(status: ApplicationStatus): string {
  const base = "px-3 py-1 font-black text-xs";
  switch (status) {
    case "QUEUED":
      return `${base} bg-zinc-200 text-zinc-600 border-2 border-zinc-300`;
    case "APPLIED":
      return `${base} bg-blue-600 text-white`;
    case "ASSESSMENT":
      return `${base} bg-purple-600 text-white`;
    case "INTERVIEW_SET":
      return `${base} bg-[#FF4F00] text-white`;
    case "OFFERED":
      return `${base} bg-emerald-500 text-white`;
    case "REJECTED":
      return `${base} bg-red-600 text-white`;
    case "GHOSTED":
      return `${base} bg-zinc-400 text-white line-through`;
  }
}

interface Props {
  applications: Application[];
  onUpdateStatus: (id: string, status: ApplicationStatus) => void;
  onDelete: (id: string) => void;
  onUpdateApplication: (id: string, updates: Partial<Application>) => void;
}

export default function PipelineTable({
  applications,
  onUpdateStatus,
  onDelete,
  onUpdateApplication,
}: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="xl:col-span-2">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-3xl font-black uppercase tracking-tight">
          ACTIVE_PIPELINE
        </h3>
        <span className="mono text-xs font-bold opacity-40">
          {applications.length} NODES
        </span>
      </div>

      <div className="border-4 border-black overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-black text-white mono text-xs uppercase">
              <th className="p-4 w-8"></th>
              <th className="p-4 border-r border-white/20">ENTITY</th>
              <th className="p-4 border-r border-white/20">DESIGNATION</th>
              <th className="p-4 border-r border-white/20">STATUS</th>
              <th className="p-4 border-r border-white/20">STAMP</th>
              <th className="p-4 w-12"></th>
            </tr>
          </thead>
          {applications.length === 0 && (
            <tbody>
              <tr>
                <td colSpan={6} className="p-8 text-center opacity-30 mono text-xs">
                  NO_NODES_DETECTED — ADD YOUR FIRST APPLICATION
                </td>
              </tr>
            </tbody>
          )}
          {applications.map((app, i) => {
            const isExpanded = expandedId === app.id;
            return (
              <tbody key={app.id} className="mono text-sm uppercase font-medium">
                  <tr
                    className={`${
                      i < applications.length - 1 && !isExpanded
                        ? "border-b-2 border-black"
                        : ""
                    } hover:bg-slate-50 transition-colors cursor-pointer`}
                    onClick={() =>
                      setExpandedId(isExpanded ? null : app.id)
                    }
                  >
                    <td className="pl-4 pr-1">
                      {isExpanded ? (
                        <ChevronDown size={14} className="opacity-40" />
                      ) : (
                        <ChevronRight size={14} className="opacity-40" />
                      )}
                    </td>
                    <td className="p-4 border-r-2 border-black font-black">
                      {app.entity}
                    </td>
                    <td className="p-4 border-r-2 border-black italic">
                      {app.designation}
                    </td>
                    <td
                      className="p-4 border-r-2 border-black"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="relative inline-block">
                        <span className={`${statusStyle(app.status)} inline-block pointer-events-none`}>
                          {app.status}
                        </span>
                        <select
                          value={app.status}
                          onChange={(e) =>
                            onUpdateStatus(
                              app.id,
                              e.target.value as ApplicationStatus
                            )
                          }
                          className="absolute inset-0 opacity-0 cursor-pointer w-full"
                        >
                          {statuses.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="p-4 border-r-2 border-black">{app.stamp}</td>
                    <td className="p-4" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => onDelete(app.id)}
                        className="text-black/20 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>

                  {/* Expanded detail panel */}
                  {isExpanded && (
                    <tr
                      className={
                        i < applications.length - 1
                          ? "border-b-2 border-black"
                          : ""
                      }
                    >
                      <td colSpan={6} className="bg-slate-50 p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="md:col-span-2">
                            <label className="mono text-[10px] font-bold uppercase opacity-50 block mb-2">
                              NOTES
                            </label>
                            <textarea
                              defaultValue={app.notes ?? ""}
                              onBlur={(e) =>
                                onUpdateApplication(app.id, {
                                  notes: e.target.value,
                                })
                              }
                              placeholder="Interview prep, contacts, key dates..."
                              rows={3}
                              className="w-full border-2 border-black p-3 text-sm font-medium focus:outline-none focus:border-[#FF4F00] bg-white normal-case placeholder:normal-case placeholder:text-black/20"
                            />
                          </div>
                          <div>
                            <label className="mono text-[10px] font-bold uppercase opacity-50 block mb-2">
                              JOB_URL
                            </label>
                            <div className="flex gap-2">
                              <input
                                type="url"
                                defaultValue={app.url ?? ""}
                                onBlur={(e) =>
                                  onUpdateApplication(app.id, {
                                    url: e.target.value,
                                  })
                                }
                                placeholder="https://..."
                                className="flex-1 border-2 border-black p-3 text-sm font-medium focus:outline-none focus:border-[#FF4F00] bg-white normal-case placeholder:normal-case placeholder:text-black/20"
                              />
                              {app.url && (
                                <a
                                  href={app.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="border-2 border-black p-3 hover:bg-black hover:text-white transition-colors"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <ExternalLink size={16} />
                                </a>
                              )}
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="mono text-[10px] font-bold uppercase opacity-50 block mb-2">
                                LOCATION
                              </label>
                              <input
                                type="text"
                                defaultValue={app.location ?? ""}
                                onBlur={(e) =>
                                  onUpdateApplication(app.id, {
                                    location: e.target.value,
                                  })
                                }
                                placeholder="Remote / NYC"
                                className="w-full border-2 border-black p-3 text-sm font-medium focus:outline-none focus:border-[#FF4F00] bg-white normal-case placeholder:normal-case placeholder:text-black/20"
                              />
                            </div>
                            <div>
                              <label className="mono text-[10px] font-bold uppercase opacity-50 block mb-2">
                                SALARY
                              </label>
                              <input
                                type="text"
                                defaultValue={app.salary ?? ""}
                                onBlur={(e) =>
                                  onUpdateApplication(app.id, {
                                    salary: e.target.value,
                                  })
                                }
                                placeholder="$120k-150k"
                                className="w-full border-2 border-black p-3 text-sm font-medium focus:outline-none focus:border-[#FF4F00] bg-white normal-case placeholder:normal-case placeholder:text-black/20"
                              />
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              );
            })}
        </table>
      </div>
    </div>
  );
}
