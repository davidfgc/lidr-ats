"use client";

import { useState } from "react";

type ComponentStatus = { status: "ok" | "error"; detail?: string };

type HealthResponse = {
  status: "ok" | "degraded";
  components: {
    api: ComponentStatus;
    database: ComponentStatus;
  };
};

export default function Home() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function check() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/health");
      const data = await res.json();
      setHealth(data);
    } catch (e) {
      setError("Could not reach the API");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8 p-8 bg-zinc-50">
      <h1 className="text-2xl font-semibold text-zinc-800">System Health</h1>

      <button
        onClick={check}
        disabled={loading}
        className="px-6 py-2 rounded-full bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-700 disabled:opacity-50 transition-colors"
      >
        {loading ? "Checking..." : "Check"}
      </button>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      {health && (
        <div className="w-full max-w-sm rounded-xl border border-zinc-200 bg-white shadow-sm p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-500">Overall</span>
            <StatusBadge status={health.status === "ok" ? "ok" : "error"} />
          </div>
          {Object.entries(health.components).map(([name, comp]) => (
            <div key={name} className="flex items-center justify-between">
              <span className="text-sm text-zinc-700 capitalize">{name}</span>
              <StatusBadge status={comp.status} detail={comp.detail} />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

function StatusBadge({ status, detail }: { status: "ok" | "error"; detail?: string }) {
  const base = "px-2 py-0.5 rounded-full text-xs font-medium";
  const styles =
    status === "ok"
      ? `${base} bg-green-100 text-green-700`
      : `${base} bg-red-100 text-red-700`;

  return (
    <span className={styles} title={detail}>
      {status}
    </span>
  );
}
