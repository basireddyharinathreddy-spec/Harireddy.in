"use client";

import {
  BookOpen,
  Building2,
  CheckCircle2,
  Image as ImageIcon,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Plus,
  Save,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { AdminEnquiriesPanel } from "@/components/admin/AdminEnquiriesPanel";
import type { AdminSessionPayload } from "@/lib/auth";
import type {
  AdminNotification,
  EnquiryRecord,
  FullCollegeProfile,
  VerificationStatus,
} from "@/types/platform";

interface AdminDashboardClientProps {
  initialSession: AdminSessionPayload | null;
}

type TabKey = "colleges" | "courses" | "gallery" | "enquiries";

export function AdminDashboardClient({
  initialSession,
}: AdminDashboardClientProps) {
  const [session, setSession] = useState<AdminSessionPayload | null>(
    initialSession
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<TabKey>("colleges");
  const [colleges, setColleges] = useState<FullCollegeProfile[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [selectedCollegeId, setSelectedCollegeId] = useState("");
  const [loadingData, setLoadingData] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Editable college form state
  const [collegeForm, setCollegeForm] = useState({
    name: "",
    slug: "",
    location: "",
    institution_type: "",
    logo_url: "",
    campus_image_url: "",
    short_description: "",
    about_text: "",
    affiliation_accreditation: "",
    placement_info: "",
    contact_email: "",
    contact_phone: "",
    website_url: "",
    address: "",
    source_url: "",
    verification_status: "Awaiting Verification" as VerificationStatus,
    last_verified_date: "",
    is_featured: false,
    status: "published" as "published" | "draft",
    campus_infrastructure: "",
    hostel_availability: "",
    transport_availability: "",
    admission_process: "",
    important_dates: "",
    required_documents: "",
    application_info: "",
    announcement_title: "",
    announcement_body: "",
    announcement_expires_at: "",
  });

  // New / Edit Course form
  const [newCourse, setNewCourse] = useState({
    id: "",
    title: "",
    degree_level: "Undergraduate",
    specialization: "",
    duration: "",
    eligibility: "",
    tuition_fee: "",
    fee_period: "Per Year",
    verification_status: "Awaiting Verification" as VerificationStatus,
    source_url: "",
  });

  // Gallery form
  const [galleryUrl, setGalleryUrl] = useState("");
  const [galleryCaption, setGalleryCaption] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetch("/api/admin/dashboard");
      if (!res.ok) return;
      const data = (await res.json()) as {
        colleges: FullCollegeProfile[];
        enquiries: EnquiryRecord[];
        notifications?: AdminNotification[];
      };
      setColleges(data.colleges);
      setEnquiries(data.enquiries);
      setNotifications(data.notifications ?? []);
      setSelectedCollegeId((prev) => prev || data.colleges[0]?.id || "");
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (session) {
      loadDashboard();
    }
  }, [session, loadDashboard]);

  const activeCollege = colleges.find((c) => c.id === selectedCollegeId);

  useEffect(() => {
    if (!activeCollege) return;
    setCollegeForm({
      name: activeCollege.name,
      slug: activeCollege.slug,
      location: activeCollege.location,
      institution_type: activeCollege.institution_type,
      logo_url: activeCollege.logo_url,
      campus_image_url: activeCollege.campus_image_url,
      short_description: activeCollege.short_description,
      about_text: activeCollege.about_text,
      affiliation_accreditation: activeCollege.affiliation_accreditation,
      placement_info: activeCollege.placement_info,
      contact_email: activeCollege.contact_email,
      contact_phone: activeCollege.contact_phone,
      website_url: activeCollege.website_url,
      address: activeCollege.address,
      source_url: activeCollege.source_url,
      verification_status: activeCollege.verification_status,
      last_verified_date: activeCollege.last_verified_date || "",
      is_featured: activeCollege.is_featured,
      status: activeCollege.status,
      campus_infrastructure:
        activeCollege.facilities?.campus_infrastructure || "",
      hostel_availability:
        activeCollege.facilities?.hostel_availability || "",
      transport_availability:
        activeCollege.facilities?.transport_availability || "",
      admission_process: activeCollege.admission?.admission_process || "",
      important_dates: activeCollege.admission?.important_dates || "",
      required_documents: activeCollege.admission?.required_documents || "",
      application_info: activeCollege.admission?.application_info || "",
      announcement_title: activeCollege.admission?.announcement_title || "",
      announcement_body: activeCollege.admission?.announcement_body || "",
      announcement_expires_at:
        activeCollege.admission?.announcement_expires_at || "",
    });
  }, [activeCollege]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        user?: AdminSessionPayload;
      };
      if (!res.ok || !data.ok) {
        setAuthError(data.error || "Sign in failed.");
        return;
      }
      setSession(data.user ?? null);
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setSession(null);
  }

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  async function handleSaveCollege(e: FormEvent) {
    e.preventDefault();
    if (!activeCollege) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_college",
          college: {
            id: activeCollege.id,
            slug: collegeForm.slug,
            name: collegeForm.name,
            location: collegeForm.location,
            institution_type: collegeForm.institution_type,
            logo_url: collegeForm.logo_url,
            campus_image_url: collegeForm.campus_image_url,
            short_description: collegeForm.short_description,
            about_text: collegeForm.about_text,
            affiliation_accreditation: collegeForm.affiliation_accreditation,
            placement_info: collegeForm.placement_info,
            contact_email: collegeForm.contact_email,
            contact_phone: collegeForm.contact_phone,
            website_url: collegeForm.website_url,
            address: collegeForm.address,
            source_url: collegeForm.source_url,
            verification_status: collegeForm.verification_status,
            last_verified_date: collegeForm.last_verified_date || null,
            is_featured: collegeForm.is_featured,
            status: collegeForm.status,
          },
          facilities: {
            campus_infrastructure: collegeForm.campus_infrastructure,
            hostel_availability: collegeForm.hostel_availability,
            transport_availability: collegeForm.transport_availability,
          },
          admission: {
            admission_process: collegeForm.admission_process,
            important_dates: collegeForm.important_dates,
            required_documents: collegeForm.required_documents,
            application_info: collegeForm.application_info,
            announcement_title: collegeForm.announcement_title,
            announcement_body: collegeForm.announcement_body,
            announcement_expires_at:
              collegeForm.announcement_expires_at || null,
            verification_status: collegeForm.verification_status,
          },
        }),
      });
      if (res.ok) {
        await loadDashboard();
        showToast("College profile and admissions saved.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveCourse(e: FormEvent) {
    e.preventDefault();
    if (!activeCollege || !newCourse.title.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "upsert_course",
          course: {
            id: newCourse.id || undefined,
            college_id: activeCollege.id,
            title: newCourse.title,
            degree_level: newCourse.degree_level,
            specialization: newCourse.specialization || "Awaiting Verification",
            duration: newCourse.duration || "Awaiting Verification",
            eligibility: newCourse.eligibility || "Awaiting Verification",
            verification_status: newCourse.verification_status,
            source_url: newCourse.source_url,
          },
          fee: {
            tuition_fee: newCourse.tuition_fee || "Awaiting Verification",
            fee_period: newCourse.fee_period,
            verification_status: newCourse.verification_status,
          },
        }),
      });
      if (res.ok) {
        setNewCourse({
          id: "",
          title: "",
          degree_level: "Undergraduate",
          specialization: "",
          duration: "",
          eligibility: "",
          tuition_fee: "",
          fee_period: "Per Year",
          verification_status: "Awaiting Verification",
          source_url: "",
        });
        await loadDashboard();
        showToast("Course and fee record saved.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleAddGallery(e: FormEvent) {
    e.preventDefault();
    if (!activeCollege || !galleryUrl.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_gallery",
          college_id: activeCollege.id,
          image_url: galleryUrl.trim(),
          caption: galleryCaption.trim(),
        }),
      });
      if (res.ok) {
        setGalleryUrl("");
        setGalleryCaption("");
        await loadDashboard();
        showToast("Gallery image added.");
      }
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "mt-1 w-full rounded-xl border border-beige-100 bg-ivory-50 px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none";

  if (!session) {
    return (
      <div className="mx-auto max-w-md py-16 px-4">
        <form
          onSubmit={handleLogin}
          className="rounded-3xl border border-beige-100 bg-white p-8 shadow-lg"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-beige-100 text-rose-600">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-5 font-serif text-3xl font-semibold text-charcoal-900">
            MYRA Admin Portal
          </h1>
          <p className="mt-2 text-sm text-charcoal-800/75">
            Sign in with your administrator credentials to manage colleges,
            courses, admissions, and student enquiries.
          </p>

          {authError && (
            <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
              {authError}
            </p>
          )}

          <div className="mt-5 space-y-4">
            <div>
              <label className="font-nav block text-[11px] font-semibold uppercase tracking-wider text-charcoal-900">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@myraeducationalservices.local"
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-nav block text-[11px] font-semibold uppercase tracking-wider text-charcoal-900">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="font-nav mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-charcoal-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white hover:bg-rose-600 disabled:opacity-60"
          >
            {authLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <span>Sign In</span>
            )}
          </button>

          <p className="mt-5 rounded-xl bg-ivory-50 p-3 text-[11px] leading-relaxed text-charcoal-800/70">
            Configure <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code>, and{" "}
            <code>ADMIN_SESSION_SECRET</code> in <code>.env.local</code> for
            production deployments.
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-beige-100 pb-6">
        <div>
          <span className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
            Role: {session.role}
          </span>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-charcoal-900">
            MYRA Administration Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {toast && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {toast}
            </span>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="font-nav inline-flex items-center gap-2 rounded-full border border-beige-100 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-charcoal-900 hover:bg-ivory-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { key: "colleges" as const, label: "Colleges & Admissions", icon: Building2 },
          { key: "courses" as const, label: "Courses & Fees", icon: BookOpen },
          { key: "gallery" as const, label: "College Gallery", icon: ImageIcon },
          {
            key: "enquiries" as const,
            label: `Student Enquiries (${enquiries.length})`,
            icon: Inbox,
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`font-nav inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                active
                  ? "bg-charcoal-900 text-white"
                  : "border border-beige-100 bg-white text-charcoal-900 hover:bg-ivory-50"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {loadingData ? (
        <div className="py-16 text-center text-sm text-charcoal-800/70">
          Loading dashboard records...
        </div>
      ) : (
        <div className="mt-8">
          {/* College Selector for Colleges / Courses / Gallery */}
          {tab !== "enquiries" && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-beige-100 bg-white p-4">
              <div className="flex flex-1 items-center gap-3">
                <label className="font-nav text-xs font-semibold uppercase tracking-wider text-charcoal-900">
                  Active College:
                </label>
                <select
                  value={selectedCollegeId}
                  onChange={(e) => setSelectedCollegeId(e.target.value)}
                  className="max-w-md flex-1 rounded-xl border border-beige-100 bg-ivory-50 px-3 py-2 text-sm text-charcoal-900"
                >
                  {colleges.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.slug} — {c.name}
                    </option>
                  ))}
                </select>
              </div>
              {activeCollege && (
                <Link
                  href={`/colleges/${activeCollege.slug}`}
                  target="_blank"
                  className="font-nav text-xs font-semibold uppercase tracking-wider text-rose-600 hover:underline"
                >
                  Preview Live Profile ↗
                </Link>
              )}
            </div>
          )}

          {/* TAB 1: COLLEGES & ADMISSIONS */}
          {tab === "colleges" && activeCollege && (
            <form
              onSubmit={handleSaveCollege}
              className="space-y-6 rounded-3xl border border-beige-100 bg-white p-6 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    College Name
                  </label>
                  <input
                    type="text"
                    value={collegeForm.name}
                    onChange={(e) =>
                      setCollegeForm({ ...collegeForm, name: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Location
                  </label>
                  <input
                    type="text"
                    value={collegeForm.location}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        location: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Institution Type
                  </label>
                  <input
                    type="text"
                    value={collegeForm.institution_type}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        institution_type: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Logo URL
                  </label>
                  <input
                    type="text"
                    value={collegeForm.logo_url}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        logo_url: e.target.value,
                      })
                    }
                    placeholder="/images/..."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Campus Image URL
                  </label>
                  <input
                    type="text"
                    value={collegeForm.campus_image_url}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        campus_image_url: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Verification Status
                  </label>
                  <select
                    value={collegeForm.verification_status}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        verification_status: e.target
                          .value as VerificationStatus,
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Awaiting Verification">
                      Awaiting Verification
                    </option>
                    <option value="Verified">Verified</option>
                    <option value="Needs Review">Needs Review</option>
                  </select>
                </div>

                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Official Source URL
                  </label>
                  <input
                    type="url"
                    value={collegeForm.source_url}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        source_url: e.target.value,
                      })
                    }
                    placeholder="https://official-college-site..."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Last Verified Date
                  </label>
                  <input
                    type="date"
                    value={collegeForm.last_verified_date}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        last_verified_date: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Publish Status
                  </label>
                  <select
                    value={collegeForm.status}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        status: e.target.value as "published" | "draft",
                      })
                    }
                    className={inputClass}
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft (Hidden)</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Short Description
                  </label>
                  <textarea
                    rows={3}
                    value={collegeForm.short_description}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        short_description: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    About the College
                  </label>
                  <textarea
                    rows={3}
                    value={collegeForm.about_text}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        about_text: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Affiliation &amp; Accreditation
                  </label>
                  <input
                    type="text"
                    value={collegeForm.affiliation_accreditation}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        affiliation_accreditation: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Placement Information
                  </label>
                  <input
                    type="text"
                    value={collegeForm.placement_info}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        placement_info: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Hostel Availability
                  </label>
                  <input
                    type="text"
                    value={collegeForm.hostel_availability}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        hostel_availability: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Campus Infrastructure
                  </label>
                  <input
                    type="text"
                    value={collegeForm.campus_infrastructure}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        campus_infrastructure: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Admission Announcement Title
                  </label>
                  <input
                    type="text"
                    value={collegeForm.announcement_title}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        announcement_title: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="font-nav text-[11px] font-semibold uppercase text-charcoal-900">
                    Important Dates
                  </label>
                  <input
                    type="text"
                    value={collegeForm.important_dates}
                    onChange={(e) =>
                      setCollegeForm({
                        ...collegeForm,
                        important_dates: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex justify-end border-t border-beige-100 pt-5">
                <button
                  type="submit"
                  disabled={saving}
                  className="font-nav inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-rose-600 disabled:opacity-60"
                >
                  <Save className="h-4 w-4" />
                  <span>{saving ? "Saving..." : "Save College Record"}</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: COURSES & FEES */}
          {tab === "courses" && activeCollege && (
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                  Courses at {activeCollege.name}
                </h2>
                {activeCollege.courses.map((course) => (
                  <div
                    key={course.id}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-beige-100 bg-white p-5"
                  >
                    <div>
                      <h3 className="font-semibold text-charcoal-900">
                        {course.title}
                      </h3>
                      <p className="mt-1 text-xs text-charcoal-800/75">
                        {course.degree_level} • {course.duration} • Fee:{" "}
                        {course.fee?.tuition_fee || "Awaiting Verification"}
                      </p>
                      <p className="mt-1 text-xs text-charcoal-800/70">
                        Eligibility: {course.eligibility}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setNewCourse({
                          id: course.id,
                          title: course.title,
                          degree_level: course.degree_level,
                          specialization: course.specialization,
                          duration: course.duration,
                          eligibility: course.eligibility,
                          tuition_fee: course.fee?.tuition_fee || "",
                          fee_period: course.fee?.fee_period || "Per Year",
                          verification_status: course.verification_status,
                          source_url: course.source_url,
                        })
                      }
                      className="font-nav shrink-0 rounded-full border border-beige-100 px-3.5 py-1.5 text-[11px] font-semibold uppercase text-rose-600 hover:bg-ivory-50"
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSaveCourse}
                className="rounded-3xl border border-beige-100 bg-white p-6 lg:col-span-5"
              >
                <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold text-charcoal-900">
                  <Plus className="h-5 w-5 text-rose-500" />
                  <span>{newCourse.id ? "Edit Course" : "Add Course"}</span>
                </h3>
                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Course Title"
                    value={newCourse.title}
                    onChange={(e) =>
                      setNewCourse({ ...newCourse, title: e.target.value })
                    }
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Degree Level (e.g., Undergraduate)"
                    value={newCourse.degree_level}
                    onChange={(e) =>
                      setNewCourse({
                        ...newCourse,
                        degree_level: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Specialization"
                    value={newCourse.specialization}
                    onChange={(e) =>
                      setNewCourse({
                        ...newCourse,
                        specialization: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Duration (e.g., 4 Years)"
                    value={newCourse.duration}
                    onChange={(e) =>
                      setNewCourse({ ...newCourse, duration: e.target.value })
                    }
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Eligibility"
                    value={newCourse.eligibility}
                    onChange={(e) =>
                      setNewCourse({
                        ...newCourse,
                        eligibility: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Verified Tuition Fee"
                    value={newCourse.tuition_fee}
                    onChange={(e) =>
                      setNewCourse({
                        ...newCourse,
                        tuition_fee: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="font-nav mt-5 w-full rounded-full bg-charcoal-900 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-rose-600"
                >
                  Save Course &amp; Fee
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: GALLERY & MEDIA SOURCES (PRIVATE ADMIN VIEW) */}
          {tab === "gallery" && activeCollege && (
            <div className="space-y-8">
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                      Photos ({activeCollege.gallery.length}) — ID:{" "}
                      <span className="font-mono text-sm text-rose-600">
                        {activeCollege.id}
                      </span>
                    </h3>
                  </div>
                  <div className="grid max-h-[520px] gap-4 overflow-y-auto pr-1 sm:grid-cols-2">
                    {activeCollege.gallery.map((g) => (
                      <div
                        key={g.id}
                        className="rounded-2xl border border-beige-100 bg-white p-4"
                      >
                        {g.category && (
                          <span className="font-nav inline-block rounded-full bg-ivory-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rose-600">
                            {g.category}
                          </span>
                        )}
                        <p className="mt-1.5 text-xs font-semibold text-charcoal-900">
                          {g.caption || "No caption"}
                        </p>
                        <p className="mt-1 truncate text-[11px] text-charcoal-800/60">
                          {g.image_url}
                        </p>
                        {g.source_url && (
                          <p className="mt-2 truncate border-t border-beige-100 pt-2 text-[11px] text-charcoal-800/75">
                            Source:{" "}
                            <a
                              href={g.source_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-rose-600 underline"
                            >
                              {g.source_label || g.source_url}
                            </a>
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <form
                  onSubmit={handleAddGallery}
                  className="self-start rounded-3xl border border-beige-100 bg-white p-6 lg:col-span-5"
                >
                  <h3 className="font-serif text-2xl font-semibold text-charcoal-900">
                    Add Gallery Image
                  </h3>
                  <input
                    type="text"
                    required
                    placeholder="Image URL (/images/... or https://...)"
                    value={galleryUrl}
                    onChange={(e) => setGalleryUrl(e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Caption"
                    value={galleryCaption}
                    onChange={(e) => setGalleryCaption(e.target.value)}
                    className={inputClass}
                  />
                  <button
                    type="submit"
                    disabled={saving}
                    className="font-nav mt-5 w-full rounded-full bg-charcoal-900 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-rose-600"
                  >
                    Add to Gallery
                  </button>
                </form>
              </div>

              {/* Official Video Sources (Private Admin Panel) */}
              {activeCollege.videos && activeCollege.videos.length > 0 && (
                <div className="rounded-3xl border border-beige-100 bg-white p-6">
                  <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                    Official Video Gallery ({activeCollege.videos.length})
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {activeCollege.videos.map((v) => (
                      <div
                        key={v.id}
                        className="rounded-2xl border border-beige-100 bg-ivory-50 p-4"
                      >
                        <span className="font-nav inline-block rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rose-600">
                          {v.category}
                        </span>
                        <p className="mt-1.5 text-xs font-semibold text-charcoal-900">
                          {v.title}
                        </p>
                        <p className="mt-1 truncate text-[11px] text-charcoal-800/65">
                          {v.youtube_url}
                        </p>
                        {v.source_url && (
                          <p className="mt-2 truncate border-t border-beige-100 pt-2 text-[11px] text-charcoal-800/75">
                            Source:{" "}
                            <a
                              href={v.source_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-rose-600 underline"
                            >
                              {v.source_label || v.source_url}
                            </a>
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: STUDENT ENQUIRIES */}
          {tab === "enquiries" && (
            <AdminEnquiriesPanel
              enquiries={enquiries}
              colleges={colleges}
              notifications={notifications}
              onRefresh={loadDashboard}
              onToast={(msg) => setToast(msg)}
            />
          )}
        </div>
      )}
    </div>
  );
}
