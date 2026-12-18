import React, { useEffect, useState } from "react";
import { getJson } from "../services/api";

const sample = [
  { analysis_id: "sample-a", sender: "billing@secure-payments.co", subject: "Invoice payment overdue", risk_score: 91, classification: "High", analyzed_at: "2026-12-18T09:42:00Z" },
  { analysis_id: "sample-b", sender: "updates@northstar.example", subject: "Your weekly account summary", risk_score: 12, classification: "Low", analyzed_at: "2026-12-18T09:18:00Z" },
  { analysis_id: "sample-c", sender: "hr@company-portal.example", subject: "Action required: benefits update", risk_score: 58, classification: "Medium", analyzed_at: "2026-12-18T08:56:00Z" },
];
const when = value => value ? new Date(value).toLocaleString() : "—";

export default function History() {
  const [items, setItems] = useState(sample), [sampleMode, setSampleMode] = useState(true), [query, setQuery] = useState(""), [selected, setSelected] = useState(null), [error, setError] = useState("");
  useEffect(() => { getJson("/history").then(data => { setItems(data.items || []); setSampleMode(false); }).catch(err => setError(err.message)); }, []);
  const visible = items.filter(item => `${item.sender || ""} ${item.subject || ""} ${item.classification || ""}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="page-content"><div className="page-heading"><div><div className="eyebrow">ANALYSIS LOG</div><h1>History</h1><p>Review previous email analyses and their risk findings.</p></div><span className="count-badge">{visible.length} records</span></div>
    {error && <div className="notice">API unavailable — showing sample history data.</div>}
    <section className="panel history-panel"><div className="history-toolbar"><div className="search-box"><span>⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search sender, subject, or risk..." /></div><span className="table-note">{sampleMode ? "Sample data" : "Live records"}</span></div>
      <div className="table-scroll"><table><thead><tr><th>EMAIL</th><th>RISK SCORE</th><th>CLASSIFICATION</th><th>ANALYZED</th><th /></tr></thead><tbody>{visible.map((item, index) => <tr key={item.analysis_id || index}><td><div className="email-cell"><span className={`table-mail ${String(item.classification).toLowerCase()}`}>✉</span><div><strong>{item.subject || "(No subject)"}</strong><span>{item.sender || "Unknown sender"}</span></div></div></td><td><span className="score-number">{item.risk_score ?? "—"}<small>{item.risk_score != null ? "/100" : ""}</small></span></td><td><span className={`risk-pill ${String(item.classification || "unknown").toLowerCase()}`}>{item.classification || "Unknown"}</span></td><td className="date-cell">{when(item.analyzed_at)}</td><td><button className="row-action" onClick={() => setSelected(item)} aria-label="View details">↗</button></td></tr>)}</tbody></table></div>
      {!visible.length && <div className="empty-state">No analyses match your search.</div>}
    </section>
    {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><section className="detail-modal" onClick={event => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}>×</button><div className="eyebrow">ANALYSIS DETAIL</div><h2>{selected.subject || "Email analysis"}</h2><p>{selected.sender || "Unknown sender"}</p><div className="detail-score"><span>Risk score</span><strong>{selected.risk_score ?? "—"}<small>/100</small></strong><span className={`risk-pill ${String(selected.classification || "unknown").toLowerCase()}`}>{selected.classification || "Unknown"}</span></div><dl><dt>Analyzed</dt><dd>{when(selected.analyzed_at)}</dd><dt>Indicators</dt><dd>{selected.indicators?.length ? selected.indicators.map(x => typeof x === "string" ? x : x.description || x.type).join(", ") : "No indicator details available in history record."}</dd></dl></section></div>}
  </div>;
}
