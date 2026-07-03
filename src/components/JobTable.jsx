import React from "react";
import StatusPill from "./StatusPill.jsx";

const STATUS_TABS = ["all", "pending", "active", "completed", "dead"];

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const sec = Math.floor(diff / 1000);
  if (sec < 60) return `${sec}s ago`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  return `${Math.floor(hr / 24)}d ago`;
}

export default function JobTable({ jobs, statusFilter, onStatusFilterChange, onSelectJob, loading }) {
  return (
    <div style={styles.wrap}>
      <div style={styles.tabs}>
        {STATUS_TABS.map((s) => (
          <button
            key={s}
            onClick={() => onStatusFilterChange(s)}
            style={{
              ...styles.tab,
              ...(statusFilter === s ? styles.tabActive : {}),
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Job</th>
              <th style={styles.th}>Type</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Attempts</th>
              <th style={styles.th}>Updated</th>
            </tr>
          </thead>
          <tbody>
            {!loading && jobs.length === 0 && (
              <tr>
                <td colSpan={5} style={styles.empty}>
                  No jobs in this state yet. Enqueue one from the API, or seed some chaos jobs to see this fill up.
                </td>
              </tr>
            )}
            {jobs.map((job) => (
              <tr key={job.id} className="job-row" style={styles.row} onClick={() => onSelectJob(job)}>
                <td style={{ ...styles.td, fontFamily: "var(--font-mono)", color: "var(--ink-dim)" }}>
                  {job.id.slice(0, 8)}
                </td>
                <td style={styles.td}>{job.type}</td>
                <td style={styles.td}>
                  <StatusPill status={job.status} />
                </td>
                <td style={{ ...styles.td, fontFamily: "var(--font-mono)" }}>
                  {job.attempts}/{job.maxAttempts}
                </td>
                <td style={{ ...styles.td, color: "var(--ink-dim)" }}>{timeAgo(job.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    background: "var(--surface)",
    border: "1px solid var(--hairline)",
    borderRadius: "var(--radius-lg)",
    overflow: "hidden",
  },
  tabs: {
    display: "flex",
    gap: 4,
    padding: 12,
    borderBottom: "1px solid var(--hairline)",
  },
  tab: {
    background: "transparent",
    border: "1px solid transparent",
    color: "var(--ink-dim)",
    fontSize: 13,
    fontFamily: "var(--font-mono)",
    padding: "6px 12px",
    borderRadius: 6,
    textTransform: "capitalize",
  },
  tabActive: {
    background: "var(--surface-raised)",
    border: "1px solid var(--hairline-strong)",
    color: "var(--ink)",
  },
  tableWrap: {
    maxHeight: 480,
    overflowY: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 13,
  },
  th: {
    textAlign: "left",
    padding: "10px 20px",
    color: "var(--ink-faint)",
    fontWeight: 500,
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    position: "sticky",
    top: 0,
    background: "var(--surface)",
    borderBottom: "1px solid var(--hairline)",
  },
  td: {
    padding: "12px 20px",
    borderBottom: "1px solid var(--hairline)",
  },
  row: {
    cursor: "pointer",
    transition: "background 0.1s",
  },
  empty: {
    padding: "32px 20px",
    textAlign: "center",
    color: "var(--ink-faint)",
    fontSize: 13,
  },
};
