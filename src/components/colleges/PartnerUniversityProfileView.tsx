"use client";

import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Bus,
  CheckCircle2,
  Compass,
  FlaskConical,
  GraduationCap,
  Home,
  Layers,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FavouriteButton } from "@/components/colleges/FavouriteButton";
import { UniversityMediaGallery } from "@/components/colleges/UniversityMediaGallery";
import { StudentEnquiryForm } from "@/components/enquiries/StudentEnquiryForm";
import { FaqAccordion } from "@/components/support/FaqAccordion";
import type { FullCollegeProfile } from "@/types/platform";

interface PartnerUniversityProfileViewProps {
  college: FullCollegeProfile;
  allColleges: FullCollegeProfile[];
}

interface BrandTheme {
  heroBg: string;
  heroOverlay: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  badgeBg: string;
  badgeText: string;
  ctaBg: string;
  ctaHover: string;
  ctaText: string;
  tagline: string;
}

const UNIVERSITY_THEMES: Record<string, BrandTheme> = {
  "col-09": {
    heroBg: "bg-[#1A080B]",
    heroOverlay:
      "bg-gradient-to-r from-[#1A080B]/95 via-[#2A0D12]/85 to-[#1A080B]/55",
    accentBg: "bg-[#7A1C24]",
    accentText: "text-[#7A1C24]",
    accentBorder: "border-[#C59B27]/40",
    badgeBg: "bg-[#C59B27]/20 border-[#C59B27]/45",
    badgeText: "text-[#F6DFA0]",
    ctaBg: "bg-[#C59B27]",
    ctaHover: "hover:bg-[#D9B145]",
    ctaText: "text-[#1A080B]",
    tagline: "1989 Educational Legacy · Foothills of Mussoorie, Dehradun",
  },
  "col-10": {
    heroBg: "bg-[#07132B]",
    heroOverlay:
      "bg-gradient-to-r from-[#07132B]/95 via-[#0F244D]/85 to-[#07132B]/55",
    accentBg: "bg-[#1E3A8A]",
    accentText: "text-[#1E3A8A]",
    accentBorder: "border-[#0284C7]/40",
    badgeBg: "bg-[#0284C7]/20 border-[#38BDF8]/40",
    badgeText: "text-[#BAE6FD]",
    ctaBg: "bg-[#38BDF8]",
    ctaHover: "hover:bg-[#7DD3FC]",
    ctaText: "text-[#07132B]",
    tagline: "50-Acre Devanahalli Campus · Near Bengaluru International Airport",
  },
  "col-11": {
    heroBg: "bg-[#051B14]",
    heroOverlay:
      "bg-gradient-to-r from-[#051B14]/95 via-[#0A2E22]/85 to-[#051B14]/55",
    accentBg: "bg-[#0F5132]",
    accentText: "text-[#0F5132]",
    accentBorder: "border-[#D97706]/40",
    badgeBg: "bg-[#D97706]/20 border-[#FBBF24]/40",
    badgeText: "text-[#FDE68A]",
    ctaBg: "bg-[#F59E0B]",
    ctaHover: "hover:bg-[#FBBF24]",
    ctaText: "text-[#051B14]",
    tagline: "NAAC 'A' Accredited · VTU Affiliated · KCET E108 | COMEDK E116",
  },
  "col-04": {
    heroBg: "bg-[#111827]",
    heroOverlay:
      "bg-gradient-to-r from-[#111827]/95 via-[#1F2937]/85 to-[#111827]/55",
    accentBg: "bg-[#B45309]",
    accentText: "text-[#B45309]",
    accentBorder: "border-[#D97706]/40",
    badgeBg: "bg-[#D97706]/20 border-[#FBBF24]/40",
    badgeText: "text-[#FDE68A]",
    ctaBg: "bg-[#F59E0B]",
    ctaHover: "hover:bg-[#FBBF24]",
    ctaText: "text-[#111827]",
    tagline: "UGC Recognised Private University · 100-Acre Hyderabad Campus",
  },
};

const DEFAULT_THEME: BrandTheme = UNIVERSITY_THEMES["col-04"];

