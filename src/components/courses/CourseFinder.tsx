"use client";

import { ArrowRight, BookOpen, Clock, GraduationCap, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { CourseWithFee, FullCollegeProfile } from "@/types/platform";

interface CourseFinderProps {
  colleges: FullCollegeProfile[];
}

interface CourseRow {
  course: CourseWithFee;
  college: FullCollegeProfile;
}

export function CourseFinder({ colleges }: CourseFinderProps) {
  const [query, setQuery] = useState("");
  const [programCategory, setProgramCategory] = useState<"all" | "btech" | "bca">("all");
  const [degreeFilter, setDegreeFilter] = useState("all");
  const [specializationFilter, setSpecializationFilter] = useState("all");

  const allRows = useMemo<CourseRow[]>(
    () =>
      colleges.flatMap((college) =>
        college.courses.map((course) => ({ course, college }))
      ),
    [colleges]
  );

  const degrees = useMemo(
    () =>
      Array.from(new Set(allRows.map((r) => r.course.degree_level))).sort(),
    [allRows]
  );

  const specializations = useMemo(
    () =>
      Array.from(new Set(allRows.map((r) => r.course.specialization))).sort(),
    [allRows]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allRows.filter(({ course, college }) => {
      const titleLower = course.title.trim().toLowerCase();
      if (programCategory === "btech" && !titleLower.startsWith("b.tech"))
        return false;
      if (
        programCategory === "bca" &&
        !titleLower.startsWith("bca") &&
        !titleLower.startsWith("b.c.a")
      )
        return false;
      if (degreeFilter !== "all" && course.degree_level !== degreeFilter)
        return false;
      if (
        specializationFilter !== "all" &&
        course.specialization !== specializationFilter
      )
        return false;
      if (!q) return true;
      const hay = [
        course.title,
        course.degree_level,
        course.specialization,
        course.eligibility,
        college.name,
        college.location,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allRows, query, programCategory, degreeFilter, specializationFilter]);

  const btechCount = useMemo(
    () => allRows.filter((r) => r.course.title.trim().toLowerCase().startsWith("b.tech")).length,
    [allRows]
  );
  const bcaCount = useMemo(
    () =>
      allRows.filter((r) => {
        const t = r.course.title.trim().toLowerCase();
        return t.startsWith("bca") || t.startsWith("b.c.a");
      }).length,
    [allRows]
  );

  return (
    <div>
      {/* Two Main Course Categories: B.TECH & BCA */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() =>
            setProgramCategory((prev) => (prev === "btech" ? "all" : "btech"))
          }
          className={`rounded-3xl border p-6 text-left transition-all ${
            programCategory === "btech"
              ? "border-rose-500 bg-charcoal-900 text-white shadow-md"
              : "border-beige-100 bg-white text-charcoal-900 hover:border-rose-500/40"
          }`}
        >
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-500">
            B.TECH ({btechCount} Specialisations)
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold">
            B.Tech Engineering Programmes
          </h2>
          <p
            className={`mt-1 text-xs ${
              programCategory === "btech" ? "text-white/75" : "text-charcoal-800/70"
            }`}
          >
            Explore engineering programmes and specialisations across Sandip
            University &amp; JOY University.
          </p>
        </button>

        <button
          type="button"
          onClick={() =>
            setProgramCategory((prev) => (prev === "bca" ? "all" : "bca"))
          }
          className={`rounded-3xl border p-6 text-left transition-all ${
            programCategory === "bca"
              ? "border-rose-500 bg-charcoal-900 text-white shadow-md"
              : "border-beige-100 bg-white text-charcoal-900 hover:border-rose-500/40"
          }`}
        >
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-500">
            BCA ({bcaCount} Specialisations)
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold">
            BCA Computer Applications
          </h2>
          <p
            className={`mt-1 text-xs ${
              programCategory === "bca" ? "text-white/75" : "text-charcoal-800/70"
            }`}
          >
            Explore computer applications and technology specialisations across
            Sandip University &amp; JOY University.
          </p>
        </button>
      </div>
      {/* Search & Filters */}
      <div className="rounded-3xl border border-beige-100 bg-white p-5 shadow-xs sm:p-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="font-nav block text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/70">
              Search Courses
            </label>
            <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-beige-100 bg-ivory-50 px-3.5 py-2.5 focus-within:border-rose-500 focus-within:bg-white">
              <Search className="h-4 w-4 shrink-0 text-rose-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Course, specialization, or college..."
                className="w-full bg-transparent text-sm text-charcoal-900 placeholder:text-charcoal-800/45 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="font-nav block text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/70">
              Degree Level
            </label>
            <select
              value={degreeFilter}
              onChange={(e) => setDegreeFilter(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-beige-100 bg-ivory-50 px-3 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            >
              <option value="all">All Degree Levels</option>
              {degrees.map((deg) => (
                <option key={deg} value={deg}>
                  {deg}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-nav block text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/70">
              Specialization
            </label>
            <select
              value={specializationFilter}
              onChange={(e) => setSpecializationFilter(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-beige-100 bg-ivory-50 px-3 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            >
              <option value="all">All Specializations</option>
              {specializations.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-beige-100 pt-3 text-xs text-charcoal-800/75">
          <span>
            Showing <strong className="text-charcoal-900">{filtered.length}</strong>{" "}
            course records across published colleges
          </span>
          {(query ||
            degreeFilter !== "all" ||
            specializationFilter !== "all") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setDegreeFilter("all");
                setSpecializationFilter("all");
              }}
              className="font-nav font-semibold text-rose-600 hover:underline"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Course Cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filtered.map(({ course, college }) => (
          <article
            key={course.id}
            className="flex h-full flex-col justify-between rounded-3xl border border-beige-100 bg-white p-7 shadow-2xs transition-all hover:border-rose-500/45 hover:shadow-lg"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-nav inline-flex items-center gap-1.5 rounded-full bg-ivory-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-600 ring-1 ring-beige-100">
                  <GraduationCap className="h-3.5 w-3.5" />
                  {course.degree_level}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-charcoal-800/70">
                  <ShieldCheck className="h-3.5 w-3.5 text-rose-500" />
                  {course.verification_status}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-2xl font-semibold text-charcoal-900">
                {course.title}
              </h2>

              <p className="mt-1 text-xs font-medium text-rose-600">
                Offered by: {college.name} ({college.location})
              </p>

              <div className="mt-5 grid gap-3 rounded-2xl border border-beige-100 bg-ivory-50 p-4 text-xs sm:grid-cols-2">
                <div>
                  <span className="font-semibold text-charcoal-900">
                    Specialization:
                  </span>
                  <p className="mt-0.5 text-charcoal-800/80">
                    {course.specialization}
                  </p>
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 font-semibold text-charcoal-900">
                    <Clock className="h-3.5 w-3.5 text-rose-500" />
                    Duration:
                  </span>
                  <p className="mt-0.5 text-charcoal-800/80">{course.duration}</p>
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 font-semibold text-charcoal-900">
                    <BookOpen className="h-3.5 w-3.5 text-rose-500" />
                    Eligibility:
                  </span>
                  <p className="mt-0.5 text-charcoal-800/80">
                    {course.eligibility}
                  </p>
                </div>
                <div>
                  <span className="font-semibold text-charcoal-900">
                    Tuition Fee:
                  </span>
                  <p className="mt-0.5 text-charcoal-800/80">
                    {course.fee?.tuition_fee || "Awaiting Verification"}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-beige-100 pt-4">
              <Link
                href={`/colleges/${college.slug}#courses`}
                className="font-nav inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-rose-600 hover:text-charcoal-900"
              >
                <span>View College Profile</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/colleges/${college.slug}#enquiry`}
                className="font-nav rounded-full bg-charcoal-900 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white hover:bg-rose-600"
              >
                Enquire
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
