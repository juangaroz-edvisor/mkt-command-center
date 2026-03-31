"use client";

import { ChannelMetrics } from "@/lib/types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const COLORS = [
  "#34d399",
  "#3b82f6",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#06b6d4",
  "#f97316",
];

export default function ChannelBreakdown({
  channels,
}: {
  channels: ChannelMetrics[];
}) {
  const chartData = channels.map((c) => ({
    name: c.channel.replace("Outbound ", "OB "),
    demos: c.demos,
    leads: c.leads,
    convRate: c.conversionRate,
  }));

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
      <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wide mb-4">
        Demos by Channel
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={chartData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis type="number" stroke="#52525b" fontSize={12} />
          <YAxis
            dataKey="name"
            type="category"
            stroke="#52525b"
            fontSize={11}
            width={100}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#18181b",
              border: "1px solid #3f3f46",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            formatter={(value, name) => {
              if (name === "demos") return [String(value), "Demos"];
              return [String(value), String(name)];
            }}
          />
          <Bar dataKey="demos" radius={[0, 6, 6, 0]}>
            {chartData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Table */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-zinc-500 border-b border-zinc-800">
              <th className="text-left py-2 font-medium">Channel</th>
              <th className="text-right py-2 font-medium">Visitors</th>
              <th className="text-right py-2 font-medium">Leads</th>
              <th className="text-right py-2 font-medium">Demos</th>
              <th className="text-right py-2 font-medium">Conv %</th>
            </tr>
          </thead>
          <tbody>
            {channels.map((c, i) => (
              <tr key={c.channel} className="border-b border-zinc-800/50 hover:bg-zinc-800/30">
                <td className="py-2 flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: COLORS[i] }}
                  />
                  <span className="text-zinc-300">{c.channel}</span>
                </td>
                <td className="text-right text-zinc-400">
                  {c.visitors.toLocaleString()}
                </td>
                <td className="text-right text-zinc-400">{c.leads}</td>
                <td className="text-right text-white font-medium">{c.demos}</td>
                <td className="text-right">
                  <span
                    className={
                      c.conversionRate > 5
                        ? "text-emerald-400"
                        : c.conversionRate > 1
                        ? "text-amber-400"
                        : "text-red-400"
                    }
                  >
                    {c.conversionRate}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
