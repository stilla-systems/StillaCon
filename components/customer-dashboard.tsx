"use client";

import { useMemo, useState } from "react";
import { SignOutButton } from "@/components/sign-out-button";

type Section = "Overview" | "Buy Internet" | "My Wi-Fi Access" | "My Usage";

type CustomerDashboardProps = {
  fullName: string;
  email: string;
};

const plans = [
  { name: "Daily", price: 15, period: "24 hours", detail: "Great for a day out" },
  { name: "Weekly", price: 25, period: "7 days", detail: "Stay connected all week", popular: true },
  { name: "Monthly", price: 75, period: "30 days", detail: "Best for regular use" },
];

const history = [
  { place: "Osu Oxford Street", date: "Today, 10:42 AM", data: "2.1 GB", status: "Active" },
  { place: "Labone Junction", date: "Yesterday, 4:18 PM", data: "846 MB", status: "Ended" },
  { place: "Airport Residential", date: "1 Nov, 11:06 AM", data: "1.3 GB", status: "Ended" },
];

export function CustomerDashboard({ fullName, email }: CustomerDashboardProps) {
  const [section, setSection] = useState<Section>("Overview");
  const [selectedPlan, setSelectedPlan] = useState("Weekly");
  const [notice, setNotice] = useState("");

  const firstName = fullName.split(" ")[0] || "there";
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const activePlan = useMemo(
    () => plans.find((plan) => plan.name === selectedPlan) ?? plans[1],
    [selectedPlan]
  );

  function chooseSection(next: Section) {
    setSection(next);
    setNotice("");
  }

  function requestDemoCheckout() {
    setNotice(
      `${activePlan.name} plan selected (GHS ${activePlan.price}). This is a demo: no payment has been taken and no internet access has been activated.`
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="mark">S</span>Stilla<span>Con</span></div>
        <span className="caption">CUSTOMER WORKSPACE</span>
        <div className="account">
          <span className="avatar">{initials || "SC"}</span>
          <div><strong>{fullName}</strong><small>{email || "Customer account"}</small></div>
        </div>
        <nav aria-label="Main navigation">
          {([
            ["Overview", "⌂"],
            ["Buy Internet", "＋"],
            ["My Wi-Fi Access", "◉"],
            ["My Usage", "▥"],
          ] as [Section, string][]).map(([item, symbol]) => (
            <button
              key={item}
              className={section === item ? "active" : ""}
              onClick={() => chooseSection(item)}
              aria-current={section === item ? "page" : undefined}
            >
              <span>{symbol}</span>{item}
            </button>
          ))}
        </nav>
        <SignOutButton />
        <div className="support">
          <b>Need a hand?</b>
          <p>Our team is here to help with your StillaCon account and connection.</p>
          <a href="mailto:support@stillasystems.com">Contact support ↗</a>
          <small>STILLACON · CUSTOMER PORTAL</small>
        </div>
      </aside>

      <main className="main">
        <header>
          <span>Workspace / <b>{section}</b></span>
          <label><i /> Demo workspace</label>
        </header>

        <div className="content">
          <div className="welcome">
            <div>
              <span className="caption">CUSTOMER DASHBOARD</span>
              <h1>{section === "Overview" ? `Good morning, ${firstName}` : section}</h1>
              <p>{section === "Overview" ? "Your connection is ready when you are." : section === "Buy Internet" ? "Choose a plan for your next connection." : section === "My Wi-Fi Access" ? "Manage the device registered to your account." : "A look at your recent hotspot activity."}</p>
            </div>
            <small>Thursday, 3 December 2026</small>
          </div>

          {notice && <div className="message" role="status">{notice}<button onClick={() => setNotice("")} aria-label="Dismiss">×</button></div>}

          {section === "Overview" && (
            <>
              <div className="stats">
                <article><small>DATA USED THIS WEEK</small><strong>8.4 <em>GB</em></strong><p>Across participating StillaCon hotspots</p></article>
                <article><small>CONNECTED DEVICE</small><strong className="dev">iPhone 14</strong><p>1 of 1 registered device</p><button onClick={() => chooseSection("My Wi-Fi Access")}>Manage device ↗</button></article>
                <article><small>NEARBY HOTSPOTS</small><strong>12</strong><p>Participating locations across Accra</p><button onClick={() => setNotice("Hotspot map and live availability will appear when location services are connected.")}>Explore hotspots ↗</button></article>
              </div>
              <div className="columns">
                <section className="panel">
                  <h2>Weekly usage</h2><p>Your data consumption over the past 7 days</p>
                  <div className="chart" aria-label="Illustrative weekly data usage chart">
                    <div className="bars">{[42, 65, 52, 82, 58, 72, 48].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div>
                    <div className="days">{["Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu"].map(day => <span key={day}>{day}</span>)}</div>
                  </div>
                </section>
                <section className="panel">
                  <h2>Your registered device</h2><p>One active device at a time</p>
                  <div className="phone-row"><div className="phone">▯</div><div><b>iPhone 14</b><small>Registered device</small><em>● Demo device record</em></div></div>
                  <hr />
                  <p>Your subscription follows your registered device at participating StillaCon hotspots.</p>
                  <button className="outline" onClick={() => chooseSection("My Wi-Fi Access")}>Manage device</button>
                </section>
              </div>
              <section className="panel history">
                <h2>Recent connections <button className="link-button right" onClick={() => chooseSection("My Usage")}>View connection history ↗</button></h2>
                <p>Your latest hotspot sessions</p>
                <HistoryTable />
              </section>
            </>
          )}

          {section === "Buy Internet" && (
            <section className="panel plans">
              <h2>Choose your internet plan</h2>
              <p>One StillaCon subscription can be used at participating locations with your registered device.</p>
              <div className="plan-grid">
                {plans.map(plan => (
                  <button key={plan.name} className={`plan ${selectedPlan === plan.name ? "chosen" : ""}`} onClick={() => setSelectedPlan(plan.name)}>
                    {plan.popular && <span className="popular">POPULAR</span>}
                    <b>{plan.name}</b><strong>GHS {plan.price}</strong><span>{plan.period}</span><em>{selectedPlan === plan.name ? "✓ Selected" : "Select plan"}</em>
                    <small>{plan.detail}</small>
                  </button>
                ))}
              </div>
              <div className="notice">Demo checkout only. Payment processing and subscription activation are not connected yet.</div>
              <button className="primary" onClick={requestDemoCheckout}>Continue with {activePlan.name} plan · GHS {activePlan.price}</button>
            </section>
          )}

          {section === "My Wi-Fi Access" && (
            <section className="panel access">
              <h2>My Wi-Fi Access</h2><p>Your personal connection details</p>
              <div className="empty">
                <div>⌁</div><h3>No active Wi-Fi access yet</h3>
                <p>Once a subscription payment is verified and your device is authorized, your personal Wi-Fi access instructions will appear here.</p>
                <small>Access details are not generated in this demo</small>
                <p><button className="primary" onClick={() => chooseSection("Buy Internet")}>Browse internet plans</button></p>
              </div>
              <hr />
              <p><b>Registered device:</b> iPhone 14 · Demo record</p>
              <p><b>Device limit:</b> One authorized device at a time</p>
            </section>
          )}

          {section === "My Usage" && (
            <>
              <section className="panel">
                <h2>Usage summary</h2><p>Sample account activity for demonstration</p>
                <div className="usage">
                  <div><small>THIS WEEK</small><b>8.4 GB</b></div>
                  <div><small>THIS MONTH</small><b>24.6 GB</b></div>
                  <div><small>SESSIONS</small><b>18</b></div>
                </div>
              </section>
              <section className="panel history">
                <h2>Connection history</h2><p>Recent sample hotspot sessions</p><HistoryTable />
              </section>
            </>
          )}

          <footer><span>© 2026 Stilla Systems</span><span>Demo workspace · sample Ghana hotspot data</span></footer>
        </div>
      </main>
    </div>
  );
}

function HistoryTable() {
  return (
    <table>
      <thead><tr><th>LOCATION</th><th>DATE & TIME</th><th>DATA USED</th><th>STATUS</th></tr></thead>
      <tbody>{history.map((row) => (
        <tr key={row.place}><td><b>{row.place}</b></td><td>{row.date}</td><td>{row.data}</td><td><span className={row.status === "Active" ? "live" : "ended"}>{row.status}</span></td></tr>
      ))}</tbody>
    </table>
  );
}
