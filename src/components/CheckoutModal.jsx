// src/components/CheckoutModal.jsx
import React, { useState, useEffect } from "react";

export default function CheckoutModal({ open, device, mode, onClose, onCheckout, onReturn }) {
  const [name, setName] = useState("");

  useEffect(() => {
    if (open && mode === "checkout") setName("");
  }, [open, mode, device]);

  if (!open || !device) return null;

  function submit() {
    if (mode === "checkout") {
      if (!name.trim()) return alert("Enter user name");
      onCheckout(device.id, name.trim());
    } else {
      onReturn(device.id);
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h3 style={{ margin: 0 }}>{mode === "checkout" ? `Check out ${device.name}` : `Return ${device.name}`}</h3>

        {mode === "checkout" && (
          <div style={{ marginTop: 12 }}>
            <label style={{ display: "block", marginBottom: 6 }}>User name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter user name" />
          </div>
        )}

        <div style={{ marginTop: 16, display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={onClose} className="btn-ghost">Cancel</button>
          <button onClick={submit} className="btn-primary">{mode === "checkout" ? "Check Out" : "Return"}</button>
        </div>
      </div>
    </div>
  );
}
