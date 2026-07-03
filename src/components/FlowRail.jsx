import React from "react";

const STAGES = [
  { key: "pending", label: "Pending", color: "var(--pending)", bg: "var(--pending-bg)" },
  { key: "active", label: "Active", color: "var(--active)", bg: "var(--active-bg)" },
  { key: "completed", label: "Completed", color: "var(--completed)", bg: "var(--completed-bg)" },
  { key: "dead", label: "Dead letter", color: "var(--dead)", bg: "var(--dead-bg)" },
];

export default function FlowRail({ counts }) {
  return (
    <div style={styles.wrap}>
      {STAGES.map((stage, i) => (
        <React.Fragment key={stage.key}>
          <div style={styles.station}>
            <div style={{ ...styles.dot, background: stage.color }} />
            <div style={styles.stationBody}>
              <div style={{ ...styles.count, color: stage.color }}>
                {(counts?.[stage.key] ?? 0).toLocaleString()}
              </div>
              <div style={styles.label}>{stage.label}</div>
            </div>
          </div>
          {i < STAGES.length - 1 && (
            <div style={styles.track}>
              <div style={styles.trackLine} />
              <TrackPulse active={(counts?.[stage.key] ?? 0) > 0} />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function TrackPulse({ active }) {
  if (!active) return null;
  return (
    <div style={styles.pulseTrack}>
      <div style={styles.pulseDot} />
    </div>
  );
}

const styles = {
  wrap: {
    display: "flex",
    alignItems: "center",
    background: "var(--surface)",
    border: "1px solid var(--hairline)",
    borderRadius: "var(--radius-lg)",
    padding: "28px 32px",
  },
  station: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    flexShrink: 0,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    flexShrink: 0,
  },
  stationBody: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  count: {
    fontFamily: "var(--font-mono)",
    fontSize: 28,
    fontWeight: 600,
    lineHeight: 1,
  },
  label: {
    fontSize: 13,
    color: "var(--ink-dim)",
    letterSpacing: "0.02em",
  },
  track: {
    flex: 1,
    minWidth: 40,
    height: 2,
    margin: "0 20px",
    position: "relative",
  },
  trackLine: {
    position: "absolute",
    inset: 0,
    background: "var(--hairline-strong)",
  },
  pulseTrack: {
    position: "absolute",
    inset: 0,
    overflow: "hidden",
  },
  pulseDot: {
    position: "absolute",
    top: -3,
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "var(--active)",
    animation: "flowPulse 2.4s linear infinite",
  },
};

// Inject the keyframe once (avoids needing a separate CSS file for one rule)
if (typeof document !== "undefined" && !document.getElementById("flow-pulse-kf")) {
  const style = document.createElement("style");
  style.id = "flow-pulse-kf";
  style.textContent = `
    @keyframes flowPulse {
      0% { left: -8px; opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { left: 100%; opacity: 0; }
    }
    @media (prefers-reduced-motion: reduce) {
      * { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; }
    }
  `;
  document.head.appendChild(style);
}
