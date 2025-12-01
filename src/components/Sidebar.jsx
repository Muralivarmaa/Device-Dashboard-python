// src/components/Sidebar.jsx
import React, { useState } from "react";

export default function Sidebar({ onSelect }) {
  const [open, setOpen] = useState(true);

  const nav = [
    { key: "all", label: "All Devices", icon: "📱" },
    { key: "available", label: "Available", icon: "✅" },
    { key: "inuse", label: "In Use", icon: "⏳" },
    { key: "settings", label: "Settings", icon: "⚙️" },
  ];

  function handleClick(k) {
    if (onSelect) onSelect(k);
  }

  return (
    <aside className={`sidebar ${open ? "sidebar-open" : "sidebar-collapsed"}`} aria-label="Main navigation">
      <div className="sidebar-top">
        <button className="sidebar-toggle" aria-pressed={open} onClick={() => setOpen(v => !v)} title={open ? "Collapse" : "Expand"}>
          {open ? "«" : "»"}
        </button>
        {open && <div className="sidebar-brand">DeviceLab</div>}
      </div>

      <nav className="sidebar-nav">
        {nav.map(item => (
          <button key={item.key} className="nav-item" onClick={() => handleClick(item.key)} title={item.label}>
            <span className="nav-icon" aria-hidden>{item.icon}</span>
            {open && <span className="nav-label">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        {open ? "Version 1 — DeviceLab" : "v1"}
      </div>
    </aside>
  );
}
