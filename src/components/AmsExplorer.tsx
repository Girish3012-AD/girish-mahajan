import { useState } from "react";
import { AMS_ARCHITECTURE_LAYERS, AMS_ROLE_DATA } from "../data/portfolio";

type RoleName = keyof typeof AMS_ROLE_DATA;

export function AmsExplorer() {
  const [role, setRole] = useState<RoleName>("Admin");
  const [layerId, setLayerId] = useState<(typeof AMS_ARCHITECTURE_LAYERS)[number]["id"]>("routes");

  const currentRole = AMS_ROLE_DATA[role];
  const currentLayer =
    AMS_ARCHITECTURE_LAYERS.find((l) => l.id === layerId) ?? AMS_ARCHITECTURE_LAYERS[0];

  return (
    <div>
      <div className="demo-box">
        <div className="field-label">Role Switcher Preview</div>
        <h2 className="section-heading" style={{ fontSize: "1.6rem", marginBottom: "10px" }}>
          Interactive portal walkthrough<span className="accent-dot">.</span>
        </h2>
        <div className="demo-banner">
          <strong>Synthetic demo data:</strong> GitHub Pages cannot run Flask/SQLite live, so this
          role switcher displays made-up student records mirroring each dashboard view.
        </div>

        <div className="segmented-control" role="tablist" aria-label="Academic Management System role" style={{ marginBottom: "18px" }}>
          {(Object.keys(AMS_ROLE_DATA) as RoleName[]).map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={role === r}
              className={`seg-btn ${role === r ? "seg-btn--active" : ""}`}
              onClick={() => setRole(r)}
            >
              {r}
            </button>
          ))}
        </div>

        <p style={{ margin: "0 0 16px", fontSize: "0.92rem", color: "var(--ink-secondary)" }}>
          {currentRole.summary}
        </p>

        <div style={{ overflowX: "auto", border: "1px solid var(--border)", borderRadius: "4px" }}>
          <table className="model-table">
            <thead>
              <tr>
                {currentRole.columns.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentRole.rows.map((row, idx) => (
                <tr key={`${role}-${idx}`}>
                  {row.map((cell, ci) => (
                    <td key={ci} className={ci > 1 ? "mono tabular" : undefined}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="demo-box">
        <div className="field-label">Architecture Layer Viewer</div>
        <h3 className="section-heading" style={{ fontSize: "1.45rem", marginBottom: "14px" }}>
          Routes → Services → Database<span className="accent-dot">.</span>
        </h3>

        <div className="arch-grid" role="tablist" aria-label="Architecture layers">
          {AMS_ARCHITECTURE_LAYERS.map((layer) => (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={layerId === layer.id}
              className={`arch-layer-btn ${layerId === layer.id ? "arch-layer-btn--active" : ""}`}
              onClick={() => setLayerId(layer.id)}
            >
              <div className="mono" style={{ fontSize: "0.7rem", color: "var(--accent-text)", marginBottom: "4px" }}>
                {layer.label}
              </div>
              <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>{layer.title}</div>
            </button>
          ))}
        </div>

        <div style={{ padding: "20px", border: "1px solid var(--border)", borderRadius: "4px", background: "var(--bg-alt)" }}>
          <p style={{ margin: "0 0 12px", fontSize: "0.92rem", color: "var(--ink-secondary)" }}>
            {currentLayer.description}
          </p>
          <ul style={{ margin: 0, paddingLeft: "18px", fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--ink-muted)", display: "flex", flexDirection: "column", gap: "6px" }}>
            {currentLayer.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
