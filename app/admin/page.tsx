"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import type { WaitlistDocument } from "@/lib/types";

const PW_KEY = "tn_admin_pw";
const PAGE = 25;

type Status = "checking" | "login" | "ready" | "notConfigured";

export default function AdminPage() {
  const [status, setStatus] = useState<Status>("checking");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [entries, setEntries] = useState<WaitlistDocument[]>([]);
  const [total, setTotal] = useState(0);
  const [last7, setLast7] = useState(0);
  const [nextOffset, setNextOffset] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const pwRef = useRef("");
  const searching = Boolean(debounced || from || to);

  // ── Auth-aware fetch ──────────────────────────────────────────────────
  const apiFetch = useCallback(async (path: string) => {
    const res = await fetch(path, {
      headers: { "X-Admin-Password": pwRef.current },
      cache: "no-store",
    });
    return res;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(PW_KEY);
    pwRef.current = "";
    setStatus("login");
    setEntries([]);
    setTotal(0);
    setLast7(0);
  }, []);

  // ── Loaders ───────────────────────────────────────────────────────────
  const loadList = useCallback(
    async (reset: boolean) => {
      const offset = reset ? 0 : nextOffset ?? 0;
      reset ? setLoading(true) : setLoadingMore(true);
      setError("");
      try {
        const res = await apiFetch(
          `/api/admin/waitlist?offset=${offset}&limit=${PAGE}`
        );
        if (res.status === 401) return logout();
        const data = await res.json();
        if (res.status === 503 && data.notConfigured) {
          setStatus("notConfigured");
          return;
        }
        if (!res.ok) throw new Error(data.error || "Failed to load");
        setTotal(data.total ?? 0);
        setLast7(data.last7Days ?? 0);
        setNextOffset(data.nextOffset);
        setEntries((prev) =>
          reset ? data.entries : [...prev, ...data.entries]
        );
      } catch {
        setError("Couldn't load entries. Try again.");
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [apiFetch, logout, nextOffset]
  );

  const runSearch = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (debounced) params.set("q", debounced);
      if (from) params.set("from", from);
      if (to) params.set("to", to);
      const res = await apiFetch(`/api/admin/waitlist/search?${params}`);
      if (res.status === 401) return logout();
      const data = await res.json();
      if (res.status === 503 && data.notConfigured) {
        setStatus("notConfigured");
        return;
      }
      if (!res.ok) throw new Error(data.error || "Search failed");
      setEntries(data.entries);
      setNextOffset(null);
    } catch {
      setError("Search failed. Try again.");
    } finally {
      setLoading(false);
    }
  }, [apiFetch, debounced, from, to, logout]);

  // ── Effects ───────────────────────────────────────────────────────────
  // Restore session on mount.
  useEffect(() => {
    const saved = sessionStorage.getItem(PW_KEY);
    if (!saved) {
      setStatus("login");
      return;
    }
    pwRef.current = saved;
    setStatus("ready");
  }, []);

  // Debounce the text query.
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 350);
    return () => clearTimeout(t);
  }, [query]);

  // Load data whenever we're ready or the filters change.
  useEffect(() => {
    if (status !== "ready") return;
    if (searching) runSearch();
    else loadList(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, debounced, from, to]);

  // ── Login ─────────────────────────────────────────────────────────────
  async function onLogin(e: FormEvent) {
    e.preventDefault();
    setLoginError("");
    pwRef.current = password;
    try {
      const res = await apiFetch("/api/admin/waitlist?limit=1");
      if (res.status === 401) {
        setLoginError("Incorrect password.");
        pwRef.current = "";
        return;
      }
      sessionStorage.setItem(PW_KEY, password);
      const data = await res.json().catch(() => ({}));
      if (res.status === 503 && data.notConfigured) {
        setStatus("notConfigured");
        return;
      }
      setPassword("");
      setStatus("ready");
    } catch {
      setLoginError("Couldn't reach the server. Try again.");
      pwRef.current = "";
    }
  }

  async function dedupe() {
    if (
      !window.confirm(
        "Merge entries that share an email? The oldest row is kept, newer answers are folded in, and extra rows are deleted."
      )
    )
      return;
    setError("");
    const res = await fetch("/api/admin/waitlist/dedupe", {
      method: "POST",
      headers: { "X-Admin-Password": pwRef.current },
    });
    if (res.status === 401) return logout();
    if (!res.ok) {
      setError("Merge failed. Try again.");
      return;
    }
    // Reload so the collapsed rows disappear immediately.
    if (searching) await runSearch();
    else await loadList(true);
  }

  async function exportCsv() {
    const res = await apiFetch("/api/admin/waitlist/export");
    if (res.status === 401) return logout();
    if (!res.ok) {
      setError("Export failed.");
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `waitlist-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function toggleRow(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  // ── Render ────────────────────────────────────────────────────────────
  if (status === "checking") {
    return (
      <main className="grid min-h-dvh place-items-center bg-background text-muted">
        <p className="text-sm">Loading…</p>
      </main>
    );
  }

  if (status === "login") {
    return (
      <main className="grid min-h-dvh place-items-center bg-background px-5">
        <form
          onSubmit={onLogin}
          className="card w-full max-w-sm p-7"
          aria-labelledby="admin-login-title"
        >
          <h1 id="admin-login-title" className="text-title">
            Waitlist admin
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Enter the admin password to continue.
          </p>
          <label htmlFor="pw" className="mt-6 block text-sm font-medium">
            Password
          </label>
          <input
            id="pw"
            type="password"
            autoFocus
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-[0.95rem] text-foreground outline-none transition-colors focus-visible:border-accent"
          />
          {loginError && (
            <p role="alert" className="mt-3 text-sm text-[#c4413c] dark:text-[#ff8b87]">
              {loginError}
            </p>
          )}
          <button type="submit" className="btn-primary mt-6 w-full">
            Sign in
          </button>
        </form>
      </main>
    );
  }

  if (status === "notConfigured") {
    return (
      <main className="grid min-h-dvh place-items-center bg-background px-5">
        <div className="card max-w-md p-8 text-center">
          <h1 className="text-title">Database not configured</h1>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
            The admin password was accepted, but Cosmos DB isn&apos;t set up on
            this environment. Add <code className="font-mono">COSMOS_ENDPOINT</code>{" "}
            and <code className="font-mono">COSMOS_KEY</code> to your env and
            redeploy.
          </p>
          <button onClick={logout} className="btn-ghost mt-6">
            Sign out
          </button>
        </div>
      </main>
    );
  }

  // status === "ready"
  return (
    <main className="min-h-dvh bg-background">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-title">Waitlist</h1>
            <p className="mt-1 text-sm text-subtle">Submissions, newest first.</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button onClick={dedupe} className="btn-ghost !min-h-10 !px-4 text-sm">
              Merge duplicates
            </button>
            <button onClick={exportCsv} className="btn-ghost !min-h-10 !px-4 text-sm">
              Export CSV
            </button>
            <button onClick={logout} className="btn-ghost !min-h-10 !px-4 text-sm">
              Sign out
            </button>
          </div>
        </header>

        {/* Dashboard stats */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:max-w-md">
          <Stat label="Total signups" value={total} />
          <Stat label="Last 7 days" value={last7} />
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="q" className="mb-1.5 block text-xs font-medium text-muted">
              Search name, email or company
            </label>
            <input
              id="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              className="w-full rounded-xl border border-border bg-surface-2 px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus-visible:border-accent"
            />
          </div>
          <div>
            <label htmlFor="from" className="mb-1.5 block text-xs font-medium text-muted">
              From
            </label>
            <input
              id="from"
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-sm text-foreground outline-none focus-visible:border-accent"
            />
          </div>
          <div>
            <label htmlFor="to" className="mb-1.5 block text-xs font-medium text-muted">
              To
            </label>
            <input
              id="to"
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-sm text-foreground outline-none focus-visible:border-accent"
            />
          </div>
          {(query || from || to) && (
            <button
              onClick={() => {
                setQuery("");
                setFrom("");
                setTo("");
              }}
              className="btn-ghost !min-h-10 !px-4 text-sm"
            >
              Clear
            </button>
          )}
        </div>

        {error && (
          <p role="alert" className="mt-6 text-sm text-[#c4413c] dark:text-[#ff8b87]">
            {error}
          </p>
        )}

        {/* Table */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-border">
          <div className="grid grid-cols-[1.2fr_1.6fr_1.2fr_0.9fr] gap-4 border-b border-border bg-surface px-5 py-3 text-xs font-medium uppercase tracking-wide text-subtle">
            <span>Name</span>
            <span>Email</span>
            <span className="hidden sm:block">Company</span>
            <span className="text-right">Joined</span>
          </div>

          {loading ? (
            <SkeletonRows />
          ) : entries.length === 0 ? (
            <p className="px-5 py-16 text-center text-sm text-subtle">
              {searching ? "No matches for those filters." : "No signups yet."}
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {entries.map((e) => {
                const open = expanded.has(e.id);
                return (
                  <li key={e.id} className="px-5 py-4">
                    <div className="grid grid-cols-[1.2fr_1.6fr_1.2fr_0.9fr] items-start gap-4">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="truncate text-sm font-medium text-foreground">
                          {e.name || "–"}
                        </span>
                        {e.paidCallBookedAt && (
                          <span
                            className="shrink-0 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[0.6875rem] font-medium text-[#166534] dark:bg-[#052e16] dark:text-[#86efac]"
                            title={`Booked a paid Clarity Call on ${new Date(
                              e.paidCallBookedAt
                            ).toLocaleString()}`}
                          >
                            Paid call
                          </span>
                        )}
                        {(e.status ?? "complete") === "partial" && (
                          <span
                            className="shrink-0 rounded-full bg-[#fef3c7] px-2 py-0.5 text-[0.6875rem] font-medium text-[#92400e] dark:bg-[#451a03] dark:text-[#fcd34d]"
                            title={
                              e.lastStep
                                ? `Abandoned after step ${e.lastStep} of 4. Follow up.`
                                : "Didn't finish the form. Follow up."
                            }
                          >
                            Incomplete
                          </span>
                        )}
                      </span>
                      <a
                        href={`mailto:${e.email}`}
                        className="truncate text-sm text-accent hover:underline"
                      >
                        {e.email}
                      </a>
                      <span className="hidden truncate text-sm text-muted sm:block">
                        {e.company || "–"}
                      </span>
                      <time
                        dateTime={e.createdAt}
                        className="text-right text-xs text-subtle"
                        title={new Date(e.createdAt).toLocaleString()}
                      >
                        {new Date(e.createdAt).toLocaleDateString()}
                      </time>
                    </div>

                    {(e.reason || e.revenue || (e.tried && e.tried.length > 0) || e.phone || e.paidCallBookedAt || e.attribution || e.source) && (
                      <div className="mt-2">
                        <button
                          onClick={() => toggleRow(e.id)}
                          aria-expanded={open}
                          className="text-xs font-medium text-subtle transition-colors hover:text-foreground"
                        >
                          {open ? "Hide details" : "View details"}
                        </button>
                        {open && (
                          <dl className="mt-3 grid gap-2 rounded-xl bg-surface p-4 text-sm">
                            <Detail label="Revenue" value={e.revenue} />
                            <Detail
                              label="Tried"
                              value={e.tried?.join(", ")}
                            />
                            <Detail label="Phone" value={e.phone} />
                            <Detail
                              label="Paid call"
                              value={
                                e.paidCallBookedAt
                                  ? `Booked ${new Date(
                                      e.paidCallBookedAt
                                    ).toLocaleString()}`
                                  : undefined
                              }
                            />
                            <Detail label="Problem" value={e.reason} wrap />
                            <Detail
                              label="UTM"
                              value={
                                e.attribution &&
                                (e.attribution.utmSource ||
                                  e.attribution.utmMedium ||
                                  e.attribution.utmCampaign)
                                  ? [
                                      e.attribution.utmSource,
                                      e.attribution.utmMedium,
                                      e.attribution.utmCampaign,
                                    ]
                                      .filter(Boolean)
                                      .join(" / ")
                                  : undefined
                              }
                            />
                            <Detail
                              label="Referrer"
                              value={e.attribution?.referrer ?? e.source}
                              wrap
                            />
                            <Detail
                              label="Landed on"
                              value={e.attribution?.landingPage}
                              wrap
                            />
                            <Detail
                              label="PH session"
                              value={e.attribution?.posthogSessionId}
                              wrap
                            />
                            <Detail
                              label="PH person"
                              value={e.attribution?.posthogDistinctId}
                              wrap
                            />
                          </dl>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Load more (list mode only) */}
        {!searching && nextOffset != null && !loading && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => loadList(false)}
              disabled={loadingMore}
              className="btn-ghost"
            >
              {loadingMore ? "Loading…" : "Load more"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="card p-5">
      <p className="text-[2rem] font-semibold leading-none tracking-tight text-foreground">
        {value.toLocaleString()}
      </p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  );
}

function Detail({
  label,
  value,
  wrap,
}: {
  label: string;
  value?: string;
  wrap?: boolean;
}) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-[5rem_1fr] gap-3">
      <dt className="text-xs font-medium uppercase tracking-wide text-subtle">
        {label}
      </dt>
      <dd className={wrap ? "text-pretty text-foreground" : "text-foreground"}>
        {value}
      </dd>
    </div>
  );
}

function SkeletonRows() {
  return (
    <ul className="divide-y divide-border" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <li key={i} className="grid grid-cols-[1.2fr_1.6fr_1.2fr_0.9fr] gap-4 px-5 py-5">
          <span className="h-3.5 w-20 animate-pulse rounded bg-surface-2" />
          <span className="h-3.5 w-40 animate-pulse rounded bg-surface-2" />
          <span className="hidden h-3.5 w-24 animate-pulse rounded bg-surface-2 sm:block" />
          <span className="ml-auto h-3.5 w-16 animate-pulse rounded bg-surface-2" />
        </li>
      ))}
    </ul>
  );
}
