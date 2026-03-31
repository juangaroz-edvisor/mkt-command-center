"use client";

import { Initiative } from "@/lib/types";
import { AlertCircle, CheckCircle2, Clock, PauseCircle } from "lucide-react";

const statusConfig: Record<
  string,
  { icon: React.ElementType; color: string; bg: string; label: string }
> = {
  active: {
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    label: "Active",
  },
  planned: {
    icon: Clock,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    label: "Planned",
  },
  paused: {
    icon: PauseCircle,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    label: "Paused",
  },
  completed: {
    icon: CheckCircle2,
    color: "text-zinc-400",
    bg: "bg-zinc-400/10",
    label: "Done",
  },
};

export default function InitiativeTracker({
  initiatives,
}: {
  initiatives: Initiative[];
}) {
  const sorted = [...initiatives].sort((a, b) => b.demos - a.demos);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
      <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wide mb-4">
        Initiative Tracker
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-zinc-500 border-b border-zinc-800 text-xs">
              <th className="text-left py-3 font-medium">Initiative</th>
              <th className="text-left py-3 font-medium">Owner</th>
              <th className="text-left py-3 font-medium">Status</th>
              <th className="text-left py-3 font-medium">Month</th>
              <th className="text-right py-3 font-medium">Demos</th>
              <th className="text-right py-3 font-medium">Leads</th>
              <th className="text-right py-3 font-medium">Conv %</th>
              <th className="text-left py-3 font-medium">Blockers</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((init) => {
              const status = statusConfig[init.status];
              const StatusIcon = status.icon;
              return (
                <tr
                  key={init.id}
                  className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors"
                >
                  <td className="py-3">
                    <div>
                      <span className="text-zinc-200 font-medium">
                        {init.name}
                      </span>
                      <div className="text-xs text-zinc-600 mt-0.5">
                        {init.channel}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-zinc-400 text-xs">{init.owner}</td>
                  <td className="py-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${status.bg} ${status.color}`}
                    >
                      <StatusIcon className="w-3 h-3" />
                      {status.label}
                    </span>
                  </td>
                  <td className="py-3 text-zinc-400 text-xs">{init.month}</td>
                  <td className="py-3 text-right text-white font-semibold">
                    {init.demos}
                  </td>
                  <td className="py-3 text-right text-zinc-400">
                    {init.leads}
                  </td>
                  <td className="py-3 text-right">
                    <span
                      className={
                        init.conversionRate > 20
                          ? "text-emerald-400"
                          : init.conversionRate > 15
                          ? "text-amber-400"
                          : "text-zinc-400"
                      }
                    >
                      {init.conversionRate}%
                    </span>
                  </td>
                  <td className="py-3 max-w-[200px]">
                    {init.blockers.length > 0 ? (
                      <div className="flex items-start gap-1">
                        <AlertCircle className="w-3 h-3 text-red-400 mt-0.5 shrink-0" />
                        <span className="text-xs text-red-300">
                          {init.blockers[0]}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-zinc-600">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
