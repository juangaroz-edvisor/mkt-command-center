import {
  WeeklyMetrics,
  Initiative,
  KPITarget,
  Insight,
  WeeklyReport,
  FunnelStep,
  ChannelMetrics,
} from "@/lib/types";

// ─── Weekly Trend Data (Q2: Weeks 14–26) ───────────────────────
export const weeklyData: WeeklyMetrics[] = [
  {
    week: "W14",
    weekStart: "2026-03-30",
    demos: 12,
    visitors: 1800,
    leads: 95,
    conversionRate: 0.67,
    hoursThinking: 2,
    channels: [
      { channel: "Outbound Agencies", visitors: 0, leads: 35, demos: 4, conversionRate: 11.4 },
      { channel: "Outbound Schools", visitors: 0, leads: 15, demos: 1, conversionRate: 6.7 },
      { channel: "Website", visitors: 1200, leads: 18, demos: 3, conversionRate: 0.25 },
      { channel: "Content", visitors: 350, leads: 12, demos: 2, conversionRate: 0.57 },
      { channel: "Referrals", visitors: 50, leads: 8, demos: 1, conversionRate: 2.0 },
      { channel: "Partners", visitors: 150, leads: 5, demos: 1, conversionRate: 0.67 },
      { channel: "Webinars", visitors: 50, leads: 2, demos: 0, conversionRate: 0 },
    ],
  },
  {
    week: "W15",
    weekStart: "2026-04-06",
    demos: 15,
    visitors: 2100,
    leads: 120,
    conversionRate: 0.71,
    hoursThinking: 3,
    channels: [
      { channel: "Outbound Agencies", visitors: 0, leads: 45, demos: 5, conversionRate: 11.1 },
      { channel: "Outbound Schools", visitors: 0, leads: 20, demos: 2, conversionRate: 10.0 },
      { channel: "Website", visitors: 1400, leads: 22, demos: 3, conversionRate: 0.21 },
      { channel: "Content", visitors: 400, leads: 15, demos: 2, conversionRate: 0.5 },
      { channel: "Referrals", visitors: 60, leads: 10, demos: 2, conversionRate: 3.33 },
      { channel: "Partners", visitors: 180, leads: 5, demos: 1, conversionRate: 0.56 },
      { channel: "Webinars", visitors: 60, leads: 3, demos: 0, conversionRate: 0 },
    ],
  },
  {
    week: "W16",
    weekStart: "2026-04-13",
    demos: 19,
    visitors: 2400,
    leads: 145,
    conversionRate: 0.79,
    hoursThinking: 3,
    channels: [
      { channel: "Outbound Agencies", visitors: 0, leads: 52, demos: 7, conversionRate: 13.5 },
      { channel: "Outbound Schools", visitors: 0, leads: 22, demos: 2, conversionRate: 9.1 },
      { channel: "Website", visitors: 1600, leads: 28, demos: 4, conversionRate: 0.25 },
      { channel: "Content", visitors: 450, leads: 18, demos: 3, conversionRate: 0.67 },
      { channel: "Referrals", visitors: 70, leads: 12, demos: 2, conversionRate: 2.86 },
      { channel: "Partners", visitors: 200, leads: 8, demos: 1, conversionRate: 0.5 },
      { channel: "Webinars", visitors: 80, leads: 5, demos: 0, conversionRate: 0 },
    ],
  },
  {
    week: "W17",
    weekStart: "2026-04-20",
    demos: 24,
    visitors: 2800,
    leads: 170,
    conversionRate: 0.86,
    hoursThinking: 4,
    channels: [
      { channel: "Outbound Agencies", visitors: 0, leads: 60, demos: 9, conversionRate: 15.0 },
      { channel: "Outbound Schools", visitors: 0, leads: 28, demos: 3, conversionRate: 10.7 },
      { channel: "Website", visitors: 1900, leads: 35, demos: 5, conversionRate: 0.26 },
      { channel: "Content", visitors: 500, leads: 20, demos: 3, conversionRate: 0.6 },
      { channel: "Referrals", visitors: 80, leads: 14, demos: 2, conversionRate: 2.5 },
      { channel: "Partners", visitors: 220, leads: 8, demos: 1, conversionRate: 0.45 },
      { channel: "Webinars", visitors: 100, leads: 5, demos: 1, conversionRate: 1.0 },
    ],
  },
  {
    week: "W18",
    weekStart: "2026-04-27",
    demos: 28,
    visitors: 3200,
    leads: 195,
    conversionRate: 0.88,
    hoursThinking: 4,
    channels: [
      { channel: "Outbound Agencies", visitors: 0, leads: 68, demos: 10, conversionRate: 14.7 },
      { channel: "Outbound Schools", visitors: 0, leads: 32, demos: 4, conversionRate: 12.5 },
      { channel: "Website", visitors: 2200, leads: 42, demos: 6, conversionRate: 0.27 },
      { channel: "Content", visitors: 550, leads: 22, demos: 3, conversionRate: 0.55 },
      { channel: "Referrals", visitors: 90, leads: 16, demos: 3, conversionRate: 3.33 },
      { channel: "Partners", visitors: 250, leads: 10, demos: 1, conversionRate: 0.4 },
      { channel: "Webinars", visitors: 110, leads: 5, demos: 1, conversionRate: 0.91 },
    ],
  },
];

