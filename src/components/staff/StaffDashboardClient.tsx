"use client";

import {
  BarChart3,
  Download,
  Loader2,
  LogOut,
  Search,
  Shield,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import type { AnalyticsSummary } from "@/lib/analytics";
import type { LeadStatus, StudentLead } from "@/lib/leads";

const LEAD_STATUSES: LeadStatus[] = [
  "New",
  "Contacted",
  "Interested",
  "Follow-up",
  "Converted",
];

export function StaffDashboardClient() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [leads, setLeads] = useState<StudentLead[]>([]);
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    const params = new URLSearchParams();
    if (fromDate) params.set("from", fromDate);
    if (toDate) params.set("to", toDate);

    const [leadsRes, summaryRes] = await Promise.all([
      fetch("/api/leads"),
      fetch(`/api/analytics/summary?${params.toString()}`),
    ]);

    if (leadsRes.ok) {
      const ld = (await leadsRes.json()) as { leads?: StudentLead[] };
      setLeads(ld.leads || []);
    }
    if (summaryRes.ok) {
      const sd = (await summaryRes.json()) as { summary?: AnalyticsSummary };
      setSummary(sd.summary || null);
    }
  }, [fromDate, toDate]);

  useEffect(() => {
    fetch("/api/staff/auth")
      .then((r) => {
        setAuthenticated(r.ok);
        setAuthChecked(true);
        if (r.ok) loadData();
      })
      .catch(() => setAuthChecked(true));
  }, [loadData]);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/staff/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setLoginError(data.error || "Invalid credentials.");
        return;
      }
      setAuthenticated(true);
      await loadData();
    } catch {
      setLoginError("Network error.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/staff/auth", { method: "DELETE" });
    setAuthenticated(false);
    setLeads([]);
    setSummary(null);
  }

  async function handleStatusChange(id: string, status: LeadStatus) {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === id ? { ...l, status } : l))
        );
      }
    } finally {
      setUpdatingId(null);
    }
  }

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((l) => {
      if (statusFilter !== "All" && l.status !== statusFilter) return false;
      const day = l.createdAt.slice(0, 10);
      if (fromDate && day < fromDate) return false;
      if (toDate && day > toDate) return false;
      if (!q) return true;
      return [l.name, l.email, l.phone, l.interestedCollege, l.course, l.referenceId]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [leads, search, statusFilter, fromDate, toDate]);

  function exportCsv() {
    const headers = [
      "Reference ID",
      "Date",
      "Name",
      "Phone",
      "Email",
      "Interested College",
      "Course",
      "Preferred Contact",
      "Status",
      "Source",
    ];
    const rows = filteredLeads.map((l) => [
      l.referenceId,
      l.createdAt.slice(0, 10),
      l.name,
      l.phone,
      l.email,
      l.interestedCollege,
      l.course,
      l.preferredContact,
      l.status,
      l.source,
    ]);
    const csv = [headers, ...rows]
      .map((r) =>
        r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `myra-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!authChecked) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-[#081426]" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <section className="bg-ivory-50 py-20">
        <div className="mx-auto max-w-md px-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-2 text-[#A88743]">
              <Shield className="h-5 w-5" />
              <span className="font-nav text-xs font-semibold uppercase tracking-widest">
                Authorized Staff Only
              </span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-semibold text-[#081426]">
              MYRA Staff Portal
            </h1>
            <p className="mt-2 text-xs text-slate-600">
              Sign in with your configured `STAFF_ADMIN_EMAIL` and
              `STAFF_ADMIN_PASSWORD` credentials.
            </p>
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Staff Email"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#C6A45C] focus:outline-none"
              />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#C6A45C] focus:outline-none"
              />
              {loginError && (
                <p className="text-xs text-red-600">{loginError}</p>
              )}
              <button
                type="submit"
                disabled={loggingIn}
                className="font-nav w-full rounded-full bg-[#081426] py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#17263D]"
              >
                {loggingIn ? "Signing In..." : "Sign In"}
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  const convertedCount = leads.filter((l) => l.status === "Converted").length;

  return (
    <section className="bg-ivory-50 py-12">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-[#081426]">
              Visitor Analytics &amp; Lead Management
            </h1>
            <p className="mt-1 text-xs text-slate-600">
              Private MYRA staff dashboard
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={exportCsv}
              className="font-nav inline-flex items-center gap-2 rounded-full bg-[#C6A45C] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#081426] hover:bg-[#E1C78E]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="font-nav inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#081426]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Unique Sessions",
              value: summary?.uniqueSessions ?? 0,
              icon: Users,
            },
            {
              label: "Total Page Views",
              value: summary?.totalPageViews ?? 0,
              icon: BarChart3,
            },
            {
              label: "Total Leads",
              value: leads.length,
              icon: Users,
            },
            {
              label: "Converted Leads",
              value: convertedCount,
              icon: Shield,
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <div className="flex items-center justify-between text-[#A88743]">
                  <span className="font-nav text-[11px] font-semibold uppercase tracking-wider">
                    {stat.label}
                  </span>
                  <Icon className="h-4 w-4" />
                </div>
                <p className="mt-2 font-serif text-3xl font-semibold text-[#081426]">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-4">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads..."
              className="w-full text-xs focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
          >
            <option value="All">All Statuses</option>
            {LEAD_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
          />
        </div>

        {/* Leads Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[780px] text-left text-xs">
            <thead className="bg-slate-50 font-semibold uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">College &amp; Course</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLeads.map((lead) => (
                <tr key={lead.id}>
                  <td className="px-4 py-3 text-slate-500">
                    {lead.createdAt.slice(0, 10)}
                  </td>
                  <td className="px-4 py-3 font-medium text-[#081426]">
                    {lead.name}
                    <div className="text-[10px] text-slate-400">
                      {lead.referenceId}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    <div>{lead.phone}</div>
                    <div>{lead.email}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    <div className="font-medium">{lead.interestedCollege}</div>
                    <div className="text-slate-500">{lead.course}</div>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      disabled={updatingId === lead.id}
                      value={lead.status}
                      onChange={(e) =>
                        handleStatusChange(
                          lead.id,
                          e.target.value as LeadStatus
                        )
                      }
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium"
                    >
                      {LEAD_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {filteredLeads.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-slate-500"
                  >
                    No leads found for the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
