import React, { useState } from "react";
import StatusPill from "./StatusPill.jsx";

export default function JobDrawer({ job, onClose, onRetry }) {
  const [retrying, setRetrying] = useState(false);

  if (!job) return null;

  const handleRetry = async () => {
    setRetrying(true);
    try {
      await onRetry(job.id);
    } finally {
      setRetrying(false);
    }
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.drawer} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <div>
            <div style={styles.jobId}>{job.id}</div>
            <div style={{ marginTop: 8 }}>
              <StatusPill status={job.status} />
            </div>
          </div>
          <button onClick={onClose} style={styles.closeBtn} aria-label="Close">
            <i className="ti ti-x" />
          </button>
        </div>

        <Section label="Type">
          <span style={styles.mono}>{job.type}</span>
        </Section>

        <Section label="Attempts">
          <span style={styles.mono}>
            {job.attempts} / {job.maxAttempts}
          </span>
        </Section>

        <Section label="Scheduled to run at">
          <span style={styles.mono}>{new Date(job.runAt).toLocaleString()}</span>
        </Section>

        <Section label="Last updated">
          <span style={styles.mono}>{new Date(job.updatedAt).toLocaleString()}</span>
        </Section>

        {job.lockedBy && (
          <Section label="Locked by">
            <span style={styles.mono}>{job.lockedBy}</span>
          </Section>
        )}

        <Section label="Payload">
          <pre style={styles.pre}>{JSON.stringify(job.payload, null, 2)}</pre>
        </Section>

        {job.lastError && (
          <Section label="Last error">
            <pre style={{ ...styles.pre, color: "var(--dead)", borderColor: "var(--dead)" }}>
              {job.lastError}
            </pre>
          </Section>
        )}

        {job.status === "dead" && (
          <button style={styles.retryBtn} onClick={handleRetry} disabled={retrying}>
            <i className="ti ti-refresh" style={{ fontSize: 16 }} />
            {retrying ? "Retrying…" : "Retry job"}
          </button>
        )}
      </div>
    </div>
  );
}

function Section({ label, children }) {
  return (
    <div style={styles.section}>
      <div style={styles.sectionLabel}>{label}</div>
      {children}
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "flex-end",
    zIndex: 50,
  },
  drawer: {
    width: 420,
    maxWidth: "90vw",
    height: "100%",
    background: "var(--surface)",
    borderLeft: "1px solid var(--hairline)",
    padding: 28,
    overflowY: "auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  jobId: {
    fontFamily: "var(--font-mono)",
    fontSize: 14,
    color: "var(--ink)",
    wordBreak: "break-all",
  },
  closeBtn: {
    background: "transparent",
    border: "1px solid var(--hairline)",
    borderRadius: 6,
    width: 30,
    height: 30,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "var(--ink-dim)",
    flexShrink: 0,
  },
  section: {
    marginBottom: 18,
  },
  sectionLabel: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    color: "var(--ink-faint)",
    marginBottom: 6,
  },
  mono: {
    fontFamily: "var(--font-mono)",
    fontSize: 13,
  },
  pre: {
    background: "var(--void)",
    border: "1px solid var(--hairline)",
    borderRadius: 6,
    padding: 12,
    fontSize: 12,
    fontFamily: "var(--font-mono)",
    color: "var(--ink-dim)",
    margin: 0,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    maxHeight: 200,
    overflowY: "auto",
  },
  retryBtn: {
    width: "100%",
    marginTop: 12,
    padding: "10px 16px",
    background: "var(--dead-bg)",
    border: "1px solid var(--dead)",
    color: "var(--dead)",
    borderRadius: 6,
    fontSize: 13,
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
};