const SECTION_LINKS = [
  { id: "overview", label: "Overview" },
  { id: "programs", label: "Schools" },
  { id: "courses", label: "Courses" },
  { id: "admissions", label: "Admissions" },
  { id: "fees", label: "Fees" },
  { id: "scholarships", label: "Scholarships" },
  { id: "placements", label: "Placements" },
  { id: "infrastructure", label: "Campus & Hostels" },
  { id: "gallery", label: "Gallery" },
  { id: "faq", label: "FAQ" },
  { id: "myra-enquiry", label: "Enquire" },
];

export function PartnerUniversityProfileView({
  college,
  allColleges,
}: PartnerUniversityProfileViewProps) {
  const details = college.university_details!;
  const theme = UNIVERSITY_THEMES[college.id] ?? DEFAULT_THEME;

  const [degreeFilter, setDegreeFilter] = useState<string>("All");
  const [courseSearch, setCourseSearch] = useState("");
  const [preselectedCourseId, setPreselectedCourseId] = useState("");
  const [preselectedSchool, setPreselectedSchool] = useState("");

  const degreeLevels = useMemo(() => {
    const levels = Array.from(
      new Set(college.courses.map((c) => c.degree_level).filter(Boolean))
    );
    return ["All", ...levels];
  }, [college.courses]);

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    return college.courses.filter((c) => {
      if (degreeFilter !== "All" && c.degree_level !== degreeFilter) {
        return false;
      }
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.specialization.toLowerCase().includes(q) ||
        (c.school_name || "").toLowerCase().includes(q)
      );
    });
  }, [college.courses, degreeFilter, courseSearch]);

  function jumpToEnquiry(schoolName?: string, courseId?: string) {
    if (schoolName) setPreselectedSchool(schoolName);
    if (courseId) setPreselectedCourseId(courseId);
    document
      .getElementById("myra-enquiry")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="bg-white text-charcoal-900">
      {/* 1. UNIVERSITY-SPECIFIC FULL-WIDTH HERO SECTION */}
      <section
        className={`relative overflow-hidden border-b border-white/10 text-white ${theme.heroBg}`}
      >
        <div className="absolute inset-0">
          <Image
            src={college.campus_image_url}
            alt={`${college.name} Campus`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
          <div className={`absolute inset-0 ${theme.heroOverlay}`} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          {/* Top Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/colleges"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white/95 backdrop-blur-sm transition hover:bg-white/20"
            >
              ← Back to Explore Colleges
            </Link>
            <FavouriteButton
              slug={college.slug}
              collegeName={college.name}
            />
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {/* Official University Logo + Badges */}
              <div className="mb-6 flex flex-wrap items-center gap-4">
                {college.logo_url && (
                  <div className="inline-flex h-16 items-center justify-center rounded-2xl border border-white/30 bg-white/95 px-5 py-2 shadow-xl sm:h-20">
                    <Image
                      src={college.logo_url}
                      alt={`${college.name} Official Logo`}
                      width={220}
                      height={64}
                      priority
                      className="h-11 w-auto max-w-[190px] object-contain sm:h-14 sm:max-w-[220px]"
                    />
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${theme.badgeBg} ${theme.badgeText}`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {college.verification_status} Profile
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/90">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    MYRA Guided Admissions
                  </span>
                </div>
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                {theme.tagline}
              </p>

              <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                {college.name}
              </h1>

              <p className="mt-3 flex flex-wrap items-center gap-2 text-sm font-medium text-white/85 sm:text-base">
                <MapPin className="h-4 w-4 shrink-0 text-white/75" aria-hidden="true" />
                <span>{college.location}</span>
                <span aria-hidden="true">•</span>
                <span>{college.institution_type}</span>
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                {college.short_description}
              </p>

              {/* MYRA-Only Primary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => jumpToEnquiry()}
                  className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.08em] shadow-lg transition ${theme.ctaBg} ${theme.ctaHover} ${theme.ctaText}`}
                >
                  <span>Enquire Through MYRA</span>
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("admissions")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <span>Get Admission Guidance</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("fees")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <span>Check Fee Structure</span>
                </button>
              </div>
            </div>

            {/* Key Academic Highlights Card */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
                  Key Institutional Highlights
                </h2>
                <dl className="mt-4 space-y-3.5 text-sm">
                  <div className="border-b border-white/10 pb-3">
                    <dt className="text-xs text-white/65">Established</dt>
                    <dd className="mt-0.5 font-semibold text-white">
                      {details.established_year}
                    </dd>
                  </div>
                  <div className="border-b border-white/10 pb-3">
                    <dt className="text-xs text-white/65">Campus</dt>
                    <dd className="mt-0.5 font-semibold text-white">
                      {details.campus_area}
                    </dd>
                  </div>
                  <div className="border-b border-white/10 pb-3">
                    <dt className="text-xs text-white/65">Programmes Listed</dt>
                    <dd className="mt-0.5 font-semibold text-white">
                      {college.courses.length} Verified Programmes across{" "}
                      {details.schools.length} Academic Units
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-white/65">Counselling Channel</dt>
                    <dd className="mt-0.5 font-semibold text-white">
                      100% MYRA Guided Admission Support
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Section Navigation */}
      <nav
        aria-label="University profile sections"
        className="sticky top-0 z-30 border-b border-beige-100 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {SECTION_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="shrink-0 rounded-full border border-beige-100 bg-ivory-50 px-3.5 py-1.5 text-xs font-semibold text-charcoal-800 transition hover:border-charcoal-900 hover:bg-charcoal-900 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* A & B. OVERVIEW & UNIVERSITY HIGHLIGHTS */}
      <section id="overview" className="border-b border-beige-100 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accentText}`}>
                A. Institutional Overview
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
                About {college.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal-800/85">
                {college.about_text}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-800/65">
                    Recognition & Approvals
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-charcoal-900">
                    {college.affiliation_accreditation}
                  </p>
                </div>
                <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-800/65">
                    Campus Address
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-charcoal-900">
                    {college.address}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-beige-100 bg-ivory-50/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-800/65">
                  Vision & Mission
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal-800/85">
                  {details.vision_mission}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-beige-100 bg-ivory-50 p-7">
                <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accentText}`}>
                  B. University Highlights
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-charcoal-900">
                  Key Milestones & Strengths
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {details.milestones.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-charcoal-800/85">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`}
                        aria-hidden="true"
                      />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-beige-100 pt-5">
                  <p className="text-xs text-charcoal-800/70">
                    Need verified guidance on eligibility, seats, or fee structure?
                  </p>
                  <button
                    type="button"
                    onClick={() => jumpToEnquiry()}
                    className={`mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition ${theme.accentBg} hover:opacity-90`}
                  >
                    <span>Talk to MYRA Counsellor</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. ACADEMIC PROGRAMS (SCHOOLS & DEPARTMENTS) */}
      <section id="programs" className="border-b border-beige-100 bg-ivory-50/60 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accentText}`}>
            C. Academic Programs
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
            Academic Schools & Departments
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {details.schools.map((school) => (
              <div
                key={school.id}
                className="flex flex-col justify-between rounded-3xl border border-beige-100 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-ivory-50 px-3 py-1 text-xs font-semibold text-charcoal-800 ring-1 ring-beige-100">
                      {school.short_name}
                    </span>
                    <Building2 className={`h-5 w-5 ${theme.accentText}`} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal-900">
                    {school.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-800/80">
                    {school.overview}
                  </p>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-800/65">
                      Departments
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {school.departments.map((dept) => (
                        <li
                          key={dept}
                          className="rounded-lg bg-ivory-50 px-2.5 py-1 text-xs font-medium text-charcoal-800 ring-1 ring-beige-100"
                        >
                          {dept}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-4 text-xs text-charcoal-800/75">
                    <strong className="text-charcoal-900">Laboratories:</strong>{" "}
                    {school.laboratories.join(" • ")}
                  </p>
                  <p className="mt-1.5 text-xs text-charcoal-800/75">
                    <strong className="text-charcoal-900">Career Scope:</strong>{" "}
                    {school.career_scope}
                  </p>
                </div>

                <div className="mt-6 border-t border-beige-100 pt-4">
                  <button
                    type="button"
                    onClick={() => jumpToEnquiry(school.name)}
                    className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${theme.accentText} hover:underline`}
                  >
                    <span>Get Course Details</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. COURSES AND SPECIALIZATIONS */}
      <section id="courses" className="border-b border-beige-100 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accentText}`}>
                D. Courses & Specializations
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
                Undergraduate, Postgraduate & Diploma Programmes
              </h2>
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-charcoal-800/50"
                aria-hidden="true"
              />
              <input
                type="search"
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                placeholder="Search courses or branches..."
                aria-label="Search courses"
                className="w-full rounded-full border border-beige-100 bg-ivory-50 py-2.5 pr-4 pl-10 text-sm focus:border-charcoal-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter courses by degree level">
            {degreeLevels.map((lvl) => {
              const active = degreeFilter === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDegreeFilter(lvl)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? `${theme.accentBg} text-white`
                      : "border border-beige-100 bg-ivory-50 text-charcoal-800 hover:bg-beige-100/50"
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-beige-100 bg-white p-6 shadow-xs transition hover:border-charcoal-900/25 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-ivory-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal-800 ring-1 ring-beige-100">
                      {course.degree_level}
                    </span>
                    <span className="text-xs font-medium text-charcoal-800/70">
                      {course.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-charcoal-900">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                    <strong>Specializations:</strong> {course.specialization}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal-800/75">
                    <strong>Eligibility:</strong> {course.eligibility}
                  </p>
                  {course.entrance_exam && (
                    <p className="mt-1.5 text-xs text-charcoal-800/75">
                      <strong>Entrance Exams:</strong> {course.entrance_exam}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-beige-100 pt-4">
                  <button
                    type="button"
                    onClick={() => jumpToEnquiry(course.school_name, course.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${theme.accentText} hover:underline`}
                  >
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>Get Course Details</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToEnquiry(course.school_name, course.id)}
                    className="rounded-full border border-beige-100 bg-ivory-50 px-3 py-1.5 text-[11px] font-semibold text-charcoal-900 hover:bg-charcoal-900 hover:text-white"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. ELIGIBILITY & ADMISSIONS */}
      <section id="admissions" className="border-b border-beige-100 bg-ivory-50/60 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accentText}`}>
            E. Eligibility & Admissions
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
            MYRA-Guided Admission Process
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-beige-100 bg-white p-7 lg:col-span-7">
              <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                Admission Overview & Entrance Exams
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-800/85">
                {college.admission?.admission_process}
              </p>
              <div className="mt-5 rounded-2xl border border-beige-100 bg-ivory-50 p-4 text-sm">
                <p className="font-semibold text-charcoal-900">Required Documents</p>
                <p className="mt-1 text-charcoal-800/80">
                  {college.admission?.required_documents}
                </p>
              </div>
              <div className="mt-4 rounded-2xl border border-beige-100 bg-ivory-50 p-4 text-sm">
                <p className="font-semibold text-charcoal-900">Admission Timeline</p>
                <p className="mt-1 text-charcoal-800/80">
                  {college.admission?.important_dates}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-beige-100 bg-white p-7 lg:col-span-5">
              <div>
                <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                  How MYRA Simplifies Your Admission
                </h3>
                <ol className="mt-4 space-y-3 text-sm text-charcoal-800/85">
                  <li>1. Submit your enquiry exclusively through MYRA.</li>
                  <li>2. Free eligibility & entrance-score evaluation.</li>
                  <li>3. Transparent fee, scholarship & hostel comparison.</li>
                  <li>4. End-to-end documentation & seat-allotment support.</li>
                </ol>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => jumpToEnquiry()}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition ${theme.accentBg} hover:opacity-90`}
                >
                  <span>Get Admission Guidance</span>
                </button>
                <button
                  type="button"
                  onClick={() => jumpToEnquiry()}
                  className="inline-flex items-center gap-2 rounded-full border border-charcoal-900/20 bg-ivory-50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal-900 hover:bg-charcoal-900 hover:text-white"
                >
                  <span>Request a Callback</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. FEE STRUCTURE (Responsive Accessible Table) */}
      <section id="fees" className="border-b border-beige-100 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accentText}`}>
                F. Course-Wise Fee Structure
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
                Tuition & Academic Fee Disclosures
              </h2>
            </div>
            <button
              type="button"
              onClick={() => jumpToEnquiry()}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition ${theme.accentBg} hover:opacity-90`}
            >
              <span>Check Fee Structure</span>
            </button>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="fee-table-caption"
            className="mt-8 overflow-x-auto rounded-2xl border border-beige-100 bg-white shadow-xs"
          >
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <caption id="fee-table-caption" className="sr-only">
                Course-wise fee structure for {college.name}
              </caption>
              <thead className="sticky top-0 z-10 border-b border-beige-100 bg-ivory-50 text-xs uppercase tracking-wider text-charcoal-800/75">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Programme
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Level & Duration
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Tuition Fee Disclosure
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-beige-100">
                {college.courses.map((course) => (
                  <tr key={course.id} className="hover:bg-ivory-50/50">
                    <th scope="row" className="px-5 py-4 font-semibold text-charcoal-900">
                      {course.title}
                    </th>
                    <td className="px-5 py-4 text-charcoal-800/80">
                      {course.degree_level} · {course.duration}
                    </td>
                    <td className="px-5 py-4 text-charcoal-800/90">
                      {course.fee?.tuition_fee ||
                        "Information currently unavailable. Contact MYRA for guidance."}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => jumpToEnquiry(course.school_name, course.id)}
                        className={`text-xs font-semibold uppercase tracking-wider ${theme.accentText} hover:underline`}
                      >
                        Request Breakdown
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-charcoal-800/70">
            Note: Tuition, quota, and hostel fees are subject to official university/regulatory updates. Contact MYRA for the latest verified fee sheet.
          </p>
        </div>
      </section>

      {/* G. SCHOLARSHIPS */}
      {details.scholarships && details.scholarships.length > 0 && (
        <section id="scholarships" className="border-b border-beige-100 bg-ivory-50/60 py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accentText}`}>
              G. Scholarships & Concessions
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
              Merit, Domicile & Institutional Scholarships
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {details.scholarships.map((sch) => (
                <div
                  key={sch.name}
                  className="rounded-2xl border border-beige-100 bg-white p-6 shadow-xs"
                >
                  <Award className={`h-6 w-6 ${theme.accentText}`} aria-hidden="true" />
                  <h3 className="mt-3 font-serif text-xl font-semibold text-charcoal-900">
                    {sch.name}
                  </h3>
                  <p className={`mt-1 text-sm font-bold ${theme.accentText}`}>
                    {sch.waiver}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                    <strong>Criteria:</strong> {sch.criteria}
                  </p>
                  <p className="mt-1.5 text-xs text-charcoal-800/70">
                    <strong>Retention:</strong> {sch.retention}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* H. PLACEMENTS & CAREER SUPPORT */}
      <section id="placements" className="border-b border-beige-100 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accentText}`}>
            H. Placements & Career Support
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
            Training, Internships & Placement Assistance ({details.placements.year})
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-beige-100 bg-ivory-50 p-7 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white p-4 ring-1 ring-beige-100">
                  <p className="text-xs text-charcoal-800/65">Reporting Year</p>
                  <p className="mt-1 font-semibold text-charcoal-900">
                    {details.placements.year}
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4 ring-1 ring-beige-100">
                  <p className="text-xs text-charcoal-800/65">Average Package</p>
                  <p className="mt-1 font-semibold text-charcoal-900">
                    {details.placements.average_package}
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4 ring-1 ring-beige-100">
                  <p className="text-xs text-charcoal-800/65">Highest Domestic</p>
                  <p className="mt-1 font-semibold text-charcoal-900">
                    {details.placements.highest_domestic}
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4 ring-1 ring-beige-100">
                  <p className="text-xs text-charcoal-800/65">Recruiter Network</p>
                  <p className="mt-1 font-semibold text-charcoal-900">
                    {details.placements.recruiters_count}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-charcoal-800/85">
                {details.placements.career_support}
              </p>
              <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs text-charcoal-800">
                <strong>Important Distinction:</strong> Placement assistance, internships, and campus recruitment drives are facilitated by the Training & Placement Cell and do not constitute a guarantee of employment.
              </p>
            </div>

            <div className="rounded-3xl border border-beige-100 bg-white p-7 lg:col-span-5">
              <div className="flex items-center gap-2">
                <Briefcase className={`h-5 w-5 ${theme.accentText}`} aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                  Recruiting Sectors & Partners
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {details.placements.top_recruiters.map((rec) => (
                  <span
                    key={rec}
                    className="rounded-full border border-beige-100 bg-ivory-50 px-3.5 py-1.5 text-xs font-semibold text-charcoal-900"
                  >
                    {rec}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs text-charcoal-800/75">
                <strong>Industry & Research Collaborations:</strong>{" "}
                {details.research_collaborations}
              </p>
              <button
                type="button"
                onClick={() => jumpToEnquiry()}
                className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition ${theme.accentBg} hover:opacity-90`}
              >
                <span>Talk to MYRA Counsellor</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* I, J & K. CAMPUS INFRASTRUCTURE, HOSTELS & STUDENT LIFE */}
      <section id="infrastructure" className="border-b border-beige-100 bg-ivory-50/60 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accentText}`}>
            I, J & K. Campus Infrastructure, Hostels & Student Life
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
            Library, Labs, Residential Hostels & Campus Facilities
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-beige-100 bg-white p-6">
              <Home className={`h-6 w-6 ${theme.accentText}`} aria-hidden="true" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-charcoal-900">
                Hostel & Mess
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                {details.hostel_fees_detail}
              </p>
            </div>
            <div className="rounded-2xl border border-beige-100 bg-white p-6">
              <Bus className={`h-6 w-6 ${theme.accentText}`} aria-hidden="true" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-charcoal-900">
                Transportation
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                {college.facilities?.transport_availability}
              </p>
            </div>
            <div className="rounded-2xl border border-beige-100 bg-white p-6">
              <FlaskConical className={`h-6 w-6 ${theme.accentText}`} aria-hidden="true" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-charcoal-900">
                Library & Laboratories
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                {college.facilities?.library_labs}
              </p>
            </div>
            <div className="rounded-2xl border border-beige-100 bg-white p-6">
              <Trophy className={`h-6 w-6 ${theme.accentText}`} aria-hidden="true" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-charcoal-900">
                Sports & Student Life
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                {college.facilities?.campus_infrastructure}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {details.facilities_detail.map((fac) => (
              <div
                key={fac.title}
                className="rounded-2xl border border-beige-100 bg-white p-5"
              >
                <h4 className="font-semibold text-charcoal-900">{fac.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal-800/75">
                  {fac.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* L. PHOTO GALLERY */}
      <section id="gallery" className="border-b border-beige-100 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accentText}`}>
            L. Authentic Campus Gallery
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
            Explore {college.name} Campus & Facilities
          </h2>
          <div className="mt-8">
            <UniversityMediaGallery
              universityName={college.name}
              photos={college.gallery}
              videos={college.videos ?? []}
            />
          </div>
        </div>
      </section>

      {/* M. FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="border-b border-beige-100 bg-ivory-50/60 py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accentText}`}>
            M. Frequently Asked Questions
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
            Common Questions About {college.name}
          </h2>
          <div className="mt-8">
            <FaqAccordion
              items={details.faqs.map((faq, idx) => ({
                id: `${college.id}-faq-${idx}`,
                question: faq.question,
                answer: faq.answer,
              }))}
            />
          </div>
        </div>
      </section>

      {/* N. MYRA-ONLY ENQUIRY SECTION */}
      <section id="myra-enquiry" className="bg-white py-14 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className={`text-xs font-bold uppercase tracking-[0.16em] ${theme.accentText}`}>
                N. MYRA Admission Counselling
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
                Enquire About {college.name} Through MYRA
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-800/80">
                MYRA Educational Services is your dedicated single-window counselling partner for {college.name}. Submit your enquiry below to receive verified fee schedules, scholarship eligibility checks, and end-to-end admission guidance.
              </p>

              <div className="mt-6 space-y-3 rounded-2xl border border-beige-100 bg-ivory-50 p-6 text-sm text-charcoal-800/85">
                <div className="flex items-center gap-2.5">
                  <Compass className={`h-4 w-4 shrink-0 ${theme.accentText}`} aria-hidden="true" />
                  <span>Unique Tracking Reference ID on every enquiry</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <BookOpen className={`h-4 w-4 shrink-0 ${theme.accentText}`} aria-hidden="true" />
                  <span>Course, eligibility & scholarship comparison</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Users className={`h-4 w-4 shrink-0 ${theme.accentText}`} aria-hidden="true" />
                  <span>Dedicated MYRA counsellor callback</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Layers className={`h-4 w-4 shrink-0 ${theme.accentText}`} aria-hidden="true" />
                  <span>100% transparent, student-first guidance</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <StudentEnquiryForm
                colleges={allColleges}
                lockedCollegeId={college.id}
                defaultSchool={preselectedSchool}
                defaultCourseId={preselectedCourseId}
                enquirySource={`${college.name} Profile`}
                heading={`Enquire for ${college.name}`}
                description="All student enquiries are handled exclusively by MYRA Educational Services."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
