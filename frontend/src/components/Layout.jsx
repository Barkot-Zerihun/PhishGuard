import React from "react";

export default function Layout({ active, onNavigate, children }) {
  const links = [["Dashboard", "dashboard"], ["History", "history"], ["Recommendations", "recommendations"]];
  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#dashboard" onClick={() => onNavigate("dashboard")}><span className="brand-mark">P</span><span>PhishGuard<small>SECURITY CENTER</small></span></a>
      <div className="nav-label">WORKSPACE</div>
      <nav>{links.map(([label, key]) => <button key={key} className={`nav-item ${active === key ? "selected" : ""}`} onClick={() => onNavigate(key)}><span className="nav-icon">{key === "dashboard" ? "▦" : key === "history" ? "◷" : "✦"}</span>{label}{active === key && <span className="nav-indicator" />}</button>)}</nav>
      <div className="sidebar-bottom"><span className="status-dot" /> API connected locally</div>
    </aside>
    <main className="main-area"><header className="topbar"><span>PHISHGUARD <span className="crumb">/ {active}</span></span><span className="user-chip"><span className="avatar">PG</span> Security workspace</span></header>{children}</main>
  </div>;
}
