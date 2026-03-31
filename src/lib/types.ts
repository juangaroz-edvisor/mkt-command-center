export type ChannelName =
  | "Outbound Agencies"
  | "Outbound Schools"
  | "Website"
  | "Content"
  | "Referrals"
  | "Partners"
  | "Webinars";

export type InitiativeStatus = "active" | "planned" | "paused" | "completed";

export type RecommendationAction = "double_down" | "iterate" | "stop";

export interface WeeklyMetrics {
  week: string; // e.g. "W14"
  weekStart: string; // ISO date
  demos: number;
  visitors: number;
  leads: number;
  conversionRate: number; // %
  hoursThinking: number;
  channels: ChannelMetrics[];
}

export interface ChannelMetrics {
  channel: ChannelName;
  visitors: number;
  leads: number;
  demos: number;
  conversionRate: number;
}

export interface Initiative {
  id: string;
  name: string;
  owner: string;
  channel: ChannelName;
  status: InitiativeStatus;
  month: string;
  demos: number;
  leads: number;
  conversionRate: number;
  blockers: string[];
  notes: string;
}

export interface KPITarget {
  name: string;
  current: number;
  target: number;
  start: number;
  unit: string;
  trend: "up" | "down" | "flat";
  delta: number; // vs last week
}

export interface Insight {
  type: "win" | "bottleneck" | "opportunity" | "warning";
  title: string;
  description: string;
  action: RecommendationAction;
  impact: "high" | "medium" | "low";
  channel?: ChannelName;
}

export interface WeeklyReport {
  week: string;
  wins: string[];
  bottlenecks: string[];
  highLeverageActions: string[];
  changesVsLastWeek: string[];
}

export interface FunnelStep {
  name: string;
  value: number;
  rate?: number;
}