// ─── Current Week (latest) ─────────────────────────────────────
export const currentWeek = weeklyData[weeklyData.length - 1];
export const previousWeek = weeklyData[weeklyData.length - 2];

// ─── KPI Targets ───────────────────────────────────────────────
export const kpiTargets: KPITarget[] = [
  {
    name: "Demos Scheduled",
    current: currentWeek.demos,
    target: 100,
    start: 10,
    unit: "",
    trend: "up",
    delta: currentWeek.demos - previousWeek.demos,
  },
  {
    name: "Conversion Rate",
    current: currentWeek.conversionRate,
    target: 5.0,
    start: 0,
    unit: "%",
    trend: "up",
    delta: +(currentWeek.conversionRate - previousWeek.conversionRate).toFixed(2),
  },
  {
    name: "Hours Thinking",
    current: weeklyData.reduce((sum, w) => sum + w.hoursThinking, 0),
    target: 20,
    start: 0,
    unit: "h",
    trend: "up",
    delta: currentWeek.hoursThinking,
  },
  {
    name: "Weekly Visitors",
    current: currentWeek.visitors,
    target: 10000,
    start: 1800,
    unit: "",
    trend: "up",
    delta: currentWeek.visitors - previousWeek.visitors,
  },
  {
    name: "Total Demos (Q2)",
    current: weeklyData.reduce((sum, w) => sum + w.demos, 0),
    target: 100,
    start: 10,
    unit: "",
    trend: "up",
    delta: currentWeek.demos,
  },
];

// ─── Funnel Data (current week) ────────────────────────────────
export const funnelData: FunnelStep[] = [
  { name: "Visitors", value: currentWeek.visitors },
  { name: "Leads", value: currentWeek.leads, rate: +((currentWeek.leads / currentWeek.visitors) * 100).toFixed(1) },
  { name: "Demos", value: currentWeek.demos, rate: +((currentWeek.demos / currentWeek.leads) * 100).toFixed(1) },
];

