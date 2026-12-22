"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Bus,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  ExternalLink,
  GraduationCap,
  Home,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FavouriteButton } from "@/components/colleges/FavouriteButton";
import { SJUGalleryExperience } from "@/components/colleges/SJUGalleryExperience";
import { StudentEnquiryForm } from "@/components/enquiries/StudentEnquiryForm";
import { FaqAccordion } from "@/components/support/FaqAccordion";
import type { FullCollegeProfile } from "@/types/platform";

interface SJUProfileViewProps {
  college: FullCollegeProfile;
  allColleges: FullCollegeProfile[];
}

const SJU_MAP_QUERY = encodeURIComponent(
  "St. Joseph University, Mother Virgin Garden, NH-48, Palanchur, Nazarethpet Post, Chennai, Tamil Nadu 600123"
);

export function SJUProfileView({ college, allColleges }: SJUProfileViewProps) {
  const details = college.university_details!;

  const [searchQuery, setSearchQuery] = useState("");
  const [schoolFilter, setSchoolFilter] = useState("ALL");
  const [degreeFilter, setDegreeFilter] = useState("ALL");
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);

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

  function jumpToEnquiry(schoolName?: string, courseId?: string) {
    if (schoolName) setPreselectedSchoolName(schoolName);
    if (courseId) setPreselectedCourseId(courseId);
    const el = document.getElementById("admissions-enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "St. Joseph University (SJU), Chennai",
    url: "https://myraeducationalservices.com/colleges/st-joseph-university",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mother Virgin Garden, NH-48, Palanchur, Nazarethpet Post",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600123",
      addressCountry: "IN",
    },
    description: college.short_description,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. PREMIUM HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0F172A] text-white">
        <div className="absolute inset-0">
          <Image
            src={college.campus_image_url}
            alt="St. Joseph University (SJU), Chennai Campus"
            fill
            priority
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/80 via-[#0F172A]/75 to-[#0F172A]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <Link
            href="/colleges"
            className="font-nav inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#E1C78E] transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Explore Colleges</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8 grid items-center gap-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-nav inline-flex items-center gap-1.5 rounded-full border border-[#C6A45C]/40 bg-[#0F172A]/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E1C78E]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C6A45C]" />
                  {college.verification_status}
                </span>
                <span className="font-nav rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-[#E5E7EB]">
                  {college.institution_type}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-white p-1.5 shadow-sm">
                  <Image
                    src={college.logo_url}
                    alt="St. Joseph University Chennai Logo"
                    width={56}
                    height={56}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                    {college.name}
                  </h1>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#CBD5E1]">
                    <MapPin className="h-4 w-4 text-[#C6A45C]" />
                    Mother Virgin Garden, NH-48, Palanchur, Chennai – 600123
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E2E8F0]">
                {college.short_description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => jumpToEnquiry()}
                  className="font-nav inline-flex items-center gap-2 rounded-full bg-[#C6A45C] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F172A] shadow-sm transition hover:bg-[#D8BA78]"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#courses-section"
                  className="font-nav inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  <span>Explore University</span>
                </a>
                <FavouriteButton slug={college.slug} collegeName={college.name} />
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md">
                <p className="font-nav text-[11px] font-semibold uppercase tracking-widest text-[#E1C78E]">
                  Institutional Snapshot
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-[#94A3B8]">Management</dt>
                    <dd className="text-right font-medium text-white">
                      DMI Foundations
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-[#94A3B8]">University Type</dt>
                    <dd className="text-right font-medium text-white">
                      State Private University
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-[#94A3B8]">Schools</dt>
                    <dd className="text-right font-medium text-white">
                      {details.schools.length} Academic Schools
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#94A3B8]">Location</dt>
                    <dd className="text-right font-medium text-white">
                      Palanchur, Chennai
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT THE UNIVERSITY */}
      <section className="border-b border-[#E5E7EB] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-nav text-xs font-semibold uppercase tracking-widest text-[#9A7B3B]">
                About the University
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-[#111827]">
                Rooted in Values, Driven by Interdisciplinary Innovation
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#374151]">
                {college.about_text}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                {details.vision_mission}
              </p>

              <div className="mt-6 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-5">
                <h3 className="font-display text-lg font-semibold text-[#111827]">
                  DMI Foundations & Leadership
                </h3>
                <p className="mt-1.5 text-sm text-[#4B5563]">
                  {details.founder_management}. Operating under the Tamil Nadu
                  Private Universities Act, SJU integrates ethical leadership,
                  community engagement, and employable education.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
                <h3 className="font-display flex items-center gap-2 text-xl font-bold text-[#111827]">
                  <Award className="h-5 w-5 text-[#C6A45C]" />
                  Key Institutional Highlights
                </h3>
                <ul className="mt-4 space-y-3">
                  {details.milestones.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#374151]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A45C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COURSES AND SPECIALISATIONS */}
      <section
        id="courses-section"
        className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-nav text-xs font-semibold uppercase tracking-widest text-[#9A7B3B]">
                Academic Programmes
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-[#111827]">
                Courses & Specialisations
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#4B5563]">
                Explore verified UG and PG programmes across Engineering,
                Management, Science & Humanities, Health Sciences, Law, and
                Agricultural Sciences.
              </p>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="mt-8 grid gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-xs sm:grid-cols-3">
            <div className="relative">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses or specialisations..."
                className="w-full rounded-lg border border-[#D1D5DB] py-2 pr-3 pl-9 text-sm text-[#111827] focus:border-[#C6A45C] focus:outline-none"
              />
            </div>

            <select
              value={schoolFilter}
              onChange={(e) => setSchoolFilter(e.target.value)}
              aria-label="Filter by School"
              className="rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#C6A45C] focus:outline-none"
            >
              <option value="ALL">All Academic Schools</option>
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
              className="rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#C6A45C] focus:outline-none"
            >
              {degreeLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === "ALL" ? "All Degree Levels" : lvl}
                </option>
              ))}
            </select>
          </div>

          {/* Course Cards */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {filteredCourses.map((course) => {
              const isExpanded = expandedCourseId === course.id;
              return (
                <div
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs transition hover:border-[#C6A45C]/60"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-nav rounded-full bg-[#F3F4F6] px-3 py-1 text-[11px] font-semibold text-[#374151]">
                        {course.degree_level} • {course.duration}
                      </span>
                      <span className="text-xs font-medium text-[#9A7B3B]">
                        {course.school_name}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold text-[#111827]">
                      {course.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4B5563]">
                      <strong className="text-[#111827]">
                        Specialisations:
                      </strong>{" "}
                      {course.specialization}
                    </p>

                    {isExpanded && (
                      <div className="mt-4 space-y-2 border-t border-[#E5E7EB] pt-4 text-sm text-[#4B5563]">
                        <p>
                          <strong className="text-[#111827]">
                            Eligibility:
                          </strong>{" "}
                          {course.eligibility}
                        </p>
                        <p>
                          <strong className="text-[#111827]">
                            Admission Requirement:
                          </strong>{" "}
                          Merit-based evaluation & university norms.
                        </p>
                        <p>
                          <strong className="text-[#111827]">
                            Tuition Fee:
                          </strong>{" "}
                          Contact MYRA Educational Services for the latest fee
                          details.
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3F4F6] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedCourseId(isExpanded ? null : course.id)
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#374151] hover:text-[#111827]"
                    >
                      {isExpanded ? (
                        <>
                          <span>Hide Details</span>
                          <ChevronUp className="h-4 w-4" />
                        </>
                      ) : (
                        <>
                          <span>View Eligibility & Details</span>
                          <ChevronDown className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        jumpToEnquiry(course.school_name, course.id)
                      }
                      className="font-nav inline-flex items-center gap-1.5 rounded-full bg-[#111827] px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white transition hover:bg-[#C6A45C] hover:text-[#111827]"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ADMISSIONS & FEE STRUCTURE */}
      <section className="border-b border-[#E5E7EB] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Admissions */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-8">
              <p className="font-nav text-xs font-semibold uppercase tracking-widest text-[#9A7B3B]">
                Admissions
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#111827]">
                Admission Process & Requirements
              </h2>
              <div className="mt-5 space-y-4 text-sm text-[#374151]">
                <div>
                  <h3 className="font-semibold text-[#111827]">
                    Selection & Procedure
                  </h3>
                  <p className="mt-1">
                    {college.admission?.admission_process}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#111827]">
                    Required Documents
                  </h3>
                  <p className="mt-1">
                    {college.admission?.required_documents}
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#111827]">
                    Important Information
                  </h3>
                  <p className="mt-1">{college.admission?.important_dates}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => jumpToEnquiry()}
                className="font-nav mt-6 inline-flex items-center gap-2 rounded-full bg-[#C6A45C] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#111827] transition hover:bg-[#D8BA78]"
              >
                <span>ENQUIRE THROUGH MYRA</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Fee Structure */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#111827] p-8 text-white">
              <p className="font-nav text-xs font-semibold uppercase tracking-widest text-[#E1C78E]">
                Fee Structure
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-white">
                Transparent Fee Guidance
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                Official tuition, registration, and hostel fees vary by
                programme and academic year. MYRA Educational Services provides
                verified, up-to-date fee schedules directly from the university.
              </p>
              <div className="mt-6 space-y-4 rounded-xl border border-white/15 bg-white/5 p-5 text-sm">
                <div>
                  <p className="font-semibold text-[#E1C78E]">
                    Course-wise Tuition Fees
                  </p>
                  <p className="mt-1 text-[#E2E8F0]">
                    Contact MYRA Educational Services for the latest fee details.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#E1C78E]">
                    Hostel & Transport Charges
                  </p>
                  <p className="mt-1 text-[#E2E8F0]">
                    {details.hostel_fees_detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PLACEMENTS & TECHNOLOGY / INNOVATION */}
      <section className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Placements */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8">
              <div className="flex items-center gap-2 text-[#9A7B3B]">
                <GraduationCap className="h-5 w-5" />
                <span className="font-nav text-xs font-semibold uppercase tracking-widest">
                  Placements & Careers
                </span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#111827]">
                Career Development & Industry Readiness
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                {details.placements.career_support}
              </p>
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
                  Key Career Sectors
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {details.placements.top_recruiters.map((sector) => (
                    <span
                      key={sector}
                      className="rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-1 text-xs font-medium text-[#374151]"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-4 text-xs text-[#6B7280]">
                {details.placements.source_note}
              </p>
            </div>

            {/* Technology & Innovation */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8">
              <div className="flex items-center gap-2 text-[#9A7B3B]">
                <Cpu className="h-5 w-5" />
                <span className="font-nav text-xs font-semibold uppercase tracking-widest">
                  Technology & Innovation
                </span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#111827]">
                Future-Ready Labs & Research
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                {details.research_collaborations}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                {[
                  "Artificial Intelligence",
                  "Robotics & Automation",
                  "Drone Technology",
                  "3D Printing",
                  "AR / VR Labs",
                  "Biotech & Agri-Tech",
                ].map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-2 text-xs font-medium text-[#111827]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#C6A45C]" />
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CAMPUS, INFRASTRUCTURE & STUDENT LIFE */}
      <section className="border-b border-[#E5E7EB] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-nav text-xs font-semibold uppercase tracking-widest text-[#9A7B3B]">
              Campus & Student Life
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#111827]">
              Infrastructure, Hostels & Campus Culture
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {details.facilities_detail.map((fac) => (
              <div
                key={fac.title}
                className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6"
              >
                <Building2 className="h-6 w-6 text-[#C6A45C]" />
                <h3 className="font-display mt-3 text-lg font-bold text-[#111827]">
                  {fac.title}
                </h3>
                <p className="mt-2 text-sm text-[#4B5563]">
                  {fac.description}
                </p>
              </div>
            ))}
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
              <Users className="h-6 w-6 text-[#C6A45C]" />
              <h3 className="font-display mt-3 text-lg font-bold text-[#111827]">
                Student Clubs, Cultural & Tech Events
              </h3>
              <p className="mt-2 text-sm text-[#4B5563]">
                Vibrant student life featuring technical symposiums, workshops,
                seminars, cultural festivals, and inter-collegiate sports.
              </p>
            </div>
          </div>

          {/* Photo & Video Gallery */}
          <div className="mt-12">
            <SJUGalleryExperience gallery={college.gallery} />
          </div>
        </div>
      </section>

      {/* 7. CAMPUS LOCATION */}
      <section className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-nav text-xs font-semibold uppercase tracking-widest text-[#9A7B3B]">
                Campus Location
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold text-[#111827]">
                Visit SJU Chennai
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#374151]">
                {college.address}
              </p>
              <p className="mt-2 text-xs text-[#6B7280]">
                Near Poonamallee, Chennai, along the Palanchur / Nazarethpet
                corridor, close to NH-48.
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${SJU_MAP_QUERY}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-nav mt-6 inline-flex items-center gap-2 rounded-full bg-[#111827] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#C6A45C] hover:text-[#111827]"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xs">
                <iframe
                  title="St. Joseph University Chennai Campus Map"
                  src={`https://maps.google.com/maps?q=${SJU_MAP_QUERY}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="h-80 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="border-b border-[#E5E7EB] bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-center text-3xl font-bold text-[#111827]">
            Frequently Asked Questions
          </h2>
          <div className="mt-8">
            <FaqAccordion
              items={details.faqs.map((faq, idx) => ({
                id: `sju-faq-${idx}`,
                ...faq,
              }))}
            />
          </div>
        </div>
      </section>

      {/* 9. MYRA ENQUIRY INTEGRATION */}
      <section id="admissions-enquiry" className="bg-[#0F172A] py-16 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-nav text-xs font-semibold uppercase tracking-widest text-[#E1C78E]">
              MYRA Educational Services
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-white">
              Enquire for St. Joseph University (SJU), Chennai
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#CBD5E1]">
              Submit your enquiry below. Our MYRA counselling team will assist
              you with course selection, eligibility, latest fee details, and
              admissions.
            </p>
          </div>
          <div className="mt-10 rounded-2xl bg-white p-6 text-[#111827] shadow-xl sm:p-8">
            <StudentEnquiryForm
              colleges={allColleges}
              lockedCollegeId={college.id}
              defaultSchool={preselectedSchoolName}
              defaultCourseId={preselectedCourseId}
              enquirySource="st-joseph-university-profile"
              heading="SJU Chennai Admission Enquiry"
              description="Fill in your details and our MYRA counsellors will connect with you."
            />
          </div>
        </div>
      </section>
    </>
  );
}
