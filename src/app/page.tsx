"use client";

import { useState } from "react";
import { Activity, BarChart3, Brain, FileText } from "lucide-react";
import KPICards from "@/components/KPICards";
import FunnelChart from "@/components/FunnelChart";
import {
  DemosTrendChart,
  VisitorsLeadsChart,
  ConversionTrendChart,
} from "@/components/TrendCharts";
import ChannelBreakdown from "@/components/ChannelBreakdown";
import InitiativeTracker from "@/components/InitiativeTracker";
import InsightsPanel from "@/components/InsightsPanel";
import WeeklyReportView from "@/components/WeeklyReport";
import {
  weeklyData,
  kpiTargets,
  funnelData,
  initiatives,
  getChannelSummary,
  generateInsights,
  generateWeeklyReport,
} from "@/data/mock";

type Tab = "dashboard" | "initiatives" | "insights" | "report";

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "initiatives", label: "Initiatives", icon: Activity },
  { id: "insights", label: "Intelligence", icon: Brain },
  { id: "report", label: "Weekly Report", icon: FileText },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const insights = generateInsights(weeklyData, initiatives);
  const report = generateWeeklyReport(weeklyData, initiatives);
  const channels = getChannelSummary();

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-white flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                Marketing Command Center
              </h1>
              <p className="text-xs text-zinc-500 mt-0.5">
                Edvisor — Q2 2026 · Demo Generation Engine
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-500 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800">
                Week {weeklyData[weeklyData.length - 1].week} ·{" "}
                {new Date(
                  weeklyData[weeklyData.length - 1].weekStart
                ).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>

          {/* Tabs */}
          <nav className="flex gap-1 mt-4 -mb-px">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm rounded-t-lg transition-colors ${
                    activeTab === tab.id
                      ? "bg-zinc-900 text-white border border-zinc-800 border-b-zinc-900"
                      : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50"
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* KPIs — always visible */}
        <KPICards kpis={kpiTargets} />

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <DemosTrendChart data={weeklyData} />
              <VisitorsLeadsChart data={weeklyData} />
              <ConversionTrendChart data={weeklyData} />
            </div>

            {/* Funnel + Channel Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <FunnelChart steps={funnelData} />
              <ChannelBreakdown channels={channels} />
            </div>
          </div>
        )}

        {/* Initiatives Tab */}
        {activeTab === "initiatives" && (
          <InitiativeTracker initiatives={initiatives} />
        )}

        {/* Intelligence Tab */}
        {activeTab === "insights" && <InsightsPanel insights={insights} />}

        {/* Weekly Report Tab */}
        {activeTab === "report" && <WeeklyReportView report={report} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <p className="text-xs text-zinc-600 text-center">
            Marketing Command Center · Edvisor · Every initiative must
            measurably contribute to increasing demos.
          </p>
        </div>
      </footer>
    </div>
  );
}
