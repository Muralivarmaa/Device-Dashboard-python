// src/components/DashboardStats.jsx
import React from "react";

export default function DashboardStats({ devices = [] }) {
  const total = devices.length;
  const inUse = devices.filter(d => d.status === "in_use").length;
  const available = total - inUse;
  const percentUsed = total === 0 ? 0 : Math.round((inUse / total) * 100);
  const percentFree = 100 - percentUsed;

  return (
    <div className="stats-wrap">
      <div className="stats-row">
        <div className="stat-card"><div className="stat-label">TOTAL DEVICES</div><div className="stat-value">{total}</div></div>
        <div className="stat-card"><div className="stat-label">AVAILABLE</div><div className="stat-value">{available}</div></div>
        <div className="stat-card"><div className="stat-label">IN USE</div><div className="stat-value">{inUse}</div></div>
      </div>

      <div className="progress-wrap">
        <div className="progress-bar-bg" aria-hidden>
          <div className="progress-bar-used" style={{ width: `${percentUsed}%` }} title={`${percentUsed}% in use`} />
        </div>
        <div className="progress-label"><span>{percentFree}% Free</span><span>{percentUsed}% In Use</span></div>
      </div>
    </div>
  );
}
