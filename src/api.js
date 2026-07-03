const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export const api = {
  getStats: () => request("/stats"),
  getJobs: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/jobs${qs ? `?${qs}` : ""}`);
  },
  getJob: (id) => request(`/jobs/${id}`),
  retryJob: (id) => request(`/jobs/${id}/retry`, { method: "POST" }),
  enqueue: (type, payload, options = {}) =>
    request("/jobs", { method: "POST", body: JSON.stringify({ type, payload, ...options }) }),
};

export { BASE_URL };
