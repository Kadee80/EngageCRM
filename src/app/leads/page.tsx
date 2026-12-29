"use client";

import { useState } from "react";
import { CheckIcon, ChevronRightIcon, InfoIcon, SearchIcon } from "@/components/Icons";

type Stage = "New" | "Qualified" | "Proposal" | "Negotiation";

type Contact = {
  id: number;
  name: string;
  initials: string;
  stage: Stage;
  lastLabel: string;
  lastDate: string;
  score: number;
  suggestedAction: string;
  timeline: { text: string; time: string }[];
};

const STAGE_STYLES: Record<Stage, { bg: string; color: string }> = {
  New: { bg: "#EEF0FE", color: "#4338CA" },
  Qualified: { bg: "#E8F5EC", color: "#15803D" },
  Proposal: { bg: "#FDF1E4", color: "#B45309" },
  Negotiation: { bg: "#FBEAE9", color: "#B42318" },
};

const AVATAR_PALETTE = ["#4338CA", "#0F766E", "#B45309", "#BE123C", "#0369A1"];

const CONTACTS: Contact[] = [
  {
    id: 1,
    name: "Dana Reyes",
    initials: "DR",
    stage: "Proposal",
    lastLabel: 'Opened "Pricing follow-up"',
    lastDate: "2h ago",
    score: 88,
    suggestedAction: "Send proposal walkthrough video",
    timeline: [
      { text: 'Opened "Pricing follow-up" email', time: "2h ago" },
      { text: "Clicked pricing page link", time: "1d ago" },
      { text: "Deal moved to Proposal", time: "3d ago" },
    ],
  },
  {
    id: 2,
    name: "Marcus Chen",
    initials: "MC",
    stage: "Negotiation",
    lastLabel: "Watched 80% of Product Demo",
    lastDate: "4h ago",
    score: 92,
    suggestedAction: "Schedule closing call",
    timeline: [
      { text: 'Watched 80% of "Product Demo"', time: "4h ago" },
      { text: "Replied to negotiation email", time: "2d ago" },
    ],
  },
  {
    id: 3,
    name: "Priya Shah",
    initials: "PS",
    stage: "Qualified",
    lastLabel: "Watched 100% of Onboarding Overview",
    lastDate: "8h ago",
    score: 81,
    suggestedAction: "Introduce to CSM",
    timeline: [
      { text: 'Watched 100% of "Onboarding Overview"', time: "8h ago" },
      { text: "Opened welcome email", time: "4d ago" },
    ],
  },
  {
    id: 4,
    name: "Sarah Whitmore",
    initials: "SW",
    stage: "Proposal",
    lastLabel: 'Clicked "Contract terms" link',
    lastDate: "1d ago",
    score: 76,
    suggestedAction: "Confirm signer",
    timeline: [
      { text: 'Clicked "Contract terms" link', time: "1d ago" },
      { text: "Deal moved to Proposal", time: "5d ago" },
    ],
  },
  {
    id: 5,
    name: "Tomas Rivera",
    initials: "TR",
    stage: "Negotiation",
    lastLabel: "Watched 90% of ROI Calculator walkthrough",
    lastDate: "5h ago",
    score: 85,
    suggestedAction: "Send updated quote",
    timeline: [
      { text: 'Watched 90% of "ROI Calculator walkthrough"', time: "5h ago" },
      { text: "Requested updated quote", time: "2d ago" },
    ],
  },
  {
    id: 6,
    name: "Leo Park",
    initials: "LP",
    stage: "New",
    lastLabel: 'Opened "Welcome series #2"',
    lastDate: "1d ago",
    score: 54,
    suggestedAction: "Send case study",
    timeline: [
      { text: 'Opened "Welcome series #2"', time: "1d ago" },
      { text: "New contact added", time: "6d ago" },
    ],
  },
  {
    id: 7,
    name: "Ana Ruiz",
    initials: "AR",
    stage: "Qualified",
    lastLabel: "Watched 45% of Product Tour",
    lastDate: "2d ago",
    score: 47,
    suggestedAction: "Follow up with tour recap",
    timeline: [{ text: 'Watched 45% of "Product Tour"', time: "2d ago" }],
  },
  {
    id: 8,
    name: "Jordan Blake",
    initials: "JB",
    stage: "New",
    lastLabel: "Opened newsletter",
    lastDate: "3d ago",
    score: 22,
    suggestedAction: "Nurture — no action needed yet",
    timeline: [
      { text: "Opened monthly newsletter", time: "3d ago" },
      { text: "New contact added", time: "9d ago" },
    ],
  },
];

