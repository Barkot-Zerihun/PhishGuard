import React, { useEffect, useState } from "react";
import { getJson } from "../services/api";

const demo = { total_analyzed: 128, risk_counts: { Low: 72, Medium: 35, High: 21 }, recent_activity: [
  { analysis_id: "sample-1", sender: "billing@secure-payments.co", subject: "Invoice payment overdue", classification: "High", risk_score: 91, analyzed_at: "2026-12-18T09:42:00Z" },
  { analysis_id: "sample-2", sender: "updates@northstar.example", subject: "Your weekly account summary", classification: "Low", risk_score: 12, analyzed_at: "2026-12-18T09:18:00Z" },
  { analysis_id: "sample-3", sender: "hr@company-portal.example", subject: "Action required: benefits update", classification: "Medium", risk_score: 58, analyzed_at: "2026-12-18T08:56:00Z" },
] };

function RiskPill({ level }) { return <span className={`risk-pill ${String(level || "unknown").toLowerCase()}`}>{level || "Unknown"}</span>; }
function dateLabel(value) { if (!value) return "—"; const date = new Date(value); return Number.isNaN(date.valueOf()) ? value : date.toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); }

export default function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState(demo);
  const [source, setSource] = useState("sample");
  const [error, setError] = useState("");
  useEffect(() => { getJson("/dashboard/stats").then(data => { setStats(data); setSource("live"); }).catch(err => setError(err.message)); }, []);
  const counts = stats.risk_counts || {};
  const total = stats.total_analyzed || 0;
  const lowStop = total ? (counts.Low || 0) / total * 100 : 0;
  const mediumStop = lowStop + (total ? (counts.Medium || 0) / total * 100 : 0);
  return <div className="page-content">
    <div className="page-heading"><div><div className="eyebrow">OVERVIEW</div><h1>Good morning, team</h1><p>Here’s the latest on your email security activity.</p></div><button className="primary-button" onClick={() => onNavigate("history")}>View analysis history <span>→</span></button></div>
    {error && <div className="notice">API unavailable — showing sample dashboard data.</div>}
    <div className="metric-grid">
      <article className="metric-card total-card"><div className="metric-top"><span className="metric-label">Emails analyzed</span><span className="metric-icon blue">✉</span></div><div className="metric-number">{total.toLocaleString()}</div><div className="metric-foot"><span className="trend">↗</span> All-time analyses {source === "sample" && <span className="sample-tag">SAMPLE</span>}</div></article>
      {[['Low risk', 'Low', 'green', '⌄'], ['Medium risk', 'Medium', 'amber', '◇'], ['High risk', 'High', 'red', '⚠']].map(([label, key, color, icon]) => <article key={key} className="metric-card"><div className="metric-top"><span className="metric-label">{label}</span><span className={`metric-icon ${color}`}>{icon}</span></div><div className="metric-number">{(counts[key] || 0).toLocaleString()}</div><div className="metric-foot">{total ? Math.round((counts[key] || 0) / total * 100) : 0}% of analyzed emails</div></article>)}
    </div>
    <div className="content-grid"><section className="panel distribution"><div className="panel-heading"><div><h2>Risk distribution</h2><p>Breakdown of analyzed emails by risk level</p></div><span className="period-label">ALL TIME⌄</span></div><div className="distribution-body"><div className="donut-wrap"><div className="donut" style={{ background: `conic-gradient(#34b67a 0 ${lowStop}%, #f0af39 ${lowStop}% ${mediumStop}%, #e7655e ${mediumStop}% 100%)` }}><div className="donut-center"><strong>{total}</strong><span>TOTAL</span></div></div></div><div className="legend">{[['Low', 'green'], ['Medium', 'amber'], ['High', 'red']].map(([label, color]) => <div className="legend-row" key={label}><span className={`legend-dot ${color}`} /> <span>{label}</span><strong>{(counts[label] || 0).toLocaleString()}</strong></div>)}</div></div></section>
      <section className="panel activity"><div className="panel-heading"><div><h2>Recent activity</h2><p>Your latest email analyses</p></div><button className="text-button" onClick={() => onNavigate("history")}>View all →</button></div><div className="activity-list">{(stats.recent_activity || []).slice(0, 4).map((item, index) => <div className="activity-row" key={item.analysis_id || index}><span className={`activity-icon ${String(item.classification).toLowerCase()}`}>✉</span><div className="activity-info"><strong>{item.subject || "Email analysis"}</strong><span>{item.sender || "Sender unavailable"}</span></div><div className="activity-meta"><RiskPill level={item.classification} /><time>{dateLabel(item.analyzed_at)}</time></div></div>)}{!stats.recent_activity?.length && <div className="empty-state">No analyses yet. New email analyses will show here.</div>}</div></section></div>
    <div className="awareness-strip"><span className="awareness-icon">✦</span><div><strong>Security tip</strong><p>Unexpected urgency is a common pressure tactic. Verify requests through a separate, trusted channel before acting.</p></div><span className="strip-arrow">↗</span></div>
  </div>;
}
