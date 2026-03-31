"use client";

import { Insight } from "@/lib/types";
import {
  Zap,
  AlertTriangle,
  XCircle,
  Lightbulb,
  ArrowUpRight,
  RotateCcw,
  Square,
} from "lucide-react";

const typeConfig: Record<
  string,
  { icon: React.ElementType; color: string; bg: string; border: string }
> = {
  win: {
    icon: Zap,
    color: "text-emerald-400",
    bg: "bg-emerald-400/5",
    border: "border-emerald-400/20",
  },
  bottleneck: {
    icon: AlertTriangle,
    color: "text-red-400",
    bg: "bg-red-400/5",
    border: "border-red-400/20",
  },
  opportunity: {
    icon: Lightbulb,
    color: "text-amber-400",
    bg: "bg-amber-400/5",
    border: "border-amber-400/20",
  },
  warning: {
    icon: XCircle,
    color: "text-zinc-400",
    bg: "bg-zinc-400/5",
    border: "border-zinc-400/20",
  },
};

const actionConfig: Record<
  string,
  { icon: React.ElementType; label: string; color: string }
> = {
  double_down: {
    icon: ArrowUpRight,
    label: "Double Down",
    color: "text-emerald-400 bg-emerald-400/10",
  },
  iterate: {
    icon: RotateCcw,
    label: "Iterate",
    color: "text-amber-400 bg-amber-400/10",
  },
  stop: {
    icon: Square,
    label: "Stop",
    color: "text-red-400 bg-red-400/10",
  },
};

export default function InsightsPanel({ insights }: { insights: Insight[] }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
      <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wide mb-4">
        Intelligence — Insights & Recommendations
      </h3>
      <div className="space-y-3">
        {insights.map((insight, i) => {
          const type = typeConfig[insight.type];
          const action = actionConfig[insight.action];
          const TypeIcon = type.icon;
          const ActionIcon = action.icon;

          return (
            <div
              key={i}
              className={`${type.bg} border ${type.border} rounded-lg p-4`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <TypeIcon
                    className={`w-4 h-4 mt-0.5 shrink-0 ${type.color}`}
                  />
                  <div>
                    <h4 className="text-sm font-medium text-zinc-200">
                      {insight.title}
                    </h4>
                    <p className="text-xs text-zinc-400 mt-1">
                      {insight.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      insight.impact === "high"
                        ? "bg-red-400/10 text-red-400"
                        : insight.impact === "medium"
                        ? "bg-amber-400/10 text-amber-400"
                        : "bg-zinc-400/10 text-zinc-400"
                    }`}
                  >
                    {insight.impact}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${action.color}`}
                  >
                    <ActionIcon className="w-3 h-3" />
                    {action.label}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
