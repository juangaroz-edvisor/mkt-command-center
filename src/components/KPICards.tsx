"use client";

import { TrendingUp, TrendingDown, Minus, Target, BarChart3, Clock, Users, Calendar } from "lucide-react";
import { KPITarget } from "@/lib/types";

const iconMap: Record<string, React.ElementType> = {
  "Demos Scheduled": Calendar,
  "Conversion Rate": Target,
  "Hours Thinking": Clock,
  "Weekly Visitors": Users,
  "Total Demos (Q2)": BarChart3,
};

export default function KPICards({ kpis }: { kpis: KPITarget[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {kpis.map((kpi) => {
        const Icon = iconMap[kpi.name] || BarChart3;
        const progress = Math.min(
          ((kpi.current - kpi.start) / (kpi.target - kpi.start)) * 100,
          100
        );
        const TrendIcon =
          kpi.trend === "up"
            ? TrendingUp
            : kpi.trend === "down"
            ? TrendingDown
            : Minus;
        const trendColor =
          kpi.trend === "up"
            ? "text-emerald-400"
            : kpi.trend === "down"
            ? "text-red-400"
            : "text-zinc-400";

        return (
          <div
            key={kpi.name}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-zinc-800 rounded-lg">
                  <Icon className="w-4 h-4 text-zinc-400" />
                </div>
                <span className="text-xs font-medium text-zinc-500 uppercase tracking-wide">
                  {kpi.name}
                </span>
              </div>
              <div className={`flex items-center gap-1 ${trendColor}`}>
                <TrendIcon className="w-3 h-3" />
                <span className="text-xs font-medium">
                  {kpi.delta > 0 ? "+" : ""}
                  {kpi.delta}
                  {kpi.unit}
                </span>
              </div>
            </div>
            <div className="mb-3">
              <span className="text-2xl font-bold text-white">
                {kpi.current}
                {kpi.unit}
              </span>
              <span className="text-xs text-zinc-500 ml-2">
                / {kpi.target}
                {kpi.unit}
              </span>
            </div>
            <div className="w-full bg-zinc-800 rounded-full h-1.5">
              <div
                className="h-1.5 rounded-full transition-all duration-500"
                style={{
                  width: `${progress}%`,
                  backgroundColor:
                    progress >= 75
                      ? "#34d399"
                      : progress >= 40
                      ? "#fbbf24"
                      : "#f87171",
                }}
              />
            </div>
            <div className="text-xs text-zinc-600 mt-1">
              {progress.toFixed(0)}% of target
            </div>
          </div>
        );
      })}
    </div>
  );
}
