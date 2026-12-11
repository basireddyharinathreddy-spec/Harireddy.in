"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  MapPin,
  PhoneCall,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { FavouriteButton } from "@/components/colleges/FavouriteButton";
import { UniversityMediaGallery } from "@/components/colleges/UniversityMediaGallery";
import { StudentEnquiryForm } from "@/components/enquiries/StudentEnquiryForm";
import { FaqAccordion } from "@/components/support/FaqAccordion";
import { formatHighestFee } from "@/lib/feeFormatter";
import type { FullCollegeProfile } from "@/types/platform";

interface GuruNanakProfileViewProps {
  college: FullCollegeProfile;
  allColleges: FullCollegeProfile[];
}

export function GuruNanakProfileView({
  college,
  allColleges,
}: GuruNanakProfileViewProps) {
  const details = college.university_details!;
  const [institutionFilter, setInstitutionFilter] = useState<
    "ALL" | "GNIT" | "GNITC"
  >("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [preselectedSchoolName, setPreselectedSchoolName] = useState("");
  const [preselectedCourseId, setPreselectedCourseId] = useState("");
  const [soundOn, setSoundOn] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    const saved = window.sessionStorage.getItem("gni_hero_sound");
    if (saved === "on") {
      setSoundOn(true);
    }
  }, []);

  function toggleVideoSound() {
    const next = !soundOn;
    setSoundOn(next);
    window.sessionStorage.setItem("gni_hero_sound", next ? "on" : "off");
    const win = iframeRef.current?.contentWindow;
    if (win) {
      win.postMessage(
        JSON.stringify({
          event: "command",
          func: next ? "unMute" : "mute",
          args: "",
        }),
        "*"
      );
    }
  }

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return college.courses.filter((course) => {
      if (
        institutionFilter !== "ALL" &&
        course.department !== institutionFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.specialization.toLowerCase().includes(q) ||
        (course.school_name || "").toLowerCase().includes(q)
      );
    });
  }, [college.courses, institutionFilter, searchQuery]);

  function jumpToEnquiry(schoolName?: string, courseId?: string) {
    if (schoolName) setPreselectedSchoolName(schoolName);
    if (courseId) setPreselectedCourseId(courseId);
    document
      .getElementById("admissions-enquiry")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      {/* SECTION 01 — FULL-SCREEN CINEMATIC HERO */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-neutral-950 text-white">
        {/* Official Campus Video (-Yt1K_Gm9QM) — Single Video Layer, No Overlapping Image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <iframe
            ref={iframeRef}
            src="https://www.youtube-nocookie.com/embed/-Yt1K_Gm9QM?autoplay=1&mute=1&loop=1&playlist=-Yt1K_Gm9QM&start=0&end=114&controls=0&modestbranding=1&rel=0&playsinline=1&showinfo=0&enablejsapi=1"
            title="Guru Nanak Institutions Hyderabad Campus Video"
            allow="autoplay; encrypted-media"
            className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
          />
        </div>

        {/* Subtle Dark Gradient for Text Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/60"
        />

        {/* Transparent Top Navigation */}
        <nav
          aria-label="Guru Nanak Institutions sections"
          className="relative z-20 w-full border-b border-white/15 bg-black/25 backdrop-blur-xs"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex shrink-0 items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-white p-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/gni/logo.webp"
                  alt="Guru Nanak Institutions Official Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-white">
                {college.name}
              </span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              {[
                { href: "#discover", label: "Discover" },
                { href: "#institutions", label: "GNIT & GNITC" },
                { href: "#course-explorer", label: "B.Tech Programmes" },
                { href: "#campus-experience", label: "Campus" },
                { href: "#media-gallery", label: "Gallery" },
                { href: "#placements", label: "Placements" },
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

        {/* Lower-Left Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-20 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="font-nav flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-red-500" />
              <span>GURU NANAK INSTITUTIONS · HYDERABAD</span>
            </p>

            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Where Ambition Meets Opportunity.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base lg:text-lg">
              Explore technology-driven education, practical learning and
              opportunities for your future.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#course-explorer"
                className="font-nav inline-flex items-center gap-2 rounded-full bg-red-700 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-red-800"
              >
                <BookOpen className="h-4 w-4" />
                <span>Explore Programmes</span>
              </a>
              <button
                type="button"
                onClick={() => jumpToEnquiry()}
                className="font-nav inline-flex items-center gap-2 rounded-full border border-white/60 bg-black/35 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-neutral-950"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Admission Enquiry</span>
              </button>
              <FavouriteButton
                slug={college.slug}
                collegeName={college.name}
              />
            </div>
          </motion.div>
        </div>
        {/* Single Sound Toggle for Original Video Audio */}
        <button
          type="button"
          onClick={toggleVideoSound}
          aria-label={soundOn ? "Mute video audio" : "Unmute video audio"}
          className="font-nav absolute bottom-6 right-6 z-20 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/55 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs transition-colors hover:bg-black/80"
        >
          {soundOn ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-red-400" />
              <span>SOUND OFF</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 text-white/80" />
              <span>SOUND ON</span>
            </>
          )}
        </button>
      </section>

      {/* SECTION 02 — DISCOVER GURU NANAK INSTITUTIONS */}
      <section id="discover" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/gni/ece-2.webp"
                  alt="GNIT Block-D Computer Science & Engineering Wing"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-red-700">
                College 04 · Ibrahimpatnam, Hyderabad
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
                100-Acre Autonomous Engineering Campus
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
                {college.about_text}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-neutral-200 pt-6 text-xs text-neutral-700 sm:text-sm">
                {details.milestones.map((m) => (
                  <li key={m} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — TWO INSTITUTION IDENTITIES (GNIT & GNITC) */}
      <section
        id="institutions"
        className="border-t border-neutral-200 bg-neutral-50 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-red-700">
              Two Institution Identities · One Campus
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
              GNIT &amp; GNITC — Verified Institutional Profiles
            </h2>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {details.schools.map((inst, idx) => (
              <div
                key={inst.id}
                className="flex flex-col justify-between border border-neutral-200 bg-white p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-nav bg-neutral-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                      Institution 0{idx + 1} · {inst.short_name}
                    </span>
                    <Building2 className="h-5 w-5 text-red-700" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-neutral-950">
                    {inst.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                    {inst.overview}
                  </p>
                  <ul className="mt-5 grid gap-2 border-t border-neutral-200 pt-5 text-xs text-neutral-700 sm:grid-cols-2">
                    {inst.departments.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-700" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setInstitutionFilter(inst.short_name as "GNIT" | "GNITC");
                      document
                        .getElementById("course-explorer")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="font-nav inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-red-700 hover:text-neutral-950"
                  >
                    <span>View {inst.short_name} B.Tech Branches</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToEnquiry(inst.name)}
                    className="font-nav text-[11px] font-semibold uppercase tracking-wider text-neutral-600 hover:text-neutral-950"
                  >
                    Enquire for {inst.short_name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 & 06 — B.TECH PROGRAMMES (NO FAKE BCA) */}
      <section
        id="course-explorer"
        className="border-t border-neutral-200 bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-red-700">
                Verified B.Tech Programmes
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
                B.Tech Branches Across GNIT &amp; GNITC ({college.courses.length})
              </h2>
            </div>
            <p className="text-xs text-neutral-500">
              Showing {filteredCourses.length} of {college.courses.length}{" "}
              verified B.Tech branches
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {(["ALL", "GNIT", "GNITC"] as const).map((inst) => (
              <button
                key={inst}
                type="button"
                onClick={() => setInstitutionFilter(inst)}
                className={`font-nav rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  institutionFilter === inst
                    ? "border-neutral-950 bg-neutral-950 text-white"
                    : "border-neutral-300 bg-white text-neutral-800 hover:border-neutral-950"
                }`}
              >
                {inst === "ALL" ? "All (GNIT + GNITC)" : inst}
              </button>
            ))}
          </div>

          <div className="relative mt-5">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search B.Tech branch (e.g. CSE, AI & ML, Cyber Security, ECE, Mechanical)..."
              className="w-full border border-neutral-200 bg-neutral-50 py-3 pl-11 pr-4 text-sm text-neutral-900 outline-none focus:border-neutral-950 focus:bg-white"
            />
          </div>

          <div className="mt-8 grid gap-px bg-neutral-200 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col justify-between bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span className="font-nav font-semibold uppercase tracking-wider text-red-700">
                      {course.department} · B.Tech
                    </span>
                    <span>{course.duration}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-neutral-950">
                    {course.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-neutral-700">
                    {course.specialization}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                    {course.eligibility}
                  </p>
                </div>

                <div className="mt-6 border-t border-neutral-100 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] text-neutral-500">
                      Annual Tuition Fee
                    </span>
                    <span className="font-serif text-lg font-semibold text-neutral-950">
                      {formatHighestFee(
                        course.fee?.tuition_fee,
                        "Contact for Fee Details"
                      )}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <Link
                      href={`/colleges/${college.slug}/courses/${course.id}`}
                      className="font-nav inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-neutral-950 hover:text-red-700"
                    >
                      <span>View Branch</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        jumpToEnquiry(course.school_name, course.id)
                      }
                      className="font-nav text-[11px] font-semibold uppercase tracking-wider text-neutral-500 hover:text-neutral-950"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — CAMPUS EXPERIENCE & INFRASTRUCTURE */}
      <section
        id="campus-experience"
        className="border-t border-neutral-200 bg-neutral-50 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-red-700">
            Campus &amp; Infrastructure
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
            Laboratories, Library &amp; Student Facilities
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {details.facilities_detail.map((item) => (
              <div
                key={item.title}
                className="border border-neutral-200 bg-white p-6"
              >
                <Sparkles className="h-5 w-5 text-red-700" />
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

      {/* SECTION 11 — CAMPUS GALLERY & VIDEO */}
      <UniversityMediaGallery
        universityName={college.name}
        photos={college.gallery}
        videos={college.videos ?? []}
        theme="neutral"
      />

      {/* SECTION 12 — PLACEMENTS */}
      <section
        id="placements"
        className="border-t border-neutral-200 bg-neutral-950 py-16 text-white lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
            Training &amp; Placement Cell ({details.placements.year})
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
            Career Opportunities &amp; Industry Interaction
          </h2>
          <p className="mt-3 max-w-3xl text-sm text-neutral-300">
            {details.placements.career_support}
          </p>
        </div>
      </section>

      {/* FAQS */}
      <section id="faqs" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl font-semibold text-neutral-950">
            Frequently Asked Questions
          </h2>
          <div className="mt-8">
            <FaqAccordion
              items={details.faqs.map((f, i) => ({
                id: `gni-faq-${i + 1}`,
                question: f.question,
                answer: f.answer,
              }))}
            />
          </div>
        </div>
      </section>

      {/* SECTION 13 — ADMISSION ENQUIRY */}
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
            enquirySource="Guru Nanak Institutions Admissions"
            heading="Your Future Starts Here."
            description="Select your preferred institution (GNIT or GNITC) and B.Tech branch to submit your enquiry."
          />
        </div>
      </section>
    </>
  );
}
