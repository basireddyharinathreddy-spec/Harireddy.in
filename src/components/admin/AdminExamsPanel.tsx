"use client";

import { ExternalLink, Save } from "lucide-react";
import { useEffect, useState } from "react";
import type { EntranceExamRecord, FullCollegeProfile } from "@/types/platform";

interface AdminExamsPanelProps {
  college: FullCollegeProfile;
  onRefresh: () => Promise<void>;
  onToast: (msg: string) => void;
}

export function AdminExamsPanel({
  college,
  onRefresh,
  onToast,
}: AdminExamsPanelProps) {
  const [exams, setExams] = useState<EntranceExamRecord[]>(
    college.university_details?.entrance_exams ?? []
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setExams(college.university_details?.entrance_exams ?? []);
  }, [college]);

  function updateField(
    index: number,
    field: keyof EntranceExamRecord,
    value: string
  ) {
    setExams((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      )
    );
  }

  async function handleSaveAll() {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/dashboard", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_entrance_exams",
          college_id: college.id,
          entrance_exams: exams,
        }),
      });
      if (res.ok) {
        await onRefresh();
        onToast("Entrance examination records saved.");
      }
    } finally {
      setSaving(false);
    }
  }

  if (!college.university_details) {
    return (
      <div className="rounded-3xl border border-beige-100 bg-white p-10 text-center text-sm text-charcoal-800/70">
        Entrance examination records are enabled for university profiles (e.g.,
        Sandip University, Nashik).
      </div>
    );
  }

  const inputClass =
    "mt-1 w-full rounded-xl border border-beige-100 bg-ivory-50 px-3 py-2 text-xs text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-beige-100 bg-white p-5">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-charcoal-900">
            Entrance Examinations Editor — {college.name}
          </h3>
          <p className="mt-1 text-xs text-charcoal-800/75">
            Update verified exam schedules, eligibility, patterns, syllabus, and
            private official source references. Use &quot;Upcoming Schedule
            Awaited&quot; when new dates are not yet published.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSaveAll}
          disabled={saving}
          className="font-nav inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-rose-600 disabled:opacity-60"
        >
          <Save className="h-3.5 w-3.5" />
          <span>{saving ? "Saving..." : "Save All Exams"}</span>
        </button>
      </div>

      {exams.map((exam, idx) => (
        <div
          key={exam.id}
          className="rounded-2xl border border-beige-100 bg-white p-6 shadow-2xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-beige-100 pb-3">
            <h4 className="font-serif text-2xl font-semibold text-charcoal-900">
              {exam.code} — {exam.full_name}
            </h4>
            {exam.source_url && (
              <a
                href={exam.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-nav inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-rose-600 hover:underline"
              >
                <span>Private Admin Source</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/75">
                Full Examination Name
              </label>
              <input
                type="text"
                value={exam.full_name}
                onChange={(e) => updateField(idx, "full_name", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/75">
                Important Dates (Never show expired dates)
              </label>
              <input
                type="text"
                value={exam.important_dates}
                onChange={(e) =>
                  updateField(idx, "important_dates", e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/75">
                Courses Covered
              </label>
              <textarea
                rows={2}
                value={exam.courses_covered}
                onChange={(e) =>
                  updateField(idx, "courses_covered", e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/75">
                Eligibility Criteria
              </label>
              <textarea
                rows={2}
                value={exam.eligibility_criteria}
                onChange={(e) =>
                  updateField(idx, "eligibility_criteria", e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/75">
                Examination Mode
              </label>
              <input
                type="text"
                value={exam.examination_mode}
                onChange={(e) =>
                  updateField(idx, "examination_mode", e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/75">
                Exam Pattern &amp; Duration
              </label>
              <input
                type="text"
                value={exam.exam_pattern_duration}
                onChange={(e) =>
                  updateField(idx, "exam_pattern_duration", e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/75">
                Marking Scheme
              </label>
              <input
                type="text"
                value={exam.marking_scheme}
                onChange={(e) =>
                  updateField(idx, "marking_scheme", e.target.value)
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/75">
                Private Official Source URL (Admin Only)
              </label>
              <input
                type="url"
                value={exam.source_url}
                onChange={(e) => updateField(idx, "source_url", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/75">
                Syllabus
              </label>
              <textarea
                rows={2}
                value={exam.syllabus}
                onChange={(e) => updateField(idx, "syllabus", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/75">
                Application &amp; Counselling Process
              </label>
              <textarea
                rows={2}
                value={exam.selection_counselling_process}
                onChange={(e) =>
                  updateField(
                    idx,
                    "selection_counselling_process",
                    e.target.value
                  )
                }
                className={inputClass}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
