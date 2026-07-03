import React from "react";

export default function StatCards({ counts }) {
  const total = Object.values(counts || {}).reduce((a, b) => a + b, 0);
  const failRate = total > 0 ? (((counts?.dead ?? 0) / total) * 100).toFixed(1) : "0.0";

  const cards = [
    { label: "Total jobs", value: total.toLocaleString() },
    { label: "In flight", value: (counts?.active ?? 0).toLocaleString() },
    { label: "Dead-letter rate", value: `${failRate}%` },
  ];

  return (
    <div style={styles.row}>
      {cards.map((c) => (
        <div key={c.label} style={styles.card}>
          <div style={styles.value}>{c.value}</div>
          <div style={styles.label}>{c.label}</div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  row: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 12,
  },
  card: {
    background: "var(--surface)",
    border: "1px solid var(--hairline)",
    borderRadius: "var(--radius)",
    padding: "16px 18px",
  },
  value: {
    fontFamily: "var(--font-mono)",
    fontSize: 22,
    fontWeight: 600,
  },
  label: {
    fontSize: 12,
    color: "var(--ink-dim)",
    marginTop: 4,
  },
};
