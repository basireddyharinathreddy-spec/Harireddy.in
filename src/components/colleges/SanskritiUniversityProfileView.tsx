"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  MapPin,
  PhoneCall,
  Search,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FavouriteButton } from "@/components/colleges/FavouriteButton";
import { UniversityMediaGallery } from "@/components/colleges/UniversityMediaGallery";
import { StudentEnquiryForm } from "@/components/enquiries/StudentEnquiryForm";
import { FaqAccordion } from "@/components/support/FaqAccordion";
import { formatHighestFee } from "@/lib/feeFormatter";
import type { FullCollegeProfile } from "@/types/platform";

interface SanskritiUniversityProfileViewProps {
  college: FullCollegeProfile;
  allColleges: FullCollegeProfile[];
}

export function SanskritiUniversityProfileView({
  college,
  allColleges,
}: SanskritiUniversityProfileViewProps) {
  const details = college.university_details!;
  const [searchQuery, setSearchQuery] = useState("");
  const [degreeFilter, setDegreeFilter] = useState<"ALL" | "B.Tech" | "BCA">(
    "ALL"
  );
  const [preselectedSchoolName, setPreselectedSchoolName] = useState("");
  const [preselectedCourseId, setPreselectedCourseId] = useState("");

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
      {/* SECTION 01 — CINEMATIC FULL-SCREEN HERO */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-neutral-950 text-white">
        {/* Reliable Poster Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/sanskriti/infrastructure.avif"
          alt="Sanskriti University Campus, Mathura"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Official Campus Tour Video Background (YouTube oNaNHe4OfE8) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <iframe
            src="https://www.youtube-nocookie.com/embed/oNaNHe4OfE8?autoplay=1&mute=1&loop=1&playlist=oNaNHe4OfE8&controls=0&modestbranding=1&rel=0&playsinline=1&showinfo=0"
            title="Sanskriti University Campus Tour"
            allow="autoplay; encrypted-media"
            className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
          />
        </div>

        {/* Subtle Dark Gradient for Text Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/60"
        />

        {/* Transparent Navigation Bar Over Hero */}
        <nav
          aria-label="Sanskriti University sections"
          className="relative z-20 w-full border-b border-white/15 bg-black/25 backdrop-blur-xs"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex shrink-0 items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-white p-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sanskriti/logo.png"
                  alt="Sanskriti University Logo"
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
                { href: "#campus-inspires", label: "Campus" },
                { href: "#course-explorer", label: "B.Tech & BCA" },
                { href: "#learning-beyond", label: "Labs & Library" },
                { href: "#media-gallery", label: "Campus Life" },
                { href: "#careers", label: "Careers" },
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

        {/* Lower-Left Hero Typography */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-20 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="font-nav flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-white/80" />
              <span>SANSKRITI UNIVERSITY · MATHURA, UTTAR PRADESH</span>
            </p>

            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Your Ambition Deserves a Bigger Future.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base lg:text-lg">
              Discover an environment where knowledge, innovation and personal
              growth come together.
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
                <span>Start Your Enquiry</span>
              </button>
              <FavouriteButton
                slug={college.slug}
                collegeName={college.name}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 02 — DISCOVER SANSKRITI (EDITORIAL SPLIT) */}
      <section id="discover" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sanskriti/infrastructure.avif"
                  alt="Sanskriti University Academic Building, Mathura"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Discover Sanskriti
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
                28 KM Stone, Mathura–Delhi Highway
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

      {/* SECTION 03 — A CAMPUS THAT INSPIRES (ASYMMETRIC EDITORIAL GRID) */}
      <section
        id="campus-inspires"
        className="border-t border-neutral-200 bg-neutral-50 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              A Campus That Inspires
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
              40+ Acres of Modern Architecture &amp; Green Learning Spaces
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200 lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/sanskriti/eng-2.jpg"
                alt="Sanskriti University Main Campus Building & Dome"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="grid gap-5 lg:col-span-5">
              <div className="relative aspect-[16/9] overflow-hidden bg-neutral-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sanskriti/academics.avif"
                  alt="Sanskriti University Academic Spaces"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="relative aspect-[16/9] overflow-hidden bg-neutral-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sanskriti/pedagogy.avif"
                  alt="Interactive Learning & Student Collaboration"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04, 05, 06 — ACADEMIC EXCELLENCE: B.TECH & BCA ONLY */}
      <section
        id="course-explorer"
        className="border-t border-neutral-200 bg-white py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Academic Excellence
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
                B.Tech &amp; BCA Programmes ({college.courses.length}{" "}
                Specialisations)
              </h2>
            </div>
            <p className="text-xs text-neutral-500">
              Showing {filteredCourses.length} of {college.courses.length}{" "}
              verified specialisations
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
                  : "border-neutral-200 bg-neutral-50 text-neutral-950 hover:border-neutral-400"
              }`}
            >
              <p className="font-nav text-xs font-semibold uppercase tracking-wider opacity-70">
                B.TECH · {btechCount} Specialisations
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold">
                Bachelor of Technology (B.Tech)
              </h3>
              <p className="mt-1.5 text-xs opacity-75">
                CSE, AI &amp; ML, Data Science, Cyber Security, Prompt
                Engineering, EV, Mechatronics, ECE, Mechanical, Civil,
                Electrical &amp; Aeronautical.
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
                  : "border-neutral-200 bg-neutral-50 text-neutral-950 hover:border-neutral-400"
              }`}
            >
              <p className="font-nav text-xs font-semibold uppercase tracking-wider opacity-70">
                BCA · {bcaCount} Specialisations
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold">
                Bachelor of Computer Applications (BCA)
              </h3>
              <p className="mt-1.5 text-xs opacity-75">
                General, AI &amp; ML, AI (Coding Pro), Data Science, Cyber
                Security, AWS Cloud Infrastructure &amp; Digital Transformation.
              </p>
            </button>
          </div>

          <div className="relative mt-6">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search B.Tech or BCA specialisation..."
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

      {/* SECTION 07 — LEARNING BEYOND CLASSROOMS */}
      <section
        id="learning-beyond"
        className="border-t border-neutral-200 bg-neutral-50 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Learning Beyond Classrooms
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-neutral-950 sm:text-4xl">
              Computer Labs, Engineering Workshops &amp; Central Library
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                img: "/images/sanskriti/eng-4.jpg",
                title: "Placement & Career Seminars",
                desc: "Interactive industry placement drives and career readiness sessions.",
              },
              {
                img: "/images/sanskriti/eng-9.jpg",
                title: "EV & Automotive Technology",
                desc: "Exposure to electric mobility, powertrain, and engineering expos.",
              },
              {
                img: "/images/sanskriti/eng-5.jpg",
                title: "Sports Grounds & Athletics",
                desc: "Expansive outdoor sports fields for campus tournaments and parades.",
              },
              {
                img: "/images/sanskriti/top-2.webp",
                title: "National Awards & Leadership",
                desc: "ET Inspiring Leaders recognition for industry-oriented education.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white">
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-neutral-950">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 — CAMPUS LIFE (PHOTO & VIDEO GALLERY) */}
      <UniversityMediaGallery
        universityName={college.name}
        photos={college.gallery}
        videos={college.videos ?? []}
        theme="neutral"
      />

      {/* SECTION 09 — CAREER & OPPORTUNITIES + SCHOLARSHIPS */}
      <section
        id="careers"
        className="border-t border-neutral-200 bg-neutral-950 py-16 text-white lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
                Career &amp; Opportunities ({details.placements.year})
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
                Training &amp; Placement Cell
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                {details.placements.career_support}
              </p>
            </div>
            <div className="space-y-4 lg:col-span-5">
              {details.scholarships?.map((s) => (
                <div
                  key={s.name}
                  className="border border-white/15 bg-white/5 p-5"
                >
                  <div className="flex items-center gap-2 text-neutral-300">
                    <Award className="h-4 w-4" />
                    <span className="font-nav text-[11px] font-semibold uppercase tracking-wider">
                      {s.waiver}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-lg font-semibold text-white">
                    {s.name}
                  </h3>
                  <p className="mt-1 text-xs text-neutral-400">{s.criteria}</p>
                </div>
              ))}
            </div>
          </div>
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
                id: `sanskriti-faq-${i + 1}`,
                question: f.question,
                answer: f.answer,
              }))}
            />
          </div>
        </div>
      </section>

      {/* SECTION 10 — ADMISSION ENQUIRY */}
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
            enquirySource="Sanskriti University Admissions"
            heading="Your Next Chapter Starts Here."
            description="Submit your academic details for Sanskriti University B.Tech and BCA admissions, fees, and scholarship guidance."
          />
        </div>
      </section>
    </>
  );
}
