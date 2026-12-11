"use client";

import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  Laptop,
  Scale,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import type { EntranceExamRecord } from "@/types/platform";

interface EntranceExamsSectionProps {
  exams: EntranceExamRecord[];
  onGetGuidance: (examCode: string) => void;
}

function getExamIcon(code: string) {
  switch (code) {
    case "SU-DAT":
      return Sparkles;
    case "SU-LAT":
      return Scale;
    case "SU-MAT":
      return Award;
    default:
      return GraduationCap;
  }
}

export function EntranceExamsSection({
  exams,
  onGetGuidance,
}: EntranceExamsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(exams[0]?.id || "");
  const activeExam = exams.find((e) => e.id === selectedId) ?? exams[0];

  if (exams.length === 0) return null;

  return (
    <section
      id="entrance-exams"
      className="border-t border-beige-100 bg-ivory-50 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
              Course-Wise Entrance Pathways
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
              Entrance Examinations &amp; Admission Process
            </h2>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-charcoal-800/80">
              Sandip University conducts stream-specific entrance examinations
              alongside accepting eligible national/state scores. Select an
              examination below to review verified eligibility, exam pattern,
              syllabus, and counselling details.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onGetGuidance(activeExam?.code || "SU-JEE")}
            className="font-nav inline-flex shrink-0 items-center gap-2 rounded-full bg-charcoal-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white shadow-sm transition-all hover:bg-rose-600"
          >
            <Compass className="h-4 w-4 text-rose-100" />
            <span>Get Entrance Exam Guidance</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Distinction Banner: Entrance Exam vs Regular Eligibility */}
        <div className="mt-8 grid gap-4 rounded-2xl border border-rose-500/25 bg-white p-5 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
            <div>
              <h3 className="font-nav text-xs font-semibold uppercase tracking-wider text-charcoal-900">
                University Entrance Examinations
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-charcoal-800/80">
                <strong>SU-JEE</strong> (Engineering &amp; Pharmacy),{" "}
                <strong>SU-DAT</strong> (Design), <strong>SU-LAT</strong>{" "}
                (Law), and <strong>SU-MAT</strong> (Management) evaluate
                stream-specific readiness for admission.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
            <div>
              <h3 className="font-nav text-xs font-semibold uppercase tracking-wider text-charcoal-900">
                Regular &amp; National-Score Eligibility
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-charcoal-800/80">
                Eligible candidates with valid national/state scores (JEE Main,
                MHT-CET, CLAT, CAT/MAT/XAT, NIFT/NID) or direct merit where
                applicable may qualify without retaking the internal test.
              </p>
            </div>
          </div>
        </div>

        {/* 4 Stream-Specific Exam Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {exams.map((exam) => {
            const Icon = getExamIcon(exam.code);
            const isSelected = activeExam?.id === exam.id;
            return (
              <button
                key={exam.id}
                type="button"
                onClick={() => setSelectedId(exam.id)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-rose-500 bg-charcoal-900 text-white shadow-lg"
                    : "border-beige-100 bg-white text-charcoal-900 hover:-translate-y-0.5 hover:border-rose-500/45 hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                        isSelected
                          ? "bg-rose-500/20 text-rose-100"
                          : "bg-beige-100 text-rose-600"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`font-nav rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                        isSelected
                          ? "bg-rose-500 text-white"
                          : "bg-ivory-50 text-rose-600"
                      }`}
                    >
                      {exam.important_dates}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold">
                    {exam.code}
                  </h3>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      isSelected ? "text-rose-100" : "text-rose-600"
                    }`}
                  >
                    {exam.full_name}
                  </p>
                  <p
                    className={`mt-2.5 line-clamp-3 text-xs leading-relaxed ${
                      isSelected ? "text-white/80" : "text-charcoal-800/75"
                    }`}
                  >
                    {exam.courses_covered}
                  </p>
                </div>

                <span
                  className={`font-nav mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider ${
                    isSelected ? "text-rose-100" : "text-rose-600"
                  }`}
                >
                  <span>{isSelected ? "Viewing Details" : "View Exam Details"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Exam Detailed Breakdown */}
        {activeExam && (
          <div className="mt-8 rounded-3xl border border-beige-100 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-beige-100 pb-5">
              <div>
                <span className="font-nav inline-block rounded-full bg-rose-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                  {activeExam.code} · Official Verified Overview
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-charcoal-900 sm:text-3xl">
                  {activeExam.full_name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onGetGuidance(activeExam.code)}
                className="font-nav inline-flex items-center gap-2 rounded-full bg-rose-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-rose-600"
              >
                <span>Get {activeExam.code} Guidance</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl bg-ivory-50 p-4">
                <dt className="font-nav flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Courses Covered</span>
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-charcoal-800/85">
                  {activeExam.courses_covered}
                </dd>
              </div>

              <div className="rounded-2xl bg-ivory-50 p-4">
                <dt className="font-nav flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Eligibility Criteria</span>
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-charcoal-800/85">
                  {activeExam.eligibility_criteria}
                </dd>
              </div>

              <div className="rounded-2xl bg-ivory-50 p-4">
                <dt className="font-nav flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                  <Laptop className="h-3.5 w-3.5" />
                  <span>Examination Mode</span>
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-charcoal-800/85">
                  {activeExam.examination_mode}
                </dd>
              </div>

              <div className="rounded-2xl bg-ivory-50 p-4">
                <dt className="font-nav flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                  <FileText className="h-3.5 w-3.5" />
                  <span>Exam Pattern &amp; Duration</span>
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-charcoal-800/85">
                  {activeExam.exam_pattern_duration}
                </dd>
              </div>

              <div className="rounded-2xl bg-ivory-50 p-4">
                <dt className="font-nav flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                  <Award className="h-3.5 w-3.5" />
                  <span>Marking Scheme</span>
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-charcoal-800/85">
                  {activeExam.marking_scheme}
                </dd>
              </div>

              <div className="rounded-2xl bg-ivory-50 p-4">
                <dt className="font-nav flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                  <CalendarClock className="h-3.5 w-3.5" />
                  <span>Important Dates</span>
                </dt>
                <dd className="mt-1.5 text-xs font-semibold text-charcoal-900">
                  {activeExam.important_dates}
                </dd>
              </div>

              <div className="rounded-2xl bg-ivory-50 p-4 sm:col-span-2 lg:col-span-1">
                <dt className="font-nav text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                  Syllabus
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-charcoal-800/85">
                  {activeExam.syllabus}
                </dd>
              </div>

              <div className="rounded-2xl bg-ivory-50 p-4">
                <dt className="font-nav text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                  Application Process (Via MYRA)
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-charcoal-800/85">
                  {activeExam.application_process}
                </dd>
              </div>

              <div className="rounded-2xl bg-ivory-50 p-4">
                <dt className="font-nav text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                  Selection &amp; Counselling Process
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-charcoal-800/85">
                  {activeExam.selection_counselling_process}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