function scoreColor(score: number) {
  if (score >= 70) return "#15803D";
  if (score >= 40) return "#B45309";
  return "#98A2B3";
}

const SCORE_TOOLTIP =
  "Score combines EngageBay email opens/clicks and Vidyard watch time. Hootsuite social engagement isn't attributable to individual contacts yet, so it isn't part of this score.";

export default function LeadsPage() {
  const [sortDesc, setSortDesc] = useState(true);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [logged, setLogged] = useState<Set<number>>(new Set());

  const sorted = [...CONTACTS].sort((a, b) => (sortDesc ? b.score - a.score : a.score - b.score));

  function toggleLogged(id: number) {
    setLogged((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <>
      <div className="topbar">
        <div className="topbar-left">
          <div className="page-title">Leads</div>
          <div className="count-note">{sorted.length} contacts, ranked by engagement</div>
        </div>
        <div className="search">
          <SearchIcon />
          Search contacts…
        </div>
      </div>

      <div className="content">
        <div className="card table-card">
          <div className="cols head-row">
            <div />
            <div>Contact</div>
            <div>Stage</div>
            <div>Last Engagement</div>
            <button className="sort-head" onClick={() => setSortDesc((d) => !d)}>
              Score
              {sortDesc ? (
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#98A2B3" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#98A2B3" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 15 6-6 6 6" />
                </svg>
              )}
              <span className="tip" title={SCORE_TOOLTIP}>
                <InfoIcon />
              </span>
            </button>
            <div>Suggested Action</div>
          </div>

          <div className="body-scroll">
            {sorted.map((c, i) => {
              const stageStyle = STAGE_STYLES[c.stage];
              const avatarColor = AVATAR_PALETTE[i % AVATAR_PALETTE.length];
              const isOpen = expandedId === c.id;
              const isLogged = logged.has(c.id);
              const sc = scoreColor(c.score);

              return (
                <div key={c.id}>
                  <div className="cols lead-row">
                    <button
                      className={`caret-btn${isOpen ? " open" : ""}`}
                      onClick={() => setExpandedId(isOpen ? null : c.id)}
                      aria-label={isOpen ? "Collapse" : "Expand"}
                    >
                      <ChevronRightIcon />
                    </button>
                    <div className="who">
                      <div className="avatar" style={{ background: `${avatarColor}1f`, color: avatarColor }}>
                        {c.initials}
                      </div>
                      <div className="name">{c.name}</div>
                    </div>
                    <div>
                      <span className="stage-pill" style={{ background: stageStyle.bg, color: stageStyle.color }}>
                        {c.stage}
                      </span>
                    </div>
                    <div className="last-eng">
                      {c.lastLabel}
                      <div className="last-date">{c.lastDate}</div>
                    </div>
                    <div className="score-cell">
                      <div className="score-num" style={{ color: sc }}>
                        {c.score}
                      </div>
                      <div className="score-track">
                        <div className="score-fill" style={{ width: `${c.score}%`, background: sc }} />
                      </div>
                    </div>
                    <div>
                      <button
                        className={`log-btn${isLogged ? " logged" : ""}`}
                        onClick={() => toggleLogged(c.id)}
                      >
                        {isLogged && <CheckIcon />} {isLogged ? "Logged" : "Log Task"}
                      </button>
                    </div>
                  </div>
                  <div className={`detail${isOpen ? " open" : ""}`}>
                    <div className="detail-head">Engagement timeline · {c.suggestedAction}</div>
                    {c.timeline.map((ev, idx) => (
                      <div className="detail-ev" key={idx}>
                        <span className="dot" />
                        {ev.text} <span style={{ color: "#9AA3B2" }}>· {ev.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
