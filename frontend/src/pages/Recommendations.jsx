import React from "react";

const advice = [
  ["01", "Pause before acting", "Urgent language can pressure you into mistakes. Verify the request through a separate, trusted channel.", "urgency"],
  ["02", "Protect your sign-in details", "Never enter your password from an unexpected email link. Open the service using a known address or saved app.", "credentials"],
  ["03", "Check links without opening them", "Be cautious with shortened or unfamiliar links. Contact the organization through details you already trust.", "links"],
  ["04", "Verify unexpected attachments", "Confirm an unexpected file with its sender before opening it, and never enable macros on request alone.", "attachments"],
  ["05", "Report suspicious messages", "Use your organization’s reporting process so security staff can check similar messages and protect others.", "report"],
];

export default function Recommendations() {
  return <div className="page-content"><div className="page-heading"><div><div className="eyebrow">AWARENESS CENTER</div><h1>Security recommendations</h1><p>Small habits that make suspicious emails easier to spot.</p></div></div>
    <section className="awareness-hero"><div className="hero-art"><div className="shield">✓</div><span className="orbit one">✦</span><span className="orbit two">↗</span></div><div><span className="hero-kicker">A MOMENT OF CAUTION GOES A LONG WAY</span><h2>Pause. Check. Verify.</h2><p>Phishing messages often imitate trusted people and services. Take a moment to check the details before you click, reply, or share information.</p></div></section>
    <div className="section-title"><div><div className="eyebrow">QUICK GUIDE</div><h2>Make safer choices</h2></div><span>5 practical habits</span></div>
    <div className="recommendation-grid">{advice.map(([number, title, body, type]) => <article className="recommendation-card" key={number}><div className={`rec-icon ${type}`}>{type === "urgency" ? "◷" : type === "credentials" ? "▣" : type === "links" ? "↗" : type === "attachments" ? "⌑" : "⚑"}</div><span className="rec-number">{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
    <div className="help-strip"><span className="help-icon">i</span><div><strong>Still unsure about a message?</strong><p>Do not interact with it yet. Ask your IT or security contact to review it.</p></div></div>
  </div>;
}
