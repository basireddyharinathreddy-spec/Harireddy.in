"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Bus,
  CheckCircle2,
  Compass,
  FileText,
  GraduationCap,
  Home,
  Laptop,
  MapPin,
  MessageCircle,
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
import { StudentEnquiryForm } from "@/components/enquiries/StudentEnquiryForm";
import { FaqAccordion } from "@/components/support/FaqAccordion";
import { KAVERY_PROFILE_DATA } from "@/data/kaveryEngineeringCollege";
import type { FullCollegeProfile } from "@/types/platform";

interface KaveryProfileViewProps {
  college: FullCollegeProfile;
  allColleges: FullCollegeProfile[];
}

export function KaveryProfileView({
  college,
  allColleges,
}: KaveryProfileViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [degreeFilter, setDegreeFilter] = useState<"ALL" | "UG" | "PG">("ALL");
  const [preselectedCourseId, setPreselectedCourseId] = useState("");

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return college.courses.filter((course) => {
      if (degreeFilter === "UG" && !course.degree_level.includes("UG")) {
        return false;
      }
      if (degreeFilter === "PG" && !course.degree_level.includes("PG")) {
        return false;
      }
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.specialization.toLowerCase().includes(q)
      );
    });
  }, [college.courses, degreeFilter, searchQuery]);

  const scrollToEnquiry = (courseId?: string) => {
    if (courseId) setPreselectedCourseId(courseId);
    const el = document.getElementById("kavery-enquiry");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-white text-neutral-900">
      {/* 1. PREMIUM HERO SECTION */}
      <section className="relative min-h-[78vh] w-full overflow-hidden bg-neutral-950 text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/kavery/campus-1.jpg"
            alt="The Kavery Engineering College Campus, Mecheri, Salem"
            fill
            priority
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-neutral-950/40" />
        </div>

        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-between px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/colleges"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Partner Colleges
            </Link>
            <FavouriteButton slug={college.slug} collegeName={college.name} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl py-8"
          >
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-neutral-900">
                <Award className="h-3.5 w-3.5" />
                NAAC A+ Accredited
              </span>
              <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                Autonomous Institution
              </span>
              <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                Est. {KAVERY_PROFILE_DATA.establishedYear}
              </span>
              <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                TNEA Code: {KAVERY_PROFILE_DATA.tneaCode}
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {college.name}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-sm text-neutral-200 sm:text-base">
              <MapPin className="h-4 w-4 shrink-0 text-white" />
              M. Kalipatti Post, Mecheri, Mettur Taluk, Salem District, Tamil
              Nadu - 636453
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-200 sm:text-base">
              {college.short_description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToEnquiry()}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 shadow-lg transition hover:bg-neutral-200"
              >
                <Sparkles className="h-4 w-4" />
                Enquire Now via MYRA
              </button>
              <a
                href="#programmes"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Explore Programmes
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 border-t border-white/15 pt-6 sm:grid-cols-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-neutral-400">
                Affiliation
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                Anna University, Chennai
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-neutral-400">
                Approval
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                AICTE Approved
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-neutral-400">
                Programmes
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                10 UG &bull; M.E. / MBA / MCA
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-neutral-400">
                Transport Fleet
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                50+ Buses (150 km Radius)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COLLEGE OVERVIEW */}
      <section className="border-b border-neutral-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                Institution Overview
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                About The Kavery Engineering College
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-700">
                {college.about_text}
              </p>
              <p className="mt-4 text-base leading-relaxed text-neutral-700">
                {KAVERY_PROFILE_DATA.trustBackground}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
                    <Compass className="h-4 w-4 text-neutral-700" />
                    Our Vision
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {KAVERY_PROFILE_DATA.vision}
                  </p>
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
                    <ShieldCheck className="h-4 w-4 text-neutral-700" />
                    Our Mission
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {KAVERY_PROFILE_DATA.mission}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-neutral-900 p-6 text-white sm:p-8">
                <h3 className="text-lg font-semibold">
                  Institutional Highlights
                </h3>
                <ul className="mt-5 space-y-4 text-sm text-neutral-200">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                    <span>
                      <strong>Autonomous Status:</strong> Curriculum flexibility
                      and industry-aligned academic framework under Anna
                      University, Chennai.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                    <span>
                      <strong>NAAC A+ Accreditation:</strong> Recognized for
                      academic quality, infrastructure, and student outcomes.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                    <span>
                      <strong>Governing Trust:</strong>{" "}
                      {KAVERY_PROFILE_DATA.trustName}.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                    <span>
                      <strong>AICTE IDEA Lab:</strong> Dedicated innovation and
                      prototyping space for hands-on engineering projects.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ACADEMIC PROGRAMMES */}
      <section id="programmes" className="border-b border-neutral-200 bg-neutral-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                Academic Programmes
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                Verified UG &amp; PG Courses
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-600">
                All programmes are approved by AICTE and affiliated to Anna
                University, Chennai.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses..."
                  className="rounded-full border border-neutral-300 bg-white py-2 pl-9 pr-4 text-sm text-neutral-900 focus:border-neutral-900 focus:outline-none"
                />
              </div>
              {(["ALL", "UG", "PG"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setDegreeFilter(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    degreeFilter === tab
                      ? "bg-neutral-900 text-white"
                      : "border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {tab === "ALL" ? "All Programmes" : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => {
              const intake =
                KAVERY_PROFILE_DATA.intakeByCourseId[course.id] ??
                "As per AICTE / Anna University Norms";
              const careers =
                KAVERY_PROFILE_DATA.careersByCourseId[course.id] ??
                "Core Engineering, Software & Management Roles";

              return (
                <div
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-800">
                        {course.degree_level}
                      </span>
                      <span className="text-xs font-medium text-neutral-500">
                        {course.duration}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-neutral-900">
                      {course.title}
                    </h3>

                    <dl className="mt-4 space-y-2 text-xs text-neutral-600">
                      <div>
                        <dt className="font-semibold text-neutral-800">
                          Approved Intake:
                        </dt>
                        <dd>{intake}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-neutral-800">
                          Eligibility:
                        </dt>
                        <dd>{course.eligibility}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-neutral-800">
                          Admission Procedure:
                        </dt>
                        <dd>
                          {course.degree_level.includes("UG")
                            ? "TNEA Counselling (Code: 2625) / Management Quota"
                            : "TANCET / Anna University Norms"}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-neutral-800">
                          Career Opportunities:
                        </dt>
                        <dd>{careers}</dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToEnquiry(course.id)}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-neutral-800"
                  >
                    <GraduationCap className="h-4 w-4" />
                    Enquire for this Course
                  </button>
                </div>
              );
            })}
          </div>

          {/* M.E. Postgraduate Specialisations */}
          <div className="mt-12 rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
            <h3 className="text-lg font-bold text-neutral-900">
              Postgraduate M.E. Engineering Specialisations
            </h3>
            <p className="mt-1 text-sm text-neutral-600">
              2-Year Full-Time Postgraduate Engineering Programmes (CEETA-PG /
              TANCET Norms)
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {KAVERY_PROFILE_DATA.mePrograms.map((me) => (
                <div
                  key={me.title}
                  className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm"
                >
                  <span className="font-medium text-neutral-900">
                    {me.title}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-neutral-700 border border-neutral-200">
                    {me.intake}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CAMPUS & INFRASTRUCTURE */}
      <section className="border-b border-neutral-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Campus &amp; Infrastructure
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            Facilities Built for Engineering Excellence
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-neutral-200 p-6">
              <Building2 className="h-6 w-6 text-neutral-900" />
              <h3 className="mt-4 text-base font-bold text-neutral-900">
                Classrooms &amp; Seminar Halls
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Spacious academic blocks with smart classrooms, AV-enabled
                seminar halls, and large auditoriums for symposia and guest
                lectures.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 p-6">
              <Laptop className="h-6 w-6 text-neutral-900" />
              <h3 className="mt-4 text-base font-bold text-neutral-900">
                Engineering Labs &amp; AICTE IDEA Lab
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Departmental laboratories compliant with AICTE &amp; Anna
                University norms, centralized high-speed computer center, and
                AICTE IDEA Lab for prototyping.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 p-6">
              <BookOpen className="h-6 w-6 text-neutral-900" />
              <h3 className="mt-4 text-base font-bold text-neutral-900">
                Central Library
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Extensive collection of textbooks, technical journals, back
                volumes, barcoded circulation, and digital e-resources.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 p-6">
              <Home className="h-6 w-6 text-neutral-900" />
              <h3 className="mt-4 text-base font-bold text-neutral-900">
                Separate Hostels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Separate, secure hostels for boys and girls with furnished
                rooms, Wi-Fi, study halls, generator backup, medical first-aid,
                and hygienic dining.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 p-6">
              <Bus className="h-6 w-6 text-neutral-900" />
              <h3 className="mt-4 text-base font-bold text-neutral-900">
                50+ Bus Transport Fleet
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Over 50 college buses operating across a 150 km radius covering
                Salem, Dharmapuri, Namakkal, and Erode districts.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-200 p-6">
              <Trophy className="h-6 w-6 text-neutral-900" />
              <h3 className="mt-4 text-base font-bold text-neutral-900">
                Sports, Gym &amp; Yoga
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Expansive playgrounds for cricket, football, volleyball, and
                track events, plus indoor games, gymnasium, and yoga center.
              </p>
            </div>
          </div>

          {/* Authentic Campus Gallery */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {college.gallery.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50"
              >
                <div className="relative h-56 w-full">
                  <Image
                    src={item.image_url}
                    alt={item.caption}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    {item.category}
                  </p>
                  <p className="mt-1 text-sm font-medium text-neutral-900">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PLACEMENTS & CAREER DEVELOPMENT */}
      <section className="border-b border-neutral-200 bg-neutral-950 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                Placements &amp; Career Development
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Training &amp; Placement Cell
              </h2>
              <p className="mt-3 text-sm text-neutral-300">
                Led by Placement Director{" "}
                <strong className="text-white">
                  {KAVERY_PROFILE_DATA.placementDirector}
                </strong>
                , the cell prepares students for campus recruitment through
                structured aptitude, soft-skill, and technical training.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-neutral-200">
                {KAVERY_PROFILE_DATA.placementHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-8">
                <h3 className="text-base font-semibold text-white">
                  Verified Campus Recruiters
                </h3>
                <p className="mt-1 text-xs text-neutral-400">
                  IT Services, Product Engineering &amp; Core Manufacturing
                  Partners
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {KAVERY_PROFILE_DATA.recruiters.map((company) => (
                    <span
                      key={company}
                      className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white"
                    >
                      {company}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. STUDENT LIFE */}
      <section className="border-b border-neutral-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Campus Culture
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
            Student Life &amp; Activities
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {KAVERY_PROFILE_DATA.studentLife.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6"
              >
                <div className="flex items-center gap-2 text-base font-bold text-neutral-900">
                  <Users className="h-5 w-5 text-neutral-700" />
                  {item.title}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ADMISSIONS & MYRA ENQUIRY INTEGRATION */}
      <section id="kavery-enquiry" className="bg-neutral-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                Admissions 2026–27
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                Admissions, Eligibility &amp; Documents
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                {college.admission?.admission_process}
              </p>

              <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-neutral-900">
                  <FileText className="h-4 w-4 text-neutral-700" />
                  Required Documents
                </div>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {college.admission?.required_documents}
                </p>
              </div>

              <div className="mt-8">
                <h3 className="mb-4 text-base font-bold text-neutral-900">
                  Frequently Asked Questions
                </h3>
                <FaqAccordion
                  items={KAVERY_PROFILE_DATA.faqs.map((faq, idx) => ({
                    id: `kavery-faq-${idx + 1}`,
                    ...faq,
                  }))}
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">
                      Enquire via MYRA Educational Services
                    </h3>
                    <p className="mt-1 text-xs text-neutral-600">
                      Get verified 2026–27 admission guidance, TNEA counselling
                      support &amp; fee details.
                    </p>
                  </div>
                  <MessageCircle className="h-6 w-6 shrink-0 text-neutral-900" />
                </div>

                <StudentEnquiryForm
                  colleges={allColleges}
                  lockedCollegeId={college.id}
                  defaultCourseId={preselectedCourseId}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
