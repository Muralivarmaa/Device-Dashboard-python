// src/components/DeviceLabDashboard.jsx
import React, { useEffect, useState } from "react";
import DeviceCard from "./DeviceCard";
import CheckoutModal from "./CheckoutModal";
import DashboardStats from "./DashboardStats";
import "../index.css";

export default function DeviceLabDashboard({ devices: initialDevices = null, sidebarFilter = "all" }) {
  // sample data (all available / no 'Sanju')
  const sample = [
    { id: 1, name: "iPhone 15 Pro", status: "available", user: "", icon: "🍎" },
    { id: 2, name: "iPhone 14", status: "available", user: "", icon: "🍎" },
    { id: 3, name: "iPad Pro 12.9", status: "available", user: "", icon: "📱" },
    { id: 4, name: "Samsung S24 Ultra", status: "available", user: "", icon: "🤖" },
    { id: 5, name: "Google Pixel 8", status: "available", user: "", icon: "G" },
    { id: 6, name: "MacBook Air M2", status: "available", user: "", icon: "💻" },
    { id: 7, name: "Windows Surface", status: "available", user: "", icon: "🪟" },
    { id: 8, name: "Test Tablet A", status: "available", user: "", icon: "🔲" }
  ];

  const [devices, setDevices] = useState(initialDevices ?? sample);
  const [selected, setSelected] = useState(null);
  const [modalType, setModalType] = useState(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    let mounted = true;
    async function fetchDevices() {
      try {
        setLoading(true);
        const res = await fetch("/api/devices");
        if (!res.ok) throw new Error("no api");
        const data = await res.json();
        if (mounted && Array.isArray(data)) {
          setDevices(data);
          setAnimationKey(k => k + 1);
        }
      } catch {}
      finally { if (mounted) setLoading(false); }
    }
    fetchDevices();
    const id = setInterval(fetchDevices, 20000);
    return () => { mounted = false; clearInterval(id); };
  }, []);

  function openModal(device, type) { setSelected(device); setModalType(type); }
  function closeModal() { setSelected(null); setModalType(null); }

  function handleCheckout(deviceId, userName) {
    setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, status: "in_use", user: userName } : d));
    closeModal();
    setAnimationKey(k => k + 1);
  }
  function handleReturn(deviceId) {
    setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, status: "available", user: "" } : d));
    closeModal();
    setAnimationKey(k => k + 1);
  }

  function filterBySidebar(list, f) {
    if (f === "available") return list.filter(d => d.status !== "in_use");
    if (f === "inuse") return list.filter(d => d.status === "in_use");
    return list;
  }
  const afterSidebar = filterBySidebar(devices, sidebarFilter);
  const filteredDevices = afterSidebar.filter(d =>
    (d.name || "").toLowerCase().includes(query.toLowerCase()) ||
    (d.user || "").toLowerCase().includes(query.toLowerCase())
  );

  function SearchBar({ value, onChange }) {
    return (
      <div style={{ margin: "12px 22px", display: "flex", gap: 8, alignItems: "center" }}>
        <input value={value} onChange={e => onChange(e.target.value)} placeholder="Search by device or user..."
          style={{ flex: 1, padding: "10px 12px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", color: "#fff" }} />
        <button onClick={() => onChange("")} style={{ padding: "10px 12px", borderRadius: 8, border: "none", background: "rgba(255,255,255,0.03)", color: "#fff", cursor: "pointer" }}>Clear</button>
      </div>
    );
  }

  return (
    <div className="app-root">
      <header className="header" style={{ alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <h1 className="title">DeviceLab Dashboard</h1>
          <div className="subtitle">Manage devices — check out & return</div>
        </div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ color: "#9fc9b8", fontWeight: 700 }}>{loading ? "Refreshing..." : `Inventory: ${devices.length} Devices`}</div>
        </div>
      </header>

      <DashboardStats devices={devices} />

      <SearchBar value={query} onChange={setQuery} />

      <div className="device-grid">
        {filteredDevices.map((d, i) => (
          <div key={`${animationKey}-${d.id}`} className="animated-entry" style={{ animationDelay: `${i * 60}ms` }}>
            <DeviceCard device={d} onCheckout={() => openModal(d, "checkout")} onReturn={() => openModal(d, "return")} />
          </div>
        ))}

        {filteredDevices.length === 0 && (
          <div style={{ gridColumn: "1 / -1", padding: 24, color: "var(--text-weak)" }}>No devices match your search.</div>
        )}
      </div>

      <CheckoutModal open={modalType !== null} device={selected} mode={modalType} onClose={closeModal} onCheckout={handleCheckout} onReturn={handleReturn} />
    </div>
  );
}
