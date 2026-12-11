"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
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

interface SGUProfileViewProps {
  college: FullCollegeProfile;
  allColleges: FullCollegeProfile[];
}

export function SGUProfileView({ college, allColleges }: SGUProfileViewProps) {
  const details = college.university_details!;
  const [searchQuery, setSearchQuery] = useState("");
  const [degreeFilter, setDegreeFilter] = useState<"ALL" | "B.Tech" | "BCA">(
    "ALL"
  );
  const [preselectedSchoolName, setPreselectedSchoolName] = useState("");
  const [preselectedCourseId, setPreselectedCourseId] = useState("");
  const [soundOn, setSoundOn] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    const saved = window.sessionStorage.getItem("sgu_hero_sound");
    if (saved === "on") setSoundOn(true);
  }, []);

  function toggleVideoSound() {
    const next = !soundOn;
    setSoundOn(next);
    window.sessionStorage.setItem("sgu_hero_sound", next ? "on" : "off");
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
      if (degreeFilter !== "ALL" && course.degree_level !== degreeFilter) {
        return false;
      }
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.specialization.toLowerCase().includes(q) ||
        (course.department || "").toLowerCase().includes(q)
      );
    });
  }, [college.courses, degreeFilter, searchQuery]);

  const btechCount = useMemo(
    () => college.courses.filter((c) => c.degree_level === "B.Tech").length,
    [college.courses]
  );
  const bcaCount = useMemo(
    () => college.courses.filter((c) => c.degree_level === "BCA").length,
    [college.courses]
  );

  function jumpToEnquiry(schoolName?: string, courseId?: string) {
    if (schoolName) setPreselectedSchoolName(schoolName);
    if (courseId) setPreselectedCourseId(courseId);
    document
      .getElementById("admissions-enquiry")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      {/* 1. FULL-SCREEN CINEMATIC HERO (OFFICIAL SGU VIDEO nZw7F0WmiEQ) */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-neutral-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <iframe
            ref={iframeRef}
            src="https://www.youtube-nocookie.com/embed/nZw7F0WmiEQ?autoplay=1&mute=1&loop=1&playlist=nZw7F0WmiEQ&controls=0&modestbranding=1&rel=0&playsinline=1&showinfo=0&enablejsapi=1"
            title="Sanjay Ghodawat University Official Video"
            allow="autoplay; encrypted-media"
            className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/60"
        />

        <nav
          aria-label="SGU sections"
          className="relative z-20 w-full border-b border-white/15 bg-black/25 backdrop-blur-xs"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex shrink-0 items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-white p-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sgu/logo.png"
                  alt="Sanjay Ghodawat University Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-white">
                {college.name}
              </span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto">
              {[
                { href: "#overview", label: "About SGU" },
                { href: "#course-explorer", label: "B.Tech & BCA" },
                { href: "#campus-infrastructure", label: "Campus" },
                { href: "#student-life", label: "Student Life" },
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

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-20 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="font-nav flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-white/80" />
              <span>SANJAY GHODAWAT UNIVERSITY (SGU) · KOLHAPUR</span>
            </p>

            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Empowering Ambition. Engineering Futures.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base lg:text-lg">
              Discover UGC-recognized B.Tech and BCA (Hons.) programmes at
              Atigre, Kolhapur—backed by Centres of Excellence and SGU Finishing
              School.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#course-explorer"
                className="font-nav inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-neutral-950 transition-colors hover:bg-neutral-200"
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

        {/* Single Sound Toggle Button */}
        <button
          type="button"
          onClick={toggleVideoSound}
          aria-label={soundOn ? "Mute video audio" : "Unmute video audio"}
          className="font-nav absolute bottom-6 right-6 z-20 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/55 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs transition-colors hover:bg-black/80"
        >
          {soundOn ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-white" />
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

      {/* 2. ABOUT SGU (EDITORIAL SPLIT) */}
      <section id="overview" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sgu/campus.jpg"
                  alt="Sanjay Ghodawat University A Block & B Block Campus"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                College 05 · Atigre, Kolhapur
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
                Sanjay Ghodawat University (SGU)
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
                {college.about_text}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-neutral-200 pt-6 text-xs text-neutral-700 sm:text-sm">
                {details.milestones.map((m) => (
                  <li key={m} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-neutral-900" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ACADEMIC PROGRAMMES: B.TECH & BCA ONLY */}
      <section
        id="course-explorer"
        className="border-t border-neutral-200 bg-neutral-50 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Academic Programmes
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
                B.Tech &amp; BCA Programmes ({college.courses.length})
              </h2>
            </div>
            <p className="text-xs text-neutral-500">
              Showing {filteredCourses.length} of {college.courses.length}{" "}
              verified programmes
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() =>
                setDegreeFilter((p) => (p === "B.Tech" ? "ALL" : "B.Tech"))
              }
              className={`border p-6 text-left transition-colors ${
                degreeFilter === "B.Tech"
                  ? "border-neutral-950 bg-neutral-950 text-white"
                  : "border-neutral-200 bg-white text-neutral-950 hover:border-neutral-400"
              }`}
            >
              <p className="font-nav text-xs font-semibold uppercase tracking-wider opacity-70">
                B.TECH · {btechCount} Specialisations
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold">
                Bachelor of Technology (B.Tech)
              </h3>
              <p className="mt-1.5 text-xs opacity-75">
                CSE, AI &amp; ML, AI &amp; Data Science, Robotics Process
                Automation, Aeronautical, ECE &amp; Civil Engineering.
              </p>
            </button>

            <button
              type="button"
              onClick={() =>
                setDegreeFilter((p) => (p === "BCA" ? "ALL" : "BCA"))
              }
              className={`border p-6 text-left transition-colors ${
                degreeFilter === "BCA"
                  ? "border-neutral-950 bg-neutral-950 text-white"
                  : "border-neutral-200 bg-white text-neutral-950 hover:border-neutral-400"
              }`}
            >
              <p className="font-nav text-xs font-semibold uppercase tracking-wider opacity-70">
                BCA · {bcaCount} Programme
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold">
                BCA (Hons.) – Computer Applications
              </h3>
              <p className="mt-1.5 text-xs opacity-75">
                School of Computer Applications · Programming, DBMS, Web &amp;
                Cloud Computing.
              </p>
            </button>
          </div>

          <div className="relative mt-6">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search SGU B.Tech or BCA specialisation..."
              className="w-full border border-neutral-200 bg-white py-3 pl-11 pr-4 text-sm text-neutral-900 outline-none focus:border-neutral-950"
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
                    <span className="font-nav font-semibold uppercase tracking-wider text-neutral-900">
                      {course.degree_level}
                    </span>
                    <span>{course.duration}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-neutral-950">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                    {course.eligibility}
                  </p>
                </div>

                <div className="mt-6 border-t border-neutral-100 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] text-neutral-500">
                      First-Year Fee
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
                      className="font-nav inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-neutral-950 hover:text-neutral-600"
                    >
                      <span>View Programme</span>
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

      {/* 4. CAMPUS & INFRASTRUCTURE */}
      <section
        id="campus-infrastructure"
        className="border-t border-neutral-200 bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Campus &amp; Infrastructure
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
            Laboratories, Knowledge Research Center &amp; Hostels
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {details.facilities_detail.map((item) => (
              <div
                key={item.title}
                className="border border-neutral-200 bg-neutral-50 p-6"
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

      {/* 5. STUDENT LIFE (SINGLE CLEAN VISUAL SECTION) */}
      <section
        id="student-life"
        className="border-t border-neutral-200 bg-neutral-50 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
              Student Life
            </h2>
            <p className="mt-2 text-sm text-neutral-600 sm:text-base">
              More Than a Campus. A Place to Grow, Connect and Create Memories.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="relative aspect-[16/10] overflow-hidden bg-neutral-200 lg:col-span-7 lg:aspect-auto lg:min-h-[420px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/sgu/campus.jpg"
                alt="Sanjay Ghodawat University Campus Community"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </motion.div>

            <div className="grid gap-5 lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="relative aspect-[16/9] overflow-hidden bg-neutral-200"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sgu/tcs-students.jpg"
                  alt="SGU Student Placement & Achievement Celebration"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="relative aspect-[16/9] overflow-hidden bg-neutral-200"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sgu/selected-students.jpg"
                  alt="SGU Campus Activities & Student Interaction"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PHOTO & VIDEO GALLERY */}
      <UniversityMediaGallery
        universityName={college.name}
        photos={college.gallery}
        videos={college.videos ?? []}
        theme="neutral"
      />

      {/* 6. PLACEMENTS */}
      <section
        id="placements"
        className="border-t border-neutral-200 bg-neutral-950 py-16 text-white lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
            Training &amp; Placement ({details.placements.year})
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
            SGU Finishing School &amp; Career Opportunities
          </h2>
          <p className="mt-3 max-w-3xl text-sm text-neutral-300">
            {details.placements.career_support}
          </p>
        </div>
      </section>

      {/* 7. FAQS */}
      <section id="faqs" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl font-semibold text-neutral-950">
            Frequently Asked Questions
          </h2>
          <div className="mt-8">
            <FaqAccordion
              items={details.faqs.map((f, i) => ({
                id: `sgu-faq-${i + 1}`,
                question: f.question,
                answer: f.answer,
              }))}
            />
          </div>
        </div>
      </section>

      {/* 8. MYRA ADMISSION ENQUIRY */}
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
            enquirySource="SGU Kolhapur Profile"
            heading="Enquire for Sanjay Ghodawat University"
            description="Submit your academic details and our MYRA counselling team will assist you with SGU B.Tech and BCA admissions."
          />
        </div>
      </section>
    </>
  );
}