// ─── Initiatives ───────────────────────────────────────────────
export const initiatives: Initiative[] = [
  {
    id: "init-1",
    name: "Win Back Churned Clients",
    owner: "Juan",
    channel: "Outbound Agencies",
    status: "active",
    month: "April",
    demos: 6,
    leads: 28,
    conversionRate: 21.4,
    blockers: [],
    notes: "AI-personalized emails by churn reason. High-value segment converting well.",
  },
  {
    id: "init-2",
    name: "Outbound — Agencies",
    owner: "Juan",
    channel: "Outbound Agencies",
    status: "active",
    month: "April",
    demos: 14,
    leads: 85,
    conversionRate: 16.5,
    blockers: ["Email deliverability needs monitoring"],
    notes: "1,500+ contacts/week. 3–5 touch sequences. AI-powered prospecting.",
  },
  {
    id: "init-3",
    name: "Outbound — Schools",
    owner: "Juan",
    channel: "Outbound Schools",
    status: "active",
    month: "April",
    demos: 6,
    leads: 42,
    conversionRate: 14.3,
    blockers: ["Messaging still being refined for institutions"],
    notes: "500+/week. Separate persona messaging. Prioritizing schools with agency connections.",
  },
  {
    id: "init-4",
    name: "New Website + Demo Booking",
    owner: "Juan",
    channel: "Website",
    status: "active",
    month: "April",
    demos: 12,
    leads: 65,
    conversionRate: 18.5,
    blockers: ["Frictionless booking flow not yet live"],
    notes: "Persona-specific landing pages for SMB, enterprise, schools, institutions.",
  },
  {
    id: "init-5",
    name: "Self-Serve Demo Path",
    owner: "Juan",
    channel: "Website",
    status: "planned",
    month: "April",
    demos: 3,
    leads: 20,
    conversionRate: 15.0,
    blockers: ["Navattic integration pending"],
    notes: "Async demo for non-call users. Loom + Navattic/Storylane.",
  },
  {
    id: "init-6",
    name: "Demo-Driven Content",
    owner: "Juan",
    channel: "Content",
    status: "active",
    month: "April",
    demos: 8,
    leads: 45,
    conversionRate: 17.8,
    blockers: [],
    notes: "2–3 pieces/week. Market reports, policy insights, competitor comparisons. Gated behind demo.",
  },
  {
    id: "init-7",
    name: "Partner Email Campaigns",
    owner: "Juan",
    channel: "Partners",
    status: "planned",
    month: "May",
    demos: 2,
    leads: 15,
    conversionRate: 13.3,
    blockers: ["Waiting on partner assets from Guard.me, ICEF"],
    notes: "Co-branded campaigns with Guard.me, Allianz, ICEF.",
  },
  {
    id: "init-8",
    name: "Client Referrals (Manual)",
    owner: "Juan",
    channel: "Referrals",
    status: "active",
    month: "April",
    demos: 5,
    leads: 22,
    conversionRate: 22.7,
    blockers: [],
    notes: "Direct outreach to top clients. Referral links → demo. Incentives: EdSummit tickets.",
  },
  {
    id: "init-9",
    name: "Webinars with Demo CTA",
    owner: "Juan",
    channel: "Webinars",
    status: "planned",
    month: "May",
    demos: 1,
    leads: 8,
    conversionRate: 12.5,
    blockers: ["Need topic calendar + speaker pipeline"],
    notes: "Webinars as top-of-funnel → demo CTA.",
  },
];

