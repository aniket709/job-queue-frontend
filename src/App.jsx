import React, { useEffect, useState, useCallback } from "react";
import { api, BASE_URL } from "./api.js";
import FlowRail from "./components/FlowRail.jsx";
import StatCards from "./components/StatCards.jsx";
import JobTable from "./components/JobTable.jsx";
import JobDrawer from "./components/JobDrawer.jsx";

const POLL_MS = 2000;

export default function App() {
  const [counts, setCounts] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedJob, setSelectedJob] = useState(null);
  const [connected, setConnected] = useState(true);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const [stats, jobList] = await Promise.all([
        api.getStats(),
        api.getJobs(statusFilter === "all" ? {} : { status: statusFilter }),
      ]);
      setCounts(stats.counts);
      setJobs(jobList);
      setConnected(true);
    } catch (err) {
      setConnected(false);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, POLL_MS);
    return () => clearInterval(interval);
  }, [refresh]);

  const handleSelectJob = async (job) => {
    setSelectedJob(job);
    try {
      const fresh = await api.getJob(job.id);
      setSelectedJob(fresh);
    } catch {
      // keep the stale row data if this fails
    }
  };

  const handleRetry = async (id) => {
    await api.retryJob(id);
    setSelectedJob(null);
    refresh();
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand}>
          <div style={styles.brandMark} />
          <span style={styles.brandName}>Conveyor</span>
        </div>
        <ConnectionBadge connected={connected} url={BASE_URL} />
      </header>

      <main style={styles.main}>
        <FlowRail counts={counts} />

        <div style={{ height: 20 }} />

        <StatCards counts={counts} />

        <div style={{ height: 20 }} />

        <JobTable
          jobs={jobs}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onSelectJob={handleSelectJob}
          loading={loading}
        />
      </main>

      <JobDrawer job={selectedJob} onClose={() => setSelectedJob(null)} onRetry={handleRetry} />
    </div>
  );
}

function ConnectionBadge({ connected, url }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        fontSize: 12,
        fontFamily: "var(--font-mono)",
        color: connected ? "var(--completed)" : "var(--dead)",
      }}
      title={url}
    >
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: connected ? "var(--completed)" : "var(--dead)",
        }}
      />
      {connected ? "connected" : "api unreachable"}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 32px",
    borderBottom: "1px solid var(--hairline)",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  brandMark: {
    width: 18,
    height: 18,
    borderRadius: 4,
    background: "linear-gradient(135deg, var(--active), var(--completed))",
  },
  brandName: {
    fontSize: 16,
    fontWeight: 600,
    letterSpacing: "-0.01em",
  },
  main: {
    maxWidth: 1000,
    width: "100%",
    margin: "0 auto",
    padding: "32px",
    flex: 1,
  },
};
