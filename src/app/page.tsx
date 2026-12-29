"use client";

import { useState } from "react";
import { ArrowDownIcon, ArrowUpIcon, MailIcon, MegaphoneIcon, PlayIcon } from "@/components/Icons";

type Period = "week" | "month";
type FeedType = "crm" | "social" | "video";
type FeedFilter = "all" | FeedType;

type Kpi = { label: string; value: string; delta: string; up: boolean };

const KPI_DATA: Record<Period, Kpi[]> = {
  week: [
    { label: "New Leads", value: "18", delta: "+12%", up: true },
    { label: "Deals Advanced", value: "6", delta: "+3", up: true },
    { label: "Social Engagement", value: "4.2%", delta: "+0.4pt", up: true },
    { label: "Avg. Video Watch", value: "62%", delta: "+5pt", up: true },
  ],
  month: [
    { label: "New Leads", value: "74", delta: "+9%", up: true },
    { label: "Deals Advanced", value: "22", delta: "-2", up: false },
    { label: "Social Engagement", value: "3.8%", delta: "-0.2pt", up: false },
    { label: "Avg. Video Watch", value: "58%", delta: "+2pt", up: true },
  ],
};

const CHART_DATA: Record<Period, { values: number[]; labels: string[]; caption: string }> = {
  week: {
    values: [40, 55, 35, 70, 50, 85, 65],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    caption: "Last 7 days",
  },
  month: {
    values: [30, 45, 60, 50, 75, 68, 90],
    labels: ["Wk1", "Wk2", "Wk3", "Wk4", "Wk5", "Wk6", "Wk7"],
    caption: "Last 6 weeks",
  },
};

const FEED: { type: FeedType; source: string; text: string; time: string }[] = [
  { type: "crm", source: "EngageBay", text: "New contact added — Dana Reyes", time: "2h ago" },
  { type: "social", source: "Hootsuite", text: 'Post published — "5 tips for onboarding" — 340 likes', time: "3h ago" },
  { type: "video", source: "Vidyard", text: "Demo video watched to 80% — Marcus Chen", time: "4h ago" },
  { type: "crm", source: "EngageBay", text: "Deal moved to Proposal — Whitmore Co.", time: "5h ago" },
  { type: "social", source: "Hootsuite", text: "New comment on LinkedIn post", time: "6h ago" },
  { type: "video", source: "Vidyard", text: "Onboarding video watched to 100% — Priya Shah", time: "8h ago" },
  { type: "crm", source: "EngageBay", text: "Email campaign sent — Q3 Newsletter (1,204 recipients)", time: "1d ago" },
  { type: "social", source: "Hootsuite", text: "Follower growth — +18 today", time: "1d ago" },
  { type: "crm", source: "EngageBay", text: "New contact added — Leo Park", time: "1d ago" },
  { type: "video", source: "Vidyard", text: "Product tour watched to 45% — Ana Ruiz", time: "2d ago" },
];

const FEED_ICON: Record<FeedType, React.FC<{ size?: number; className?: string }>> = {
  crm: MailIcon,
  social: MegaphoneIcon,
  video: PlayIcon,
};

export default function OverviewPage() {
  const [period, setPeriod] = useState<Period>("week");
  const [filter, setFilter] = useState<FeedFilter>("all");

  const kpis = KPI_DATA[period];
  const chart = CHART_DATA[period];
  const feedItems = filter === "all" ? FEED : FEED.filter((f) => f.type === filter);

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <div className="page-title">Overview</div>
          <div className="client-pill">Acme Co.</div>
        </div>
        <div className="seg">
          <button className={period === "week" ? "active" : ""} onClick={() => setPeriod("week")}>
            This week
          </button>
          <button className={period === "month" ? "active" : ""} onClick={() => setPeriod("month")}>
            This month
          </button>
        </div>
      </div>

      <div className="content">
        <div className="kpi-row">
          {kpis.map((k) => (
            <div className="kpi-tile" key={k.label}>
              <div className="kpi-label">{k.label}</div>
              <div className="kpi-value">{k.value}</div>
              <div className="kpi-delta" style={{ color: k.up ? "#15803D" : "#B42318" }}>
                {k.up ? <ArrowUpIcon /> : <ArrowDownIcon />} {k.delta}{" "}
                <span className="vs">vs. last period</span>
              </div>
            </div>
          ))}
        </div>

        <div className="split">
          <div className="card chart-card">
            <div className="chart-head">
              <div className="chart-title">Cross-channel engagement</div>
              <div className="chart-period">{chart.caption}</div>
            </div>
            <div className="bars">
              {chart.values.map((v, i) => (
                <div className="bar-col" key={chart.labels[i]}>
                  <div className="bar" style={{ height: `${v}%` }} />
                  <div className="bar-label">{chart.labels[i]}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card feed-card">
            <div className="card-title">Activity</div>
            <div className="chips">
              {([
                ["all", "All"],
                ["crm", "EngageBay"],
                ["social", "Hootsuite"],
                ["video", "Vidyard"],
              ] as [FeedFilter, string][]).map(([value, label]) => (
                <button
                  key={value}
                  className={`chip${filter === value ? " active" : ""}`}
                  onClick={() => setFilter(value)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="feed-list">
              {feedItems.map((f, i) => {
                const Icon = FEED_ICON[f.type];
                return (
                  <div className="feed-row" key={`${f.type}-${i}`}>
                    <div className={`feed-icon ${f.type}`}>
                      <Icon />
                    </div>
                    <div>
                      <div className="feed-text">{f.text}</div>
                      <div className="feed-meta">
                        {f.source} · {f.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