// ─── Intelligence: Insights ────────────────────────────────────
export function generateInsights(
  data: WeeklyMetrics[],
  inits: Initiative[]
): Insight[] {
  const latest = data[data.length - 1];
  const prev = data[data.length - 2];
  const insights: Insight[] = [];

  // Top channel by demos
  const topChannel = [...latest.channels].sort((a, b) => b.demos - a.demos)[0];
  insights.push({
    type: "win",
    title: `${topChannel.channel} is the top channel`,
    description: `${topChannel.demos} demos this week (${topChannel.conversionRate}% lead→demo). This channel is pulling the most weight.`,
    action: "double_down",
    impact: "high",
    channel: topChannel.channel,
  });

  // Conversion improvement
  if (latest.conversionRate > prev.conversionRate) {
    insights.push({
      type: "win",
      title: "Conversion rate is trending up",
      description: `${latest.conversionRate}% this week vs ${prev.conversionRate}% last week. +${(latest.conversionRate - prev.conversionRate).toFixed(2)}pp improvement.`,
      action: "double_down",
      impact: "medium",
    });
  }

  // Underperforming channels
  const lowChannels = latest.channels.filter(
    (c) => c.demos === 0 && c.leads > 0
  );
  lowChannels.forEach((c) => {
    insights.push({
      type: "bottleneck",
      title: `${c.channel}: leads but no demos`,
      description: `${c.leads} leads generated but 0 converted to demos. Check qualification or follow-up.`,
      action: "iterate",
      impact: "medium",
      channel: c.channel,
    });
  });

  // Zero-demo channels
  const zeroChannels = latest.channels.filter(
    (c) => c.demos === 0 && c.leads === 0
  );
  zeroChannels.forEach((c) => {
    insights.push({
      type: "warning",
      title: `${c.channel}: no activity`,
      description: `Zero leads and zero demos. Either not launched yet or needs serious rethinking.`,
      action: "stop",
      impact: "low",
      channel: c.channel,
    });
  });

  // Blocked initiatives
  const blocked = inits.filter((i) => i.blockers.length > 0);
  blocked.forEach((i) => {
    insights.push({
      type: "bottleneck",
      title: `"${i.name}" has blockers`,
      description: i.blockers.join(". "),
      action: "iterate",
      impact: i.demos > 5 ? "high" : "medium",
    });
  });

  // High-conversion initiative
  const highConv = [...inits]
    .filter((i) => i.status === "active")
    .sort((a, b) => b.conversionRate - a.conversionRate)[0];
  if (highConv) {
    insights.push({
      type: "opportunity",
      title: `"${highConv.name}" has highest conversion (${highConv.conversionRate}%)`,
      description: `With ${highConv.demos} demos from ${highConv.leads} leads, this initiative has the best conversion. Scale it.`,
      action: "double_down",
      impact: "high",
    });
  }

  // Website conversion bottleneck
  const website = latest.channels.find((c) => c.channel === "Website");
  if (website && website.conversionRate < 0.5) {
    insights.push({
      type: "bottleneck",
      title: "Website conversion still below 0.5%",
      description: `${website.visitors} visitors but only ${website.demos} demos (${website.conversionRate}%). Persona landing pages + frictionless booking can unlock this.`,
      action: "iterate",
      impact: "high",
      channel: "Website",
    });
  }

  return insights;
}

// ─── Weekly Report ─────────────────────────────────────────────
export function generateWeeklyReport(
  data: WeeklyMetrics[],
  inits: Initiative[]
): WeeklyReport {
  const latest = data[data.length - 1];
  const prev = data[data.length - 2];
  const totalDemos = data.reduce((s, w) => s + w.demos, 0);

  return {
    week: latest.week,
    wins: [
      `${latest.demos} demos this week (+${latest.demos - prev.demos} vs last week)`,
      `${totalDemos} total Q2 demos (${totalDemos}% of 100 target)`,
      `Conversion rate improved to ${latest.conversionRate}%`,
      `Outbound Agencies delivered ${latest.channels.find((c) => c.channel === "Outbound Agencies")?.demos} demos — top channel`,
    ],
    bottlenecks: [
      `Website converting at only ${latest.channels.find((c) => c.channel === "Website")?.conversionRate}% — major opportunity`,
      ...inits
        .filter((i) => i.blockers.length > 0)
        .map((i) => `${i.name}: ${i.blockers[0]}`),
      `Webinars not yet generating demos — needs launch plan`,
    ],
    highLeverageActions: [
      "Ship persona-specific landing pages to improve website conversion",
      "Scale Outbound Agencies volume — best-performing channel",
      "Launch self-serve demo path (Navattic) to capture async leads",
      "Unblock partner campaigns with Guard.me and ICEF",
    ],
    changesVsLastWeek: [
      `Demos: ${prev.demos} → ${latest.demos} (+${latest.demos - prev.demos})`,
      `Visitors: ${prev.visitors} → ${latest.visitors} (+${latest.visitors - prev.visitors})`,
      `Leads: ${prev.leads} → ${latest.leads} (+${latest.leads - prev.leads})`,
      `Conversion: ${prev.conversionRate}% → ${latest.conversionRate}% (+${(latest.conversionRate - prev.conversionRate).toFixed(2)}pp)`,
    ],
  };
}

// ─── Channel Summary ───────────────────────────────────────────
export function getChannelSummary(): ChannelMetrics[] {
  return currentWeek.channels.sort((a, b) => b.demos - a.demos);
}
