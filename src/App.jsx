import React, { useState } from "react";
import DeviceLabDashboard from "./components/DeviceLabDashboard";
import Sidebar from "./components/Sidebar";
import "./index.css";

export default function App() {
  const [filterKey, setFilterKey] = useState("all");

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar onSelect={(k) => setFilterKey(k)} />
      <main style={{ flex: 1 }}>
        <DeviceLabDashboard sidebarFilter={filterKey} />
      </main>
    </div>
  );
}
