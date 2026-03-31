"use client";

import { WeeklyReport as WeeklyReportType } from "@/lib/types";
import { Trophy, AlertTriangle, Rocket, ArrowRightLeft } from "lucide-react";

export default function WeeklyReportView({
  report,
}: {
  report: WeeklyReportType;
}) {
  const sections = [
    {
      title: "Wins",
      icon: Trophy,
      color: "text-emerald-400",
      bg: "bg-emerald-400/5",
      border: "border-emerald-400/20",
      items: report.wins,
    },
    {
      title: "Bottlenecks",
      icon: AlertTriangle,
      color: "text-red-400",
      bg: "bg-red-400/5",
      border: "border-red-400/20",
      items: report.bottlenecks,
    },
    {
      title: "Highest Leverage Actions",
      icon: Rocket,
      color: "text-blue-400",
      bg: "bg-blue-400/5",
      border: "border-blue-400/20",
      items: report.highLeverageActions,
    },
    {
      title: "Changes vs Last Week",
      icon: ArrowRightLeft,
      color: "text-amber-400",
      bg: "bg-amber-400/5",
      border: "border-amber-400/20",
      items: report.changesVsLastWeek,
    },
  ];

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wide">
          Weekly Report — {report.week}
        </h3>
        <span className="text-xs text-zinc-600">Auto-generated</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sections.map((section) => {
          const SectionIcon = section.icon;
          return (
            <div
              key={section.title}
              className={`${section.bg} border ${section.border} rounded-lg p-4`}
            >
              <div className="flex items-center gap-2 mb-3">
                <SectionIcon className={`w-4 h-4 ${section.color}`} />
                <h4 className={`text-sm font-medium ${section.color}`}>
                  {section.title}
                </h4>
              </div>
              <ul className="space-y-2">
                {section.items.map((item, i) => (
                  <li
                    key={i}
                    className="text-xs text-zinc-300 flex items-start gap-2"
                  >
                    <span className="text-zinc-600 mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
