"use client";

import { FunnelStep } from "@/lib/types";
import { ArrowDown } from "lucide-react";

export default function FunnelChart({ steps }: { steps: FunnelStep[] }) {
  const maxValue = steps[0].value;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
      <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wide mb-6">
        Weekly Funnel
      </h3>
      <div className="space-y-2">
        {steps.map((step, i) => {
          const width = Math.max((step.value / maxValue) * 100, 15);
          const colors = ["bg-blue-500", "bg-amber-500", "bg-emerald-500"];

          return (
            <div key={step.name}>
              <div className="flex items-center gap-4">
                <div className="w-20 text-right">
                  <span className="text-xs text-zinc-500">{step.name}</span>
                </div>
                <div className="flex-1 relative">
                  <div
                    className={`${colors[i]} h-12 rounded-lg flex items-center justify-between px-4 transition-all duration-500`}
                    style={{ width: `${width}%` }}
                  >
                    <span className="text-sm font-bold text-white">
                      {step.value.toLocaleString()}
                    </span>
                    {step.rate !== undefined && (
                      <span className="text-xs text-white/70">
                        {step.rate}% conv.
                      </span>
                    )}
                  </div>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className="flex items-center gap-4 py-1">
                  <div className="w-20" />
                  <div className="pl-4">
                    <ArrowDown className="w-4 h-4 text-zinc-600" />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
