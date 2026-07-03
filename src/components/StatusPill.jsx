import React from "react";

const STATUS_STYLES = {
  pending: { color: "var(--pending)", bg: "var(--pending-bg)" },
  active: { color: "var(--active)", bg: "var(--active-bg)" },
  completed: { color: "var(--completed)", bg: "var(--completed-bg)" },
  dead: { color: "var(--dead)", bg: "var(--dead-bg)" },
  failed: { color: "var(--dead)", bg: "var(--dead-bg)" },
};

export default function StatusPill({ status }) {
  const s = STATUS_STYLES[status] || { color: "var(--ink-dim)", bg: "var(--surface-raised)" };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "3px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 500,
        color: s.color,
        background: s.bg,
        fontFamily: "var(--font-mono)",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.color }} />
      {status}
    </span>
  );
}
