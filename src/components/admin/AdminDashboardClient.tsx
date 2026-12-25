"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  BarChart3,
  BookOpen,
  Building2,
  Cpu,
  Download,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  Shield,
  Users,
  X,
} from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { TECH_PROGRAMS } from "@/data/techverse";
import type { AdminActivityLog, AdminRole } from "@/lib/adminAuth";
import type { CollegeRecord, CourseRecord, EnquiryRecord, EnquiryStatus } from "@/types/platform";

interface AdminUserProp {
  userId: string;
  email: string;
  name: string;
  role: AdminRole;
}

type TabId =
  | "overview"
  | "enquiries"
  | "colleges"
  | "courses"
  | "techverse"
  | "reports"
  | "users"
  | "logs";

interface OverviewStats {
  totalEnquiries: number;
  newEnquiries: number;
  contactedEnquiries: number;
  followUpEnquiries: number;
  convertedEnquiries: number;
  totalColleges: number;
  totalCourses: number;
  totalTechVersePrograms: number;
}

interface SafeAdminUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  active: boolean;
  createdAt: string;
  lastLoginAt?: string;
}

export function AdminDashboardClient({ user }: { user: AdminUserProp }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [stats, setStats] = useState<OverviewStats | null>(null);
  const [recentLogs, setRecentLogs] = useState<AdminActivityLog[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [colleges, setColleges] = useState<CollegeRecord[]>([]);
  const [courses, setCourses] = useState<CourseRecord[]>([]);
  const [adminUsers, setAdminUsers] = useState<SafeAdminUser[]>([]);
  const [allLogs, setAllLogs] = useState<AdminActivityLog[]>([]);

  const [enquirySearch, setEnquirySearch] = useState("");
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState("All");
  const [enquiryCollegeFilter, setEnquiryCollegeFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryRecord | null>(null);
  const [detailNotes, setDetailNotes] = useState("");
  const [detailFollowUp, setDetailFollowUp] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);

  // New Admin User form (Super Admin only)
  const [newAdminName, setNewAdminName] = useState("");
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminRole, setNewAdminRole] = useState<AdminRole>("ENQUIRY_MANAGER");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [userMsg, setUserMsg] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    const res = await fetch("/api/admin/overview");
    if (res.ok) {
      const data = (await res.json()) as {
        stats: OverviewStats;
        recentLogs: AdminActivityLog[];
      };
      setStats(data.stats);
      setRecentLogs(data.recentLogs);
    }
  }, []);

  const loadEnquiries = useCallback(async () => {
    const res = await fetch("/api/admin/enquiries");
    if (res.ok) {
      const data = (await res.json()) as { enquiries: EnquiryRecord[] };
      setEnquiries(data.enquiries);
    }
  }, []);

  const loadColleges = useCallback(async () => {
    const res = await fetch("/api/admin/colleges");
    if (res.ok) {
      const data = (await res.json()) as {
        colleges: CollegeRecord[];
        courses: CourseRecord[];
      };
      setColleges(data.colleges);
      setCourses(data.courses);
    }
  }, []);

  const loadUsers = useCallback(async () => {
    if (user.role !== "SUPER_ADMIN") return;
    const res = await fetch("/api/admin/users");
    if (res.ok) {
      const data = (await res.json()) as { users: SafeAdminUser[] };
      setAdminUsers(data.users);
    }
  }, [user.role]);

  const loadLogs = useCallback(async () => {
    const res = await fetch("/api/admin/logs");
    if (res.ok) {
      const data = (await res.json()) as { logs: AdminActivityLog[] };
      setAllLogs(data.logs);
    }
  }, []);

  useEffect(() => {
    void loadOverview();
    void loadEnquiries();
    void loadColleges();
    void loadUsers();
    void loadLogs();
  }, [loadOverview, loadEnquiries, loadColleges, loadUsers, loadLogs]);

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.replace("/admin/login");
    router.refresh();
  }

  async function handleEnquiryStatusChange(id: string, status: EnquiryStatus) {
    setSavingId(id);
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setSavingId(null);
    if (res.ok) {
      const data = (await res.json()) as { enquiry?: EnquiryRecord };
      if (data.enquiry && selectedEnquiry?.id === id) {
        setSelectedEnquiry(data.enquiry);
      }
      await Promise.all([loadEnquiries(), loadOverview(), loadLogs()]);
    }
  }

  async function handleSaveEnquiryDetails(id: string) {
    setSavingId(id);
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        notes: detailNotes.trim() || undefined,
        follow_up_date: detailFollowUp || undefined,
      }),
    });
    setSavingId(null);
    if (res.ok) {
      const data = (await res.json()) as { enquiry?: EnquiryRecord };
      if (data.enquiry) setSelectedEnquiry(data.enquiry);
      setDetailNotes("");
      await Promise.all([loadEnquiries(), loadOverview(), loadLogs()]);
    }
  }

  async function handleDeleteEnquiry(id: string, referenceId: string) {
    if (!window.confirm(`Permanently delete enquiry ${referenceId}? This cannot be undone.`)) {
      return;
    }
    setSavingId(id);
    const res = await fetch(`/api/admin/enquiries?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    setSavingId(null);
    if (res.ok) {
      if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
      await Promise.all([loadEnquiries(), loadOverview(), loadLogs()]);
    }
  }

  async function handleToggleCollegePublish(college: CollegeRecord) {
    setSavingId(college.id);
    const nextStatus = college.status === "published" ? "draft" : "published";
    const res = await fetch("/api/admin/colleges", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: college.id,
        status: nextStatus,
      }),
    });
    setSavingId(null);
    if (res.ok) {
      await Promise.all([loadColleges(), loadLogs()]);
    }
  }

  async function handleCreateAdminUser(e: React.FormEvent) {
    e.preventDefault();
    setUserMsg(null);
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newAdminName,
        email: newAdminEmail,
        role: newAdminRole,
        password: newAdminPassword,
      }),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!res.ok) {
      setUserMsg(data.error || "Failed to create admin user.");
      return;
    }
    setNewAdminName("");
    setNewAdminEmail("");
    setNewAdminPassword("");
    setUserMsg("Administrator account created.");
    await Promise.all([loadUsers(), loadLogs()]);
  }

  function exportEnquiriesCsv() {
    const headers = [
      "ID",
      "Student Name",
      "Phone",
      "Email",
      "College",
      "Course",
      "Status",
      "Created At",
    ];
    const rows = filteredEnquiries.map((e) => [
      e.id,
      e.student_name,
      e.mobile_number,
      e.email,
      e.interested_college_name,
      e.interested_course_name,
      e.status,
      e.created_at,
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `myra-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const filteredEnquiries = useMemo(() => {
    const q = enquirySearch.trim().toLowerCase();
    return enquiries.filter((e) => {
      const matchesQ =
        !q ||
        e.student_name.toLowerCase().includes(q) ||
        e.mobile_number.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q);
      const matchesStatus =
        enquiryStatusFilter === "All" || e.status === enquiryStatusFilter;
      const matchesCollege =
        enquiryCollegeFilter === "All" ||
        e.interested_college_id === enquiryCollegeFilter ||
        e.interested_college_name === enquiryCollegeFilter;
      return matchesQ && matchesStatus && matchesCollege;
    });
  }, [enquiries, enquirySearch, enquiryStatusFilter, enquiryCollegeFilter]);

  const navItems: { id: TabId; label: string; icon: typeof LayoutDashboard; roles: AdminRole[] }[] = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard, roles: ["SUPER_ADMIN", "CONTENT_MANAGER", "ENQUIRY_MANAGER"] },
    { id: "enquiries", label: "Student Enquiries", icon: MessageSquare, roles: ["SUPER_ADMIN", "ENQUIRY_MANAGER"] },
    { id: "colleges", label: "Colleges", icon: Building2, roles: ["SUPER_ADMIN", "CONTENT_MANAGER"] },
    { id: "courses", label: "Courses", icon: BookOpen, roles: ["SUPER_ADMIN", "CONTENT_MANAGER"] },
    { id: "techverse", label: "MYRA TechVerse", icon: Cpu, roles: ["SUPER_ADMIN", "CONTENT_MANAGER"] },
    { id: "reports", label: "Reports & Analytics", icon: BarChart3, roles: ["SUPER_ADMIN", "ENQUIRY_MANAGER"] },
    { id: "users", label: "Admin Users", icon: Users, roles: ["SUPER_ADMIN"] },
    { id: "logs", label: "Activity Logs", icon: Activity, roles: ["SUPER_ADMIN", "CONTENT_MANAGER", "ENQUIRY_MANAGER"] },
  ];

  const visibleNav = navItems.filter((item) => item.roles.includes(user.role));

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="flex items-center justify-between border-b border-beige-100 bg-white px-4 py-3 lg:hidden">
        <BrandMark />
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle admin menu"
          className="rounded-lg border border-beige-100 p-2 text-charcoal-900"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? "block" : "hidden"
        } w-full shrink-0 border-r border-beige-100 bg-white lg:block lg:w-64`}
      >
        <div className="flex h-full flex-col justify-between p-5">
          <div>
            <div className="hidden lg:block">
              <BrandMark />
            </div>
            <div className="mt-4 rounded-2xl border border-beige-100 bg-ivory-50 p-3.5">
              <p className="text-xs font-semibold text-charcoal-900">{user.name}</p>
              <p className="truncate text-[11px] text-charcoal-800/70">{user.email}</p>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-charcoal-900 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                <Shield className="h-2.5 w-2.5" />
                {user.role.replace("_", " ")}
              </span>
            </div>

            <nav className="mt-6 space-y-1">
              {visibleNav.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                      active
                        ? "bg-charcoal-900 text-white"
                        : "text-charcoal-800 hover:bg-ivory-50 hover:text-charcoal-900"
                    }`}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-beige-100 bg-ivory-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal-900 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8">
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
                Admin Dashboard
              </h1>
              <p className="mt-1 text-sm text-charcoal-800/75">
                Live overview from the MYRA Educational Services database.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Total Enquiries", value: stats?.totalEnquiries ?? 0, filter: "All" },
                { label: "New Enquiries", value: stats?.newEnquiries ?? 0, filter: "NEW" },
                { label: "Follow-up Enquiries", value: stats?.followUpEnquiries ?? 0, filter: "FOLLOW-UP REQUIRED" },
                { label: "Converted Enquiries", value: stats?.convertedEnquiries ?? 0, filter: "COMPLETED" },
                { label: "Contacted Enquiries", value: stats?.contactedEnquiries ?? 0, filter: "CONTACTED" },
                { label: "Total Colleges", value: stats?.totalColleges ?? 0, filter: null },
                { label: "Total Courses", value: stats?.totalCourses ?? 0, filter: null },
                { label: "TechVerse Tracks", value: stats?.totalTechVersePrograms ?? TECH_PROGRAMS.length, filter: null },
              ].map((card) => (
                <button
                  key={card.label}
                  type="button"
                  onClick={() => {
                    if (card.filter !== null) {
                      setEnquiryStatusFilter(card.filter);
                      setActiveTab("enquiries");
                    }
                  }}
                  className={`rounded-2xl border border-beige-100 bg-white p-5 text-left shadow-2xs transition ${
                    card.filter !== null ? "cursor-pointer hover:border-rose-300 hover:shadow-sm" : "cursor-default"
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-800/65">
                    {card.label}
                  </p>
                  <p className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
                    {card.value}
                  </p>
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-beige-100 bg-white p-6">
              <h2 className="font-serif text-xl font-semibold text-charcoal-900">
                Recent Admin Activity
              </h2>
              {recentLogs.length === 0 ? (
                <p className="mt-3 text-sm text-charcoal-800/70">No activity recorded yet.</p>
              ) : (
                <ul className="mt-4 divide-y divide-beige-100 text-sm">
                  {recentLogs.map((log) => (
                    <li key={log.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                      <div>
                        <span className="font-semibold text-charcoal-900">{log.action}</span>{" "}
                        <span className="text-charcoal-800/75">on {log.target}</span>
                        {log.details && (
                          <span className="ml-2 text-xs text-charcoal-800/60">({log.details})</span>
                        )}
                      </div>
                      <span className="text-xs text-charcoal-800/60">
                        {log.adminEmail} &bull; {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {activeTab === "enquiries" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
                  Student Enquiries
                </h1>
                <p className="mt-1 text-sm text-charcoal-800/75">
                  Search, filter, update status, and export authorized student enquiries.
                </p>
              </div>
              <button
                type="button"
                onClick={exportEnquiriesCsv}
                className="inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-rose-600"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export CSV</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3 rounded-2xl border border-beige-100 bg-white p-4">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-charcoal-800/50" />
                <input
                  type="search"
                  value={enquirySearch}
                  onChange={(e) => setEnquirySearch(e.target.value)}
                  placeholder="Search by student name, phone, or email..."
                  className="w-full rounded-xl border border-beige-100 bg-ivory-50 py-2 pr-3 pl-9 text-sm focus:border-rose-500 focus:outline-none"
                />
              </div>
              <select
                value={enquiryCollegeFilter}
                onChange={(e) => setEnquiryCollegeFilter(e.target.value)}
                aria-label="Filter enquiries by college"
                className="rounded-xl border border-beige-100 bg-ivory-50 px-3 py-2 text-sm focus:border-rose-500 focus:outline-none"
              >
                <option value="All">All Colleges</option>
                {colleges.map((col) => (
                  <option key={col.id} value={col.id}>
                    {col.name}
                  </option>
                ))}
              </select>
              <select
                value={enquiryStatusFilter}
                onChange={(e) => setEnquiryStatusFilter(e.target.value)}
                className="rounded-xl border border-beige-100 bg-ivory-50 px-3 py-2 text-sm focus:border-rose-500 focus:outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="NEW">NEW</option>
                <option value="CONTACTED">CONTACTED</option>
                <option value="COUNSELLING">COUNSELLING</option>
                <option value="INTERESTED">INTERESTED</option>
                <option value="APPLICATION ASSISTANCE">APPLICATION ASSISTANCE</option>
                <option value="COMPLETED">COMPLETED</option>
                <option value="FOLLOW-UP REQUIRED">FOLLOW-UP REQUIRED</option>
                <option value="NOT INTERESTED">NOT INTERESTED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                aria-label="Filter from date"
                className="rounded-xl border border-beige-100 bg-ivory-50 px-3 py-2 text-sm focus:border-rose-500 focus:outline-none"
              />
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                aria-label="Filter to date"
                className="rounded-xl border border-beige-100 bg-ivory-50 px-3 py-2 text-sm focus:border-rose-500 focus:outline-none"
              />
            </div>

            <div className="overflow-x-auto rounded-2xl border border-beige-100 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-beige-100 bg-ivory-50 text-xs uppercase tracking-wider text-charcoal-800/70">
                  <tr>
                    <th className="px-4 py-3">Reference</th>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Mobile</th>
                    <th className="px-4 py-3">College / Course</th>
                    <th className="px-4 py-3">City</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige-100">
                  {filteredEnquiries.filter((e) => {
                    if (dateFrom && new Date(e.created_at) < new Date(dateFrom)) return false;
                    if (dateTo && new Date(e.created_at) > new Date(`${dateTo}T23:59:59.999Z`)) return false;
                    return true;
                  }).length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-8 text-center text-charcoal-800/70">
                        No enquiries match the current filter.
                      </td>
                    </tr>
                  ) : (
                    filteredEnquiries
                      .filter((e) => {
                        if (dateFrom && new Date(e.created_at) < new Date(dateFrom)) return false;
                        if (dateTo && new Date(e.created_at) > new Date(`${dateTo}T23:59:59.999Z`)) return false;
                        return true;
                      })
                      .map((enq) => (
                      <tr key={enq.id} className="hover:bg-ivory-50/60">
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-charcoal-900">
                          {enq.reference_id}
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-charcoal-900">{enq.student_name}</p>
                          <p className="text-xs text-charcoal-800/65">{enq.email}</p>
                        </td>
                        <td className="px-4 py-3 text-charcoal-800">{enq.mobile_number}</td>
                        <td className="px-4 py-3">
                          <p className="font-medium text-charcoal-900">{enq.interested_college_name}</p>
                          <p className="text-xs text-charcoal-800/65">{enq.interested_course_name}</p>
                        </td>
                        <td className="px-4 py-3 text-xs text-charcoal-800/80">
                          {enq.city || enq.location || "—"}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={enq.status}
                            disabled={savingId === enq.id}
                            onChange={(e) =>
                              handleEnquiryStatusChange(enq.id, e.target.value as EnquiryStatus)
                            }
                            className="rounded-lg border border-beige-100 bg-white px-2.5 py-1 text-xs font-semibold text-charcoal-900"
                          >
                            <option value="NEW">NEW</option>
                            <option value="CONTACTED">CONTACTED</option>
                            <option value="COUNSELLING">COUNSELLING</option>
                            <option value="INTERESTED">INTERESTED</option>
                            <option value="APPLICATION ASSISTANCE">APPLICATION ASSISTANCE</option>
                            <option value="COMPLETED">COMPLETED</option>
                            <option value="FOLLOW-UP REQUIRED">FOLLOW-UP REQUIRED</option>
                            <option value="NOT INTERESTED">NOT INTERESTED</option>
                            <option value="CANCELLED">CANCELLED</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 text-xs text-charcoal-800/65">
                          {new Date(enq.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedEnquiry(enq);
                              setDetailFollowUp(enq.follow_up_date || "");
                              setDetailNotes("");
                            }}
                            className="rounded-lg border border-beige-100 bg-ivory-50 px-3 py-1 text-xs font-semibold text-charcoal-900 hover:bg-charcoal-900 hover:text-white"
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "colleges" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
                College Management
              </h1>
              <p className="mt-1 text-sm text-charcoal-800/75">
                Manage the 5 MYRA partner institutions and their publication status.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {colleges.map((col) => (
                <div
                  key={col.id}
                  className="flex flex-col justify-between rounded-2xl border border-beige-100 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-serif text-xl font-semibold text-charcoal-900">
                        {col.name}
                      </h2>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          col.status === "published"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {col.status === "published" ? "Published" : "Draft"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-charcoal-800/70">{col.location}</p>
                    <p className="mt-3 line-clamp-3 text-sm text-charcoal-800/80">
                      {col.short_description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-beige-100 pt-4">
                    <span className="text-xs text-charcoal-800/60">Slug: {col.slug}</span>
                    <button
                      type="button"
                      disabled={savingId === col.id}
                      onClick={() => handleToggleCollegePublish(col)}
                      className="rounded-full border border-beige-100 bg-ivory-50 px-3.5 py-1.5 text-xs font-semibold text-charcoal-900 hover:border-rose-500 hover:text-rose-600"
                    >
                      {col.status === "published" ? "Unpublish" : "Publish"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "courses" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
                Courses Management
              </h1>
              <p className="mt-1 text-sm text-charcoal-800/75">
                {courses.length} active college course records in the database.
              </p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-beige-100 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-beige-100 bg-ivory-50 text-xs uppercase tracking-wider text-charcoal-800/70">
                  <tr>
                    <th className="px-4 py-3">Course Name</th>
                    <th className="px-4 py-3">Degree</th>
                    <th className="px-4 py-3">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige-100">
                  {courses.slice(0, 50).map((c) => (
                    <tr key={c.id}>
                      <td className="px-4 py-3 font-medium text-charcoal-900">{c.title}</td>
                      <td className="px-4 py-3 text-charcoal-800/75">{c.degree_level}</td>
                      <td className="px-4 py-3 text-charcoal-800/75">{c.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "techverse" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
                MYRA TechVerse Tracks
              </h1>
              <p className="mt-1 text-sm text-charcoal-800/75">
                All {TECH_PROGRAMS.length} 2026 technology tracks and module counts.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TECH_PROGRAMS.map((p) => (
                <div key={p.slug} className="rounded-2xl border border-beige-100 bg-white p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                    Track {p.trackNumber} &bull; {p.level}
                  </span>
                  <h2 className="mt-1.5 font-serif text-lg font-semibold text-charcoal-900">
                    {p.title}
                  </h2>
                  <p className="mt-1 text-xs text-charcoal-800/70">
                    {p.modules.length} Modules &bull; {p.projects.length} Projects
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "reports" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
                Reports &amp; Analytics
              </h1>
              <p className="mt-1 text-sm text-charcoal-800/75">
                Real-time breakdown of student enquiries by status.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Total Enquiries", val: stats?.totalEnquiries ?? 0 },
                { label: "Conversion Count", val: stats?.convertedEnquiries ?? 0 },
                { label: "Active Follow-ups", val: stats?.followUpEnquiries ?? 0 },
              ].map((r) => (
                <div key={r.label} className="rounded-2xl border border-beige-100 bg-white p-6">
                  <FileText className="h-5 w-5 text-rose-600" />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-charcoal-800/65">
                    {r.label}
                  </p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-charcoal-900">
                    {r.val}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "users" && user.role === "SUPER_ADMIN" && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
                Admin User Management
              </h1>
              <p className="mt-1 text-sm text-charcoal-800/75">
                Super Admin controls for creating and managing administrator accounts.
              </p>
            </div>

            <form
              onSubmit={handleCreateAdminUser}
              className="grid gap-4 rounded-2xl border border-beige-100 bg-white p-6 sm:grid-cols-2"
            >
              <input
                type="text"
                required
                value={newAdminName}
                onChange={(e) => setNewAdminName(e.target.value)}
                placeholder="Full Name"
                className="rounded-xl border border-beige-100 bg-ivory-50 px-4 py-2.5 text-sm"
              />
              <input
                type="email"
                required
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                placeholder="Email Address"
                className="rounded-xl border border-beige-100 bg-ivory-50 px-4 py-2.5 text-sm"
              />
              <select
                value={newAdminRole}
                onChange={(e) => setNewAdminRole(e.target.value as AdminRole)}
                className="rounded-xl border border-beige-100 bg-ivory-50 px-4 py-2.5 text-sm"
              >
                <option value="ENQUIRY_MANAGER">Enquiry Manager</option>
                <option value="CONTENT_MANAGER">Content Manager</option>
                <option value="SUPER_ADMIN">Super Admin</option>
              </select>
              <input
                type="password"
                required
                minLength={8}
                value={newAdminPassword}
                onChange={(e) => setNewAdminPassword(e.target.value)}
                placeholder="Password (min 8 chars)"
                className="rounded-xl border border-beige-100 bg-ivory-50 px-4 py-2.5 text-sm"
              />
              <div className="sm:col-span-2 flex items-center justify-between gap-4">
                <button
                  type="submit"
                  className="rounded-full bg-charcoal-900 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-rose-600"
                >
                  Create Admin Account
                </button>
                {userMsg && <span className="text-xs font-medium text-charcoal-900">{userMsg}</span>}
              </div>
            </form>

            <div className="overflow-x-auto rounded-2xl border border-beige-100 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-beige-100 bg-ivory-50 text-xs uppercase tracking-wider text-charcoal-800/70">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige-100">
                  {adminUsers.map((u) => (
                    <tr key={u.id}>
                      <td className="px-4 py-3 font-medium text-charcoal-900">{u.name}</td>
                      <td className="px-4 py-3 text-charcoal-800/80">{u.email}</td>
                      <td className="px-4 py-3 text-xs font-semibold">{u.role}</td>
                      <td className="px-4 py-3 text-xs">
                        {u.active ? "Active" : "Inactive"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "logs" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
                Admin Activity Logs
              </h1>
              <p className="mt-1 text-sm text-charcoal-800/75">
                Audit trail of sign-ins, content updates, and enquiry status changes.
              </p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-beige-100 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-beige-100 bg-ivory-50 text-xs uppercase tracking-wider text-charcoal-800/70">
                  <tr>
                    <th className="px-4 py-3">Time</th>
                    <th className="px-4 py-3">Admin</th>
                    <th className="px-4 py-3">Action</th>
                    <th className="px-4 py-3">Target</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige-100">
                  {allLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="px-4 py-3 text-xs text-charcoal-800/70">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-xs font-medium text-charcoal-900">
                        {log.adminEmail}
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold text-rose-600">
                        {log.action}
                      </td>
                      <td className="px-4 py-3 text-xs text-charcoal-800/80">
                        {log.target} {log.details ? `— ${log.details}` : ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {selectedEnquiry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/60 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-beige-100 bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4 border-b border-beige-100 pb-4">
                <div>
                  <p className="font-mono text-xs font-semibold text-rose-600">
                    {selectedEnquiry.reference_id}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-charcoal-900">
                    {selectedEnquiry.student_name}
                  </h2>
                  <p className="text-xs text-charcoal-800/65">
                    Submitted {new Date(selectedEnquiry.created_at).toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEnquiry(null)}
                  className="rounded-lg p-1.5 text-charcoal-800 hover:bg-ivory-50"
                  aria-label="Close details"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase text-charcoal-800/60">Mobile</p>
                  <p className="font-medium text-charcoal-900">{selectedEnquiry.mobile_number}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-charcoal-800/60">Email</p>
                  <p className="font-medium text-charcoal-900">{selectedEnquiry.email}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-charcoal-800/60">College Interested</p>
                  <p className="font-medium text-charcoal-900">{selectedEnquiry.interested_college_name}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-charcoal-800/60">Course Interested</p>
                  <p className="font-medium text-charcoal-900">{selectedEnquiry.interested_course_name}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-charcoal-800/60">City / Location</p>
                  <p className="font-medium text-charcoal-900">{selectedEnquiry.city || selectedEnquiry.location || "—"}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-charcoal-800/60">Qualification</p>
                  <p className="font-medium text-charcoal-900">{selectedEnquiry.qualification || "—"}</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-ivory-50 p-3.5 text-sm">
                <p className="text-xs font-semibold uppercase text-charcoal-800/60">Student Message</p>
                <p className="mt-1 whitespace-pre-wrap text-charcoal-900">{selectedEnquiry.message}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`tel:${selectedEnquiry.mobile_number}`}
                  className="rounded-lg bg-charcoal-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-600"
                >
                  Call Student
                </a>
                <a
                  href={`mailto:${selectedEnquiry.email}`}
                  className="rounded-lg border border-beige-100 bg-ivory-50 px-3 py-1.5 text-xs font-semibold text-charcoal-900 hover:bg-beige-100"
                >
                  Email Student
                </a>
              </div>

              <div className="mt-5 space-y-3 border-t border-beige-100 pt-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-charcoal-800/65">
                      Follow-up Date
                    </label>
                    <input
                      type="date"
                      value={detailFollowUp}
                      onChange={(e) => setDetailFollowUp(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-beige-100 bg-ivory-50 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-charcoal-800/65">
                      Status
                    </label>
                    <select
                      value={selectedEnquiry.status}
                      disabled={savingId === selectedEnquiry.id}
                      onChange={(e) =>
                        handleEnquiryStatusChange(selectedEnquiry.id, e.target.value as EnquiryStatus)
                      }
                      className="mt-1 w-full rounded-xl border border-beige-100 bg-ivory-50 px-3 py-2 text-sm font-semibold"
                    >
                      <option value="NEW">NEW</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="COUNSELLING">COUNSELLING</option>
                      <option value="INTERESTED">INTERESTED</option>
                      <option value="APPLICATION ASSISTANCE">APPLICATION ASSISTANCE</option>
                      <option value="COMPLETED">COMPLETED</option>
                      <option value="FOLLOW-UP REQUIRED">FOLLOW-UP REQUIRED</option>
                      <option value="NOT INTERESTED">NOT INTERESTED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-charcoal-800/65">
                    Add Counselling Note
                  </label>
                  <textarea
                    rows={2}
                    value={detailNotes}
                    onChange={(e) => setDetailNotes(e.target.value)}
                    placeholder="Enter counselling notes or follow-up summary..."
                    className="mt-1 w-full rounded-xl border border-beige-100 bg-ivory-50 px-3 py-2 text-sm"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={savingId === selectedEnquiry.id}
                    onClick={() => handleSaveEnquiryDetails(selectedEnquiry.id)}
                    className="rounded-full bg-charcoal-900 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-rose-600 disabled:opacity-50"
                  >
                    {savingId === selectedEnquiry.id ? "Saving..." : "Save Notes & Follow-up"}
                  </button>
                  <button
                    type="button"
                    disabled={savingId === selectedEnquiry.id}
                    onClick={() => handleDeleteEnquiry(selectedEnquiry.id, selectedEnquiry.reference_id)}
                    className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-red-700 hover:bg-red-100 disabled:opacity-50"
                  >
                    Delete Enquiry
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
