import { Application } from "@/types";

interface Props {
  applications: Application[];
}

export default function StatsGrid({ applications }: Props) {
  const total = applications.length;
  const interviews = applications.filter((a) => a.status === "INTERVIEW_SET").length;
  const offers = applications.filter((a) => a.status === "OFFERED").length;
  const ghosted = applications.filter((a) => a.status === "GHOSTED").length;
  const ghostedRatio = total > 0 ? Math.round((ghosted / total) * 100) : 0;

  const stats = [
    {
      label: "TOTAL_NODES",
      value: String(total).padStart(2, "0"),
      pct: total > 0 ? 100 : 0,
      accent: false,
    },
    {
      label: "ACTIVE_INTERVIEWS",
      value: String(interviews).padStart(2, "0"),
      pct: total > 0 ? Math.round((interviews / total) * 100) : 0,
      accent: true,
    },
    {
      label: "OFFERS_RECEIVED",
      value: String(offers).padStart(2, "0"),
      pct: total > 0 ? Math.round((offers / total) * 100) : 0,
      accent: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="border-4 border-black p-5 bg-white brutalist-shadow"
        >
          <p className="mono text-xs font-bold uppercase opacity-50 mb-2">
            {stat.label}
          </p>
          <p
            className={`text-6xl font-black leading-none ${
              stat.accent ? "text-[#FF4F00]" : ""
            }`}
          >
            {stat.value}
          </p>
          <div className="mt-4 w-full h-2 bg-slate-100 border border-black">
            <div
              className={`h-full transition-all duration-500 ${stat.accent ? "bg-[#FF4F00]" : "bg-black"}`}
              style={{ width: `${stat.pct}%` }}
            />
          </div>
        </div>
      ))}

      {/* Ghosted ratio - inverted card */}
      <div className="border-4 border-black p-5 bg-black text-white brutalist-shadow hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer">
        <p className="mono text-xs font-bold uppercase mb-2 text-white/60">
          GHOSTED_RATIO
        </p>
        <p className="text-6xl font-black leading-none">
          {ghostedRatio}
          <span className="text-2xl">%</span>
        </p>
        <div className="mt-4 w-full h-2 bg-white/20 border border-white">
          <div
            className="h-full bg-white transition-all duration-500"
            style={{ width: `${ghostedRatio}%` }}
          />
        </div>
      </div>
    </div>
  );
}
