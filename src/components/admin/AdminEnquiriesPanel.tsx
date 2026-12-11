"use client";

import {
  Bell,
  Calendar,
  Download,
  History,
  Search,
  UserCheck,
} from "lucide-react";
import { useMemo, useState } from "react";
import type {
  AdminNotification,
  EnquiryRecord,
  EnquiryStatus,
  FullCollegeProfile,
} from "@/types/platform";

interface AdminEnquiriesPanelProps {
  enquiries: EnquiryRecord[];
  colleges: FullCollegeProfile[];
  notifications: AdminNotification[];
  onRefresh: () => Promise<void>;
  onToast: (msg: string) => void;
}

const ALL_STATUSES: EnquiryStatus[] = [
  "NEW",
  "CONTACTED",
  "COUNSELLING",
  "INTERESTED",
  "APPLICATION ASSISTANCE",
  "COMPLETED",
  "NOT INTERESTED",
  "CANCELLED",
  "FOLLOW-UP REQUIRED",
];

export function AdminEnquiriesPanel({
  enquiries,
  colleges,
  notifications,
  onRefresh,
  onToast,
}: AdminEnquiriesPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [collegeFilter, setCollegeFilter] = useState("ALL");
  const [courseFilter, setCourseFilter] = useState("ALL");
  const [dateFilter, setDateFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [expandedHistoryId, setExpandedHistoryId] = useState<string | null>(
    null
  );
  const [draftEdits, setDraftEdits] = useState<
    Record<
      string,
      {
        assigned_staff: string;
        follow_up_date: string;
        internal_notes: string;
      }
    >
  >({});

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  // Dashboard Overview Metrics
  const stats = useMemo(() => {
    const count = (s: EnquiryStatus) =>
      enquiries.filter((e) => e.status === s).length;
    const pendingFollowUps = enquiries.filter(
      (e) =>
        e.status === "FOLLOW-UP REQUIRED" ||
        (Boolean(e.follow_up_date) &&
          e.status !== "COMPLETED" &&
          e.status !== "CANCELLED")
    ).length;

    return [
      { label: "Total Enquiries", value: enquiries.length },
      { label: "New Enquiries", value: count("NEW") },
      { label: "Contacted", value: count("CONTACTED") },
      { label: "Counselling", value: count("COUNSELLING") },
      { label: "Interested", value: count("INTERESTED") },
      { label: "App. Assistance", value: count("APPLICATION ASSISTANCE") },
      { label: "Completed", value: count("COMPLETED") },
      { label: "Pending Follow-ups", value: pendingFollowUps },
    ];
  }, [enquiries]);

  const uniqueCourses = useMemo(() => {
    const set = new Set(
      enquiries.map((e) => e.interested_course_name).filter(Boolean)
    );
    return Array.from(set);
  }, [enquiries]);

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((enq) => {
      if (
        collegeFilter !== "ALL" &&
        enq.interested_college_id !== collegeFilter
      ) {
        return false;
      }
      if (
        courseFilter !== "ALL" &&
        enq.interested_course_name !== courseFilter
      ) {
        return false;
      }
      if (statusFilter !== "ALL" && enq.status !== statusFilter) {
        return false;
      }
      if (dateFilter) {
        const subDate = enq.submission_date || enq.created_at.slice(0, 10);
        if (subDate !== dateFilter) return false;
      }
      if (!q) return true;
      return (
        enq.student_name.toLowerCase().includes(q) ||
        enq.mobile_number.toLowerCase().includes(q) ||
        enq.reference_id.toLowerCase().includes(q)
      );
    });
  }, [
    collegeFilter,
    courseFilter,
    dateFilter,
    enquiries,
    searchQuery,
    statusFilter,
  ]);

  async function updateEnquiry(
    id: string,
    payload: Record<string, unknown>,
    successMsg: string
  ) {
    const res = await fetch("/api/admin/dashboard", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update_enquiry",
        id,
        ...payload,
      }),
    });
    if (res.ok) {
      await onRefresh();
      onToast(successMsg);
    }
  }

  async function markNotificationsRead() {
    const res = await fetch("/api/admin/dashboard", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "mark_notifications_read" }),
    });
    if (res.ok) {
      await onRefresh();
      onToast("Notifications marked as read.");
    }
  }

  function exportCsv() {
    const headers = [
      "Reference ID",
      "Date",
      "Time",
      "Student Name",
      "Parent Name",
      "Mobile",
      "WhatsApp",
      "Email",
      "City",
      "State",
      "College",
      "School",
      "Course",
      "Qualification",
      "Year of Passing",
      "Enquiry Type",
      "Status",
      "Assigned Staff",
      "Follow-Up Date",
      "Internal Notes",
      "Message",
    ];
    const escape = (val: unknown) =>
      `"${String(val ?? "").replace(/"/g, '""')}"`;

    const rows = filteredEnquiries.map((e) =>
      [
        e.reference_id,
        e.submission_date || e.created_at.slice(0, 10),
        e.submission_time || e.created_at.slice(11, 19),
        e.student_name,
        e.parent_name || "",
        e.mobile_number,
        e.whatsapp_number || "",
        e.email,
        e.city || "",
        e.state || "",
        e.interested_college_name,
        e.preferred_school || "",
        e.interested_course_name,
        e.qualification,
        e.year_of_passing || "",
        e.enquiry_type || "",
        e.status,
        e.assigned_staff || "",
        e.follow_up_date || "",
        e.internal_notes || "",
        e.message,
      ]
        .map(escape)
        .join(",")
    );

    const csv = [headers.map(escape).join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `myra-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* 1. Dashboard Overview KPIs */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-beige-100 bg-white p-4 shadow-2xs"
          >
            <p className="font-nav text-[10px] font-semibold uppercase tracking-wider text-charcoal-800/70">
              {item.label}
            </p>
            <p className="mt-1.5 font-serif text-2xl font-semibold text-charcoal-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* 2. In-Dashboard Notifications */}
      {notifications.length > 0 && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-100/30 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-rose-600" />
              <h3 className="font-nav text-xs font-semibold uppercase tracking-wider text-charcoal-900">
                Admin Notifications ({unreadCount} unread)
              </h3>
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markNotificationsRead}
                className="font-nav rounded-full border border-rose-500/40 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-600 hover:bg-rose-500 hover:text-white"
              >
                Mark All Read
              </button>
            )}
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {notifications.slice(0, 3).map((n) => (
              <div
                key={n.id}
                className={`rounded-xl border p-3 text-xs ${
                  n.read
                    ? "border-beige-100 bg-white/70 text-charcoal-800/75"
                    : "border-rose-500/40 bg-white font-medium text-charcoal-900"
                }`}
              >
                <p className="text-rose-600 font-semibold">{n.reference_id}</p>
                <p className="mt-0.5">
                  {n.student_name} · {n.mobile_number}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-charcoal-800/70">
                  {n.college_name} — {n.course_name}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Search, Filter & Export Controls */}
      <div className="rounded-2xl border border-beige-100 bg-white p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-800/50" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student name, mobile, or ref ID..."
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 py-2 pl-9 pr-3 text-xs text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={collegeFilter}
            onChange={(e) => setCollegeFilter(e.target.value)}
            aria-label="Filter by college"
            className="rounded-xl border border-beige-100 bg-ivory-50/70 px-3 py-2 text-xs text-charcoal-900"
          >
            <option value="ALL">All Colleges</option>
            {colleges.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            aria-label="Filter by course"
            className="rounded-xl border border-beige-100 bg-ivory-50/70 px-3 py-2 text-xs text-charcoal-900"
          >
            <option value="ALL">All Courses</option>
            {uniqueCourses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            aria-label="Filter by submission date"
            className="rounded-xl border border-beige-100 bg-ivory-50/70 px-3 py-2 text-xs text-charcoal-900"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by enquiry status"
            className="rounded-xl border border-beige-100 bg-ivory-50/70 px-3 py-2 text-xs text-charcoal-900"
          >
            <option value="ALL">All Statuses</option>
            {ALL_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-beige-100 pt-3">
          <p className="text-xs text-charcoal-800/75">
            Showing <strong>{filteredEnquiries.length}</strong> of{" "}
            <strong>{enquiries.length}</strong> enquiries
          </p>
          <button
            type="button"
            onClick={exportCsv}
            className="font-nav inline-flex items-center gap-1.5 rounded-full bg-charcoal-900 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-rose-600"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Enquiry Report (CSV)</span>
          </button>
        </div>
      </div>

      {/* 4. Enquiry Cards */}
      {filteredEnquiries.length === 0 ? (
        <div className="rounded-3xl border border-beige-100 bg-white p-12 text-center text-sm text-charcoal-800/70">
          No enquiries match your current filters.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEnquiries.map((enq) => {
            const draft = draftEdits[enq.id] ?? {
              assigned_staff: enq.assigned_staff || "",
              follow_up_date: enq.follow_up_date || "",
              internal_notes: enq.internal_notes || "",
            };
            const showHistory = expandedHistoryId === enq.id;

            return (
              <div
                key={enq.id}
                className="rounded-2xl border border-beige-100 bg-white p-6 shadow-2xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-nav text-xs font-semibold text-rose-600">
                        {enq.reference_id}
                      </span>
                      <span className="rounded-full bg-ivory-50 px-2.5 py-0.5 text-[10px] font-medium text-charcoal-800">
                        {enq.submission_date || enq.created_at.slice(0, 10)} ·{" "}
                        {enq.submission_time || enq.created_at.slice(11, 16)}
                      </span>
                      {enq.enquiry_type && (
                        <span className="rounded-full bg-beige-100 px-2.5 py-0.5 text-[10px] font-semibold text-charcoal-900">
                          {enq.enquiry_type}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-charcoal-900">
                      {enq.student_name}
                      {enq.parent_name && (
                        <span className="ml-2 text-sm font-normal text-charcoal-800/70">
                          (Parent: {enq.parent_name})
                        </span>
                      )}
                    </h3>

                    <p className="mt-1 text-xs text-charcoal-800/80">
                      {enq.mobile_number}
                      {enq.whatsapp_number
                        ? ` · WA: ${enq.whatsapp_number}`
                        : ""}{" "}
                      · {enq.email} · {enq.location || "Location N/A"}
                    </p>
                  </div>

                  <select
                    value={enq.status}
                    onChange={(e) =>
                      updateEnquiry(
                        enq.id,
                        { status: e.target.value as EnquiryStatus },
                        `Status updated to ${e.target.value}`
                      )
                    }
                    className="rounded-full border border-rose-500/40 bg-ivory-50 px-4 py-1.5 text-xs font-semibold text-charcoal-900"
                  >
                    {ALL_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs font-medium text-charcoal-900">
                  <span>College: {enq.interested_college_name}</span>
                  {enq.preferred_school && (
                    <span>School: {enq.preferred_school}</span>
                  )}
                  <span>Course: {enq.interested_course_name}</span>
                  {enq.qualification && (
                    <span>
                      Qualification: {enq.qualification}{" "}
                      {enq.year_of_passing ? `(${enq.year_of_passing})` : ""}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 rounded-xl bg-ivory-50 p-3 text-sm text-charcoal-800/85">
                  {enq.message}
                </p>

                {/* Staff Assignment, Follow-Up Date, Internal Notes */}
                <div className="mt-4 grid gap-3 border-t border-beige-100 pt-4 sm:grid-cols-12">
                  <div className="sm:col-span-3">
                    <label className="mb-1 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-charcoal-800/70">
                      <UserCheck className="h-3 w-3 text-rose-500" />
                      <span>Assigned Staff</span>
                    </label>
                    <input
                      type="text"
                      value={draft.assigned_staff}
                      onChange={(e) =>
                        setDraftEdits({
                          ...draftEdits,
                          [enq.id]: {
                            ...draft,
                            assigned_staff: e.target.value,
                          },
                        })
                      }
                      placeholder="Counsellor name"
                      className="w-full rounded-lg border border-beige-100 bg-ivory-50/60 px-3 py-1.5 text-xs text-charcoal-900"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="mb-1 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-charcoal-800/70">
                      <Calendar className="h-3 w-3 text-rose-500" />
                      <span>Follow-Up Date</span>
                    </label>
                    <input
                      type="date"
                      value={draft.follow_up_date}
                      onChange={(e) =>
                        setDraftEdits({
                          ...draftEdits,
                          [enq.id]: {
                            ...draft,
                            follow_up_date: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-lg border border-beige-100 bg-ivory-50/60 px-3 py-1.5 text-xs text-charcoal-900"
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-charcoal-800/70">
                      Internal Notes
                    </label>
                    <input
                      type="text"
                      value={draft.internal_notes}
                      onChange={(e) =>
                        setDraftEdits({
                          ...draftEdits,
                          [enq.id]: {
                            ...draft,
                            internal_notes: e.target.value,
                          },
                        })
                      }
                      placeholder="Counselling call notes..."
                      className="w-full rounded-lg border border-beige-100 bg-ivory-50/60 px-3 py-1.5 text-xs text-charcoal-900"
                    />
                  </div>

                  <div className="flex items-end gap-2 sm:col-span-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateEnquiry(
                          enq.id,
                          {
                            assigned_staff: draft.assigned_staff,
                            follow_up_date: draft.follow_up_date,
                            internal_notes: draft.internal_notes,
                            note_entry: draft.internal_notes
                              ? `Notes updated`
                              : undefined,
                          },
                          "Enquiry CRM details saved."
                        )
                      }
                      className="font-nav w-full rounded-lg bg-charcoal-900 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white hover:bg-rose-600"
                    >
                      Save CRM
                    </button>
                  </div>
                </div>

                {/* History Toggle */}
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedHistoryId(showHistory ? null : enq.id)
                    }
                    className="font-nav inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-600 hover:text-charcoal-900"
                  >
                    <History className="h-3.5 w-3.5" />
                    <span>
                      {showHistory ? "Hide" : "View"} Enquiry History (
                      {enq.history?.length || 1})
                    </span>
                  </button>
                  <span className="text-[11px] text-charcoal-800/60">
                    Source: {enq.enquiry_source || "MYRA Web Platform"}
                  </span>
                </div>

                {showHistory && enq.history && (
                  <ul className="mt-3 space-y-1.5 rounded-xl border border-beige-100 bg-ivory-50 p-3 text-xs text-charcoal-800/80">
                    {enq.history.map((h, idx) => (
                      <li key={idx}>
                        <strong className="text-charcoal-900">
                          {h.action}
                        </strong>{" "}
                        · {h.by} ·{" "}
                        <span className="text-charcoal-800/60">
                          {h.timestamp.slice(0, 19).replace("T", " ")}
                        </span>
                        {h.note ? ` — ${h.note}` : ""}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
