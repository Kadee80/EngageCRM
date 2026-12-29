"use client";

import { useState } from "react";
import { DownloadIcon, MailIcon, MegaphoneIcon, PlayIcon, SendIcon } from "@/components/Icons";

type Period = "month" | "last";
type Tab = "view" | "edit";

const DATA: Record<
  Period,
  {
    title: string;
    leads: string;
    leadsDelta: string;
    engagement: string;
    engagementDelta: string;
    videoViews: string;
    videoDelta: string;
    bars: number[];
  }
> = {
  month: {
    title: "September 2026",
    leads: "74",
    leadsDelta: "+9% vs last month",
    engagement: "3.8%",
    engagementDelta: "+0.3pt vs last month",
    videoViews: "312",
    videoDelta: "+18% vs last month",
    bars: [50, 62, 58, 70, 65, 80],
  },
  last: {
    title: "August 2026",
    leads: "68",
    leadsDelta: "+4% vs prior month",
    engagement: "3.5%",
    engagementDelta: "+0.1pt vs prior month",
    videoViews: "264",
    videoDelta: "+9% vs prior month",
    bars: [45, 55, 50, 62, 58, 65],
  },
};

const DEFAULT_COMMENTARY =
  "Strong month across the board, video engagement continues to climb as more prospects watch the full product demo before their sales call. Lead volume from paid social held steady, and email open rates ticked up following the subject-line test we ran in early September.";

export default function ReportsPage() {
  const [period, setPeriod] = useState<Period>("month");
  const [tab, setTab] = useState<Tab>("view");
  const [exported, setExported] = useState(false);
  const [sent, setSent] = useState(false);
  const [commentary, setCommentary] = useState(DEFAULT_COMMENTARY);

  const d = DATA[period];

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <div className="page-title">Client Report</div>
          <div className="seg">
            <button className={period === "month" ? "active" : ""} onClick={() => setPeriod("month")}>
              This month
            </button>
            <button className={period === "last" ? "active" : ""} onClick={() => setPeriod("last")}>
              Last month
            </button>
          </div>
        </div>
        <div className="topbar-right">
          <div className="seg">
            <button className={tab === "view" ? "active" : ""} onClick={() => setTab("view")}>
              Client View
            </button>
            <button className={tab === "edit" ? "active" : ""} onClick={() => setTab("edit")}>
              Edit Notes
            </button>
          </div>
          <button className={`btn-line${exported ? " done" : ""}`} onClick={() => setExported((v) => !v)}>
            <DownloadIcon />
            {exported ? "Exported" : "Export PDF"}
          </button>
          <button className="btn-accent" onClick={() => setSent((v) => !v)}>
            <SendIcon />
            {sent ? "Sent to client" : "Send to client"}
          </button>
        </div>
      </div>

      <div className="content">
        <div className="banner">
          <div className="logo-slot">LOGO</div>
          <div>
            <div className="banner-title">{d.title} Results — Acme Co.</div>
            <div className="banner-sub">
              Prepared by Mark · engagement summary across EngageBay, Hootsuite &amp; Vidyard
            </div>
          </div>
        </div>

        <div className="report-kpi-row">
          <div className="kpi-tile">
            <div className="kpi-label">Leads Generated</div>
            <div className="kpi-value">{d.leads}</div>
            <div className="kpi-delta" style={{ color: "#15803D" }}>
              {d.leadsDelta}
            </div>
          </div>
          <div className="kpi-tile">
            <div className="kpi-label">Engagement Rate</div>
            <div className="kpi-value">{d.engagement}</div>
            <div className="kpi-delta" style={{ color: "#15803D" }}>
              {d.engagementDelta}
            </div>
          </div>
          <div className="kpi-tile">
            <div className="kpi-label">Video Views</div>
            <div className="kpi-value">{d.videoViews}</div>
            <div className="kpi-delta" style={{ color: "#15803D" }}>
              {d.videoDelta}
            </div>
          </div>
        </div>

        <div className="split">
          <div className="report-card">
            <div className="card-title">Top-performing content</div>
            <div className="top-item">
              <div className="top-icon" style={{ background: "#FDF1E4", color: "#B45309" }}>
                <MegaphoneIcon size={18} />
              </div>
              <div>
                <div className="top-title">&quot;5 tips for onboarding new customers&quot;</div>
                <div className="top-sub">Hootsuite · 340 likes · 28 shares</div>
              </div>
            </div>
            <div className="top-item">
              <div className="top-icon" style={{ background: "#E8F5EC", color: "#15803D" }}>
                <PlayIcon size={18} />
              </div>
              <div>
                <div className="top-title">Product Demo — full walkthrough</div>
                <div className="top-sub">Vidyard · 312 views · 71% avg. completion</div>
              </div>
            </div>
            <div className="top-item">
              <div className="top-icon" style={{ background: "#EEF0FE", color: "#4338CA" }}>
                <MailIcon size={18} />
              </div>
              <div>
                <div className="top-title">Q3 Newsletter</div>
                <div className="top-sub">EngageBay · 1,204 sent · 34% open rate</div>
              </div>
            </div>
          </div>

          <div className="report-card">
            <div className="card-title">Lead volume trend</div>
            <div className="bars">
              {d.bars.map((h, i) => (
                <div className="bar-col" key={i}>
                  <div className="bar" style={{ height: `${h}%` }} />
                  <div className="bar-label">Wk{i + 1}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="report-card">
          <div className="card-title">Notes for this report</div>
          {tab === "view" ? (
            <div className="notes-view">{commentary}</div>
          ) : (
            <div className="notes-edit">
              <textarea value={commentary} onChange={(e) => setCommentary(e.target.value)} />
              <div className="notes-hint">Draft copy — edit before sending to the client.</div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
