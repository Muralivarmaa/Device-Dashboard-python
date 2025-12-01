// src/components/DeviceCard.jsx
import React from "react";

export default function DeviceCard({ device, onCheckout, onReturn }) {
  const isInUse = device.status === "in_use";
  const accentClass = isInUse ? "accent-inuse" : "accent-available";

  return (
    <div className={`device-card ${accentClass}`}>
      <div className="card-header">
        <div className="device-icon">{device.icon || "📱"}</div>
        <div className="device-title">
          <div className="name">{device.name}</div>
          <div className="subtitle">{device.user || "No active user"}</div>
        </div>
        <div className="status-badge">{isInUse ? "IN USE" : "AVAILABLE"}</div>
      </div>

      <div className="card-body">
        <button className={`cta ${isInUse ? "return" : "checkout"}`} onClick={isInUse ? onReturn : onCheckout}>
          {isInUse ? "Return Device" : "Check Out"}
        </button>
      </div>
    </div>
  );
}
