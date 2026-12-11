"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Bus,
  CheckCircle2,
  Home,
  MapPin,
  PhoneCall,
  Search,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { FavouriteButton } from "@/components/colleges/FavouriteButton";
import { UniversityMediaGallery } from "@/components/colleges/UniversityMediaGallery";
import { StudentEnquiryForm } from "@/components/enquiries/StudentEnquiryForm";
import { FaqAccordion } from "@/components/support/FaqAccordion";
import {
  JOY_ADMISSIONS_VIDEO_URL,
  JOY_HOSTEL_FEES,
  JOY_PLACEMENT_RECORDS,
  JOY_TRANSPORT_ROUTES,
} from "@/data/joyUniversity";
import { formatHighestFee } from "@/lib/feeFormatter";
import type { FullCollegeProfile } from "@/types/platform";

interface JoyUniversityProfileViewProps {
  college: FullCollegeProfile;
  allColleges: FullCollegeProfile[];
}

const JOY_CAMPUS_VIDEO_PRIMARY = "https://joyuniversity.edu.in/File.ashx?Id=1";

export function JoyUniversityProfileView({
  college,
  allColleges,
}: JoyUniversityProfileViewProps) {
  const details = college.university_details!;

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setAutoplayBlocked(true);
      });
    }
  }, []);

  const [searchQuery, setSearchQuery] = useState("");
  const [schoolFilter, setSchoolFilter] = useState("ALL");
  const [degreeFilter, setDegreeFilter] = useState("ALL");

  const [preselectedSchoolName, setPreselectedSchoolName] = useState("");
  const [preselectedCourseId, setPreselectedCourseId] = useState("");

  const degreeLevels = useMemo(() => {
    const set = new Set(college.courses.map((c) => c.degree_level));
    return ["ALL", ...Array.from(set)];
  }, [college.courses]);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return college.courses.filter((course) => {
      if (schoolFilter !== "ALL" && course.school_id !== schoolFilter) {
        return false;
      }
      if (degreeFilter !== "ALL" && course.degree_level !== degreeFilter) {
        return false;
      }
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.specialization.toLowerCase().includes(q) ||
        (course.school_name || "").toLowerCase().includes(q) ||
        (course.department || "").toLowerCase().includes(q)
      );
    });
  }, [college.courses, degreeFilter, schoolFilter, searchQuery]);

  function handleTapToPlay() {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    void vid.play().then(() => setAutoplayBlocked(false));
  }

  function jumpToEnquiry(schoolName?: string, courseId?: string) {
    if (schoolName) setPreselectedSchoolName(schoolName);
    if (courseId) setPreselectedCourseId(courseId);
    const el = document.getElementById("admissions-enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      {/* 1. FULL-SCREEN CINEMATIC VIDEO HERO */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-black text-white">
        {/* Full-Screen Campus Video Background */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={college.campus_image_url}
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src="/videos/joy-campus-hero.mp4" type="video/mp4" />
          <source src={JOY_CAMPUS_VIDEO_PRIMARY} type="video/mp4" />
          <source src={JOY_ADMISSIONS_VIDEO_URL} type="video/mp4" />
        </video>

        {/* Subtle Black Transparent Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/55"
        />

        {/* Transparent Top University Navigation Over Video */}
        <nav
          aria-label="JOY University sections"
          className="relative z-20 w-full border-b border-white/15 bg-black/20 backdrop-blur-xs"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex shrink-0 items-center gap-2.5">
              {college.logo_url && (
                <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-white p-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={college.logo_url}
                    alt="JOY University Logo"
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-white">
                {college.name}
              </span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              {[
                { href: "#overview", label: "About" },
                { href: "#schools", label: "10 Schools" },
                { href: "#course-explorer", label: "Courses" },
                { href: "#admissions", label: "Admissions" },
                { href: "#fees", label: "Fees" },
                { href: "#placements", label: "Placements" },
                { href: "#media-gallery", label: "Gallery" },
                { href: "#admissions-enquiry", label: "Enquire" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-nav shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/90 transition-colors hover:bg-white/15 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Lower-Left Hero Content Over Video */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-20 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="font-nav flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-white/80" />
              <span>JOY UNIVERSITY | TAMIL NADU</span>
            </p>

            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              YOUR FUTURE
              <br />
              BEGINS WITH THE
              <br />
              RIGHT CHOICE.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base lg:text-lg">
              Explore new possibilities, discover your potential and build a
              future through education, innovation and opportunity.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#schools"
                className="font-nav inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-neutral-950 transition-colors hover:bg-neutral-200"
              >
                <BookOpen className="h-4 w-4" />
                <span>EXPLORE 10 SCHOOLS</span>
              </a>
              <button
                type="button"
                onClick={() => jumpToEnquiry()}
                className="font-nav inline-flex items-center gap-2 rounded-full border border-white/60 bg-black/35 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-neutral-950"
              >
                <PhoneCall className="h-4 w-4" />
                <span>ADMISSIONS ENQUIRY</span>
              </button>
              <FavouriteButton
                slug={college.slug}
                collegeName={college.name}
              />
            </div>

            {autoplayBlocked && (
              <button
                type="button"
                onClick={handleTapToPlay}
                className="font-nav mt-5 rounded-full border border-white/40 bg-black/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs hover:bg-black"
              >
                Tap to play campus video
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT JOY UNIVERSITY */}
      <section id="overview" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                About JOY University
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
                Selvam Educational Trust Legacy &amp; Academic Vision
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
                {college.about_text}
              </p>

              <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
                <h3 className="font-serif text-xl font-semibold text-neutral-950">
                  Vision, Mission &amp; Multidisciplinary Philosophy
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                  {details.vision_mission}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                  <strong className="text-neutral-900">
                    Research &amp; Innovation:
                  </strong>{" "}
                  {details.research_collaborations}
                </p>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6">
                <p className="font-nav text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Institutional Profile
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-neutral-500">
                      Founder &amp; Trust
                    </dt>
                    <dd className="font-medium text-neutral-900">
                      {details.founder_management}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-neutral-500">
                      Recognition &amp; Chapters
                    </dt>
                    <dd className="font-medium text-neutral-900">
                      {college.affiliation_accreditation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-neutral-500">
                      Location &amp; Connectivity
                    </dt>
                    <dd className="font-medium text-neutral-900">
                      18 km from Kanyakumari Rly Stn · 25 km from Nagercoil · 90
                      km from Trivandrum &amp; Tuticorin Airports
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-3xl border border-neutral-200 bg-white p-6">
                <h3 className="font-serif text-lg font-semibold text-neutral-950">
                  Institutional Milestones
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-neutral-700">
                  {details.milestones.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-900" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TEN SCHOOLS — INDIVIDUAL SCHOOL PROFILES */}
      <section
        id="schools"
        className="border-t border-neutral-200 bg-neutral-50 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Ten Academic Schools
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
              Explore Each School Individually
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Select any of JOY University&apos;s 10 specialized schools to view
              its dedicated school page, laboratories, and full programme list.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {details.schools.map((school, idx) => {
              const schoolCourses = college.courses.filter(
                (c) => c.school_id === school.id
              );
              return (
                <div
                  key={school.id}
                  className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-neutral-400 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-nav rounded-full bg-neutral-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-900">
                        {String(idx + 1).padStart(2, "0")} · {school.short_name}
                      </span>
                      <span className="font-nav text-xs font-semibold text-neutral-500">
                        {schoolCourses.length} Programmes
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-neutral-950">
                      {school.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-neutral-600">
                      {school.overview}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4">
                    <Link
                      href={`/colleges/${college.slug}/schools/${school.id}`}
                      className="font-nav inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-900 hover:text-neutral-600"
                    >
                      <span>Open School Page</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => jumpToEnquiry(school.name)}
                      className="font-nav text-[11px] font-semibold uppercase tracking-wider text-neutral-500 hover:text-neutral-950"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. COURSE EXPLORER */}
      <section
        id="course-explorer"
        className="border-t border-neutral-200 bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                Course Explorer
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
                {college.courses.length} Verified Programmes Across 10 Schools
              </h2>
            </div>
            <p className="text-xs text-neutral-600">
              Showing {filteredCourses.length} of {college.courses.length}{" "}
              courses · Click any course for its dedicated detail page.
            </p>
          </div>

          <div className="mt-8 grid gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 sm:grid-cols-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search programme or specialization..."
                className="w-full rounded-xl border border-neutral-200 bg-white py-2.5 pl-10 pr-4 text-xs text-neutral-900 outline-none focus:border-neutral-900"
              />
            </div>
            <select
              value={schoolFilter}
              onChange={(e) => setSchoolFilter(e.target.value)}
              aria-label="Filter by School"
              className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-xs text-neutral-900 outline-none focus:border-neutral-900"
            >
              <option value="ALL">All 10 Schools</option>
              {details.schools.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <select
              value={degreeFilter}
              onChange={(e) => setDegreeFilter(e.target.value)}
              aria-label="Filter by Degree Level"
              className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-xs text-neutral-900 outline-none focus:border-neutral-900"
            >
              {degreeLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === "ALL" ? "All Degree Levels" : lvl}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => {
              const displayFee = formatHighestFee(
                course.fee?.tuition_fee,
                "Contact for Fee Details"
              );
              return (
                <div
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs transition-all hover:border-neutral-400"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-nav rounded-full bg-neutral-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-800">
                        {course.degree_level}
                      </span>
                      <span className="text-[11px] font-medium text-neutral-500">
                        {course.duration}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-semibold text-neutral-950">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-neutral-600">
                      {course.school_name}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs text-neutral-600">
                      {course.eligibility}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-neutral-200 pt-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] text-neutral-500">
                        Annual Tuition Fee
                      </span>
                      <span className="font-serif text-lg font-semibold text-neutral-950">
                        {displayFee}
                      </span>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <Link
                        href={`/colleges/${college.slug}/courses/${course.id}`}
                        className="font-nav inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-neutral-900 hover:text-neutral-600"
                      >
                        <span>Course Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          jumpToEnquiry(course.school_name, course.id)
                        }
                        className="font-nav rounded-full bg-neutral-950 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white hover:bg-neutral-800"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ADMISSIONS, ENTRANCE EXAMS & JOY SCHOLARSHIPS */}
      <section
        id="admissions"
        className="border-t border-neutral-200 bg-neutral-50 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                Admissions &amp; Eligibility
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950">
                2026–27 Admission Process
              </h2>
              {college.admission && (
                <div className="mt-5 space-y-4 text-xs leading-relaxed text-neutral-700 sm:text-sm">
                  <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                    <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-neutral-900">
                      Step-by-Step Process
                    </p>
                    <p className="mt-2">
                      1. Submit an admissions enquiry for programme &amp;
                      eligibility screening. 2. Review Class X/XII merit and
                      scholarship eligibility (including JOYAT or CLAT where
                      applicable). 3. Complete document verification and
                      counselling. 4. Confirm seat registration for AY 2026–27.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                    <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-neutral-900">
                      Required Documents
                    </p>
                    <p className="mt-2">{college.admission.required_documents}</p>
                  </div>
                </div>
              )}

              {details.entrance_exams && (
                <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5">
                  <h3 className="font-serif text-lg font-semibold text-neutral-950">
                    Aptitude &amp; Scholarship Assessments
                  </h3>
                  <p className="mt-1 text-xs text-neutral-600">
                    JOYAT is JOY University&apos;s Scholastic Aptitude Test used
                    for merit scholarships &amp; freeships. CLAT scores are also
                    accepted for Law scholarships.
                  </p>
                  <div className="mt-3 space-y-2">
                    {details.entrance_exams.map((ex) => (
                      <div
                        key={ex.id}
                        className="rounded-xl border border-neutral-200 bg-neutral-50 p-3 text-xs"
                      >
                        <p className="font-semibold text-neutral-950">
                          {ex.full_name}
                        </p>
                        <p className="mt-1 text-neutral-600">
                          {ex.selection_counselling_process}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
                Joy Scholarships (AY 2026–27)
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950">
                Merit, JOYAT &amp; Programme Scholarships
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {details.scholarships?.map((s) => (
                  <div
                    key={s.name}
                    className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-neutral-900">
                      <Award className="h-4 w-4" />
                      <span className="font-nav text-[11px] font-semibold uppercase tracking-wider">
                        {s.waiver}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-semibold text-neutral-950">
                      {s.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-neutral-700">
                      {s.criteria}
                    </p>
                    <p className="mt-2 text-[11px] text-neutral-500">
                      {s.retention}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEES STRUCTURE */}
      <section
        id="fees"
        className="border-t border-neutral-200 bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
            Official Fee Structure
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
            Hostel, Mess &amp; Transportation Charges (Separate from Tuition)
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-neutral-600">
            Course-wise annual tuition fees are displayed on each programme card
            and course detail page. Hostel &amp; mess fees and bus route fees are
            billed separately below.
          </p>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 p-6">
              <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-neutral-950">
                <Home className="h-5 w-5 text-neutral-800" />
                <span>Hostel &amp; Mess Fee Structure (2026–27)</span>
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-neutral-200 text-neutral-500">
                      <th className="py-2 pr-3 font-semibold">Room Category</th>
                      <th className="py-2 pr-3 font-semibold">Occupancy</th>
                      <th className="py-2 font-semibold">Annual Fee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    {JOY_HOSTEL_FEES.map((row) => (
                      <tr key={`${row.roomType}-${row.occupancy}`}>
                        <td className="py-2.5 pr-3 text-neutral-900">
                          {row.roomType}
                        </td>
                        <td className="py-2.5 pr-3 text-neutral-600">
                          {row.occupancy}
                        </td>
                        <td className="py-2.5 font-semibold text-neutral-950">
                          {row.annualFee}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[11px] text-neutral-600">
                One-time charges separate: Application ₹750 · Hostel Kit ₹3,000
                · Establishment ₹5,000. A/C electricity shared.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 p-6">
              <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-neutral-950">
                <Bus className="h-5 w-5 text-neutral-800" />
                <span>University Transportation Routes</span>
              </h3>
              <div className="mt-4 space-y-3">
                {JOY_TRANSPORT_ROUTES.map((r) => (
                  <div
                    key={r.route}
                    className="rounded-2xl border border-neutral-200 bg-white p-3.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-neutral-950">
                        {r.route}
                      </span>
                      <span className="font-nav rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-900">
                        {r.feeRange}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-neutral-600">
                      {r.coverage}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PLACEMENTS & CAREER MANAGEMENT CENTRE */}
      <section
        id="placements"
        className="border-t border-neutral-200 bg-neutral-950 py-16 text-white lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Career Management Centre
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
                Verified Placements &amp; Student Achievements
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-300">
                {details.placements.career_support}
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4">
                <p className="font-serif text-3xl font-semibold text-white">
                  918+
                </p>
                <p className="font-nav text-[11px] uppercase tracking-wider text-neutral-300">
                  Students Placed
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4">
                <p className="font-serif text-3xl font-semibold text-white">
                  54+
                </p>
                <p className="font-nav text-[11px] uppercase tracking-wider text-neutral-300">
                  Hiring Companies
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {JOY_PLACEMENT_RECORDS.map((rec) => (
              <div
                key={rec.regNo}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-nav text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                    {rec.year} · {rec.regNo}
                  </span>
                  <span className="font-nav rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    {rec.packageLabel}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-lg font-semibold text-white">
                  {rec.name}
                </h3>
                <p className="mt-1 text-xs text-neutral-200">{rec.programme}</p>
                <p className="mt-1 text-[11px] text-neutral-400">
                  {rec.role} · {rec.school}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-neutral-400">
            Note: Placement records reflect verified student offers published by
            JOY University&apos;s Placement Cell. Career Management Centre
            provides structured placement assistance and does not constitute a
            guarantee of employment.
          </p>
        </div>
      </section>

      {/* 8. CAMPUS LIFE & INFRASTRUCTURE */}
      <section
        id="campus-life"
        className="border-t border-neutral-200 bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
            Campus Life &amp; Infrastructure
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
            Facilities, Hostels &amp; Student Ecosystem
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {details.facilities_detail.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6"
              >
                <Sparkles className="h-5 w-5 text-neutral-800" />
                <h3 className="mt-3 font-serif text-xl font-semibold text-neutral-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. JOY UNIVERSITY PHOTO & VIDEO GALLERY */}
      <UniversityMediaGallery
        universityName={college.name}
        photos={college.gallery}
        videos={college.videos ?? []}
        theme="neutral"
      />

      {/* 10. FAQS */}
      <section id="faqs" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-center text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
            Parent &amp; Student FAQs
          </p>
          <h2 className="mt-2 text-center font-serif text-3xl font-semibold text-neutral-950">
            Frequently Asked Questions
          </h2>
          <div className="mt-8">
            <FaqAccordion
              items={details.faqs.map((f, i) => ({
                id: `joy-faq-${i + 1}`,
                question: f.question,
                answer: f.answer,
              }))}
            />
          </div>
        </div>
      </section>

      {/* 11. ADMISSIONS ENQUIRY FORM */}
      <section
        id="admissions-enquiry"
        className="border-t border-neutral-200 bg-neutral-50 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <StudentEnquiryForm
            colleges={allColleges}
            lockedCollegeId={college.id}
            defaultSchool={preselectedSchoolName}
            defaultCourseId={preselectedCourseId}
            enquirySource="JOY University Admissions"
            heading="JOY University Admissions Enquiry"
            description="Submit your academic details and our admissions team will assist you with verified programme, fee, and scholarship information."
          />
        </div>
      </section>
    </>
  );
}
