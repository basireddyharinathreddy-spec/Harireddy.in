"use client";

import {
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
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

interface MarwadiUniversityProfileViewProps {
  college: FullCollegeProfile;
  allColleges: FullCollegeProfile[];
}

export function MarwadiUniversityProfileView({
  college,
  allColleges,
}: MarwadiUniversityProfileViewProps) {
  const details = college.university_details!;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(
    college.courses[0]?.id ?? null
  );

  const categories = useMemo(() => {
    const cats = Array.from(
      new Set(college.courses.map((c) => c.school_name || "General"))
    );
    return ["All", ...cats];
  }, [college.courses]);

  const filteredCourses = useMemo(() => {
    if (selectedCategory === "All") return college.courses;
    return college.courses.filter(
      (c) => (c.school_name || "General") === selectedCategory
    );
  }, [college.courses, selectedCategory]);

  return (
    <div className="bg-white text-charcoal-900">
      {/* 1. PREMIUM HERO SECTION (High-Contrast Charcoal + Gold) */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-slate-950 text-white">
        <div className="absolute inset-0">
          <Image
            src={college.campus_image_url}
            alt="Marwadi University Campus, Gauridad, Rajkot"
            fill
            priority
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/55" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/colleges"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm transition hover:bg-white/20"
            >
              ← Back to All Institutions
            </Link>
            <FavouriteButton slug={college.slug} collegeName={college.name} />
          </div>

          <div className="max-w-3xl">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-1 text-xs font-semibold text-gold-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                NAAC A+ Accredited
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
                <Award className="h-3.5 w-3.5 text-gold-300" />
                Centre of Excellence (Govt. of Gujarat)
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {college.name}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-sm font-medium text-charcoal-200 sm:text-base">
              <MapPin className="h-4 w-4 text-gold-400" />
              {college.location} • {college.institution_type}
            </p>

            <p className="mt-5 text-base leading-relaxed text-charcoal-200 sm:text-lg">
              {college.short_description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#courses"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-md transition hover:bg-amber-300"
              >
                Explore University
              </a>
              <a
                href="#enquire"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-slate-900/80 px-6 py-3 text-sm font-bold text-white shadow-md backdrop-blur-sm transition hover:bg-slate-800"
              >
                Enquire Through MYRA
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT MARWADI UNIVERSITY & RECOGNITIONS */}
      <section className="border-b border-charcoal-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
                About the University
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-charcoal-950 sm:text-3xl">
                A Multidisciplinary Hub in Rajkot, Gujarat
              </h2>
              <p className="mt-4 leading-relaxed text-charcoal-700">
                {college.about_text}
              </p>

              <div className="mt-6 rounded-2xl border border-charcoal-200 bg-charcoal-50 p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-charcoal-900">
                  Vision & Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
                  {details.vision_mission}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal-200 bg-charcoal-50 p-6">
              <h3 className="flex items-center gap-2 text-base font-bold text-charcoal-950">
                <ShieldCheck className="h-5 w-5 text-gold-700" />
                Verified Recognitions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-charcoal-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>NAAC A+ Accredited University</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Centre of Excellence (Government of Gujarat)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>UGC Recognized under Section 2(f)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>AICTE, PCI, BCI, NBA & UGC-DEB Approved</span>
                </li>
              </ul>
              <div className="mt-6 border-t border-charcoal-200 pt-4 text-xs text-charcoal-600">
                <p>
                  <strong>Established:</strong> {details.established_year}
                </p>
                <p className="mt-1">
                  <strong>Management:</strong> {details.founder_management}
                </p>
                <a
                  href={college.website_url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 font-semibold text-charcoal-900 underline"
                >
                  Official Website <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COURSES & PROGRAMMES */}
      <section id="courses" className="border-b border-charcoal-100 bg-charcoal-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
                Academic Programmes
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-charcoal-950 sm:text-3xl">
                Courses, Eligibility & Fee Structure
              </h2>
            </div>
            <p className="text-sm text-charcoal-600">
              Showing {filteredCourses.length} of {college.courses.length} verified programmes
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? "bg-charcoal-950 text-white"
                    : "border border-charcoal-200 bg-white text-charcoal-700 hover:bg-charcoal-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            {filteredCourses.map((course) => {
              const isOpen = expandedCourseId === course.id;
              return (
                <div
                  key={course.id}
                  className="overflow-hidden rounded-2xl border border-charcoal-200 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedCourseId(isOpen ? null : course.id)
                    }
                    className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-charcoal-50"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-charcoal-100 px-2.5 py-0.5 text-xs font-semibold text-charcoal-800">
                          {course.degree_level}
                        </span>
                        <span className="text-xs font-medium text-gold-700">
                          {course.school_name}
                        </span>
                        <span className="text-xs text-charcoal-500">
                          • {course.duration}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-bold text-charcoal-950">
                        {course.title}
                      </h3>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-charcoal-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-charcoal-500" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-charcoal-100 bg-charcoal-50/50 p-5 text-sm text-charcoal-700">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="font-semibold text-charcoal-900">
                            Specialisations:
                          </p>
                          <p className="mt-1">{course.specialization}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-charcoal-900">
                            Eligibility:
                          </p>
                          <p className="mt-1">{course.eligibility}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-charcoal-900">
                            Entrance Exam:
                          </p>
                          <p className="mt-1">{course.entrance_exam}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-charcoal-900">
                            Career Opportunities:
                          </p>
                          <p className="mt-1">{course.career_opportunities}</p>
                        </div>
                      </div>
                      <div className="mt-4 rounded-xl border border-charcoal-200 bg-white p-3 text-xs text-charcoal-600">
                        <strong>Fee Details:</strong>{" "}
                        {course.fee?.tuition_fee ??
                          "Contact MYRA Educational Services for the latest fee details."}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PLACEMENTS & CAREER DEVELOPMENT */}
      <section className="border-b border-charcoal-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
            Placements ({details.placements.year})
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-charcoal-950 sm:text-3xl">
            Career Development & Recruiters
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-charcoal-200 bg-charcoal-50 p-5">
              <p className="text-xs font-semibold uppercase text-charcoal-500">
                Highest Package
              </p>
              <p className="mt-2 text-2xl font-bold text-charcoal-950">
                {details.placements.highest_domestic}
              </p>
            </div>
            <div className="rounded-2xl border border-charcoal-200 bg-charcoal-50 p-5">
              <p className="text-xs font-semibold uppercase text-charcoal-500">
                Average / Median Package
              </p>
              <p className="mt-2 text-lg font-bold text-charcoal-950">
                {details.placements.average_package}
              </p>
            </div>
            <div className="rounded-2xl border border-charcoal-200 bg-charcoal-50 p-5">
              <p className="text-xs font-semibold uppercase text-charcoal-500">
                Annual Recruiters
              </p>
              <p className="mt-2 text-2xl font-bold text-charcoal-950">
                {details.placements.recruiters_count}
              </p>
            </div>
            <div className="rounded-2xl border border-charcoal-200 bg-charcoal-50 p-5">
              <p className="text-xs font-semibold uppercase text-charcoal-500">
                Internships Facilitated
              </p>
              <p className="mt-2 text-2xl font-bold text-charcoal-950">
                3,000+ Annually
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-charcoal-200 bg-charcoal-50 p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-charcoal-900">
              Top Recruiting Companies
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {details.placements.top_recruiters.map((recruiter) => (
                <span
                  key={recruiter}
                  className="rounded-lg border border-charcoal-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-charcoal-800"
                >
                  {recruiter}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-charcoal-600">
              {details.placements.career_support}
            </p>
          </div>
        </div>
      </section>

      {/* 5. CAMPUS INFRASTRUCTURE & STUDENT LIFE */}
      <section className="border-b border-charcoal-100 bg-charcoal-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
            Campus & Facilities
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-charcoal-950 sm:text-3xl">
            Infrastructure, Hostels & Student Life
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {details.facilities_detail.map((fac) => (
              <div
                key={fac.title}
                className="rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm"
              >
                <Building2 className="h-6 w-6 text-gold-700" />
                <h3 className="mt-3 text-base font-bold text-charcoal-950">
                  {fac.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                  {fac.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MARWADI PHOTO & VIDEO GALLERY */}
      <UniversityMediaGallery
        universityName={college.name}
        photos={college.gallery ?? []}
        videos={college.videos ?? []}
      />

      {/* 7. CAMPUS LOCATION & GOOGLE MAPS */}
      <section className="border-b border-charcoal-100 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-700">
            Campus Location
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-charcoal-950 sm:text-3xl">
            Visit Marwadi University, Rajkot
          </h2>
          <p className="mt-2 flex items-center gap-2 text-sm text-charcoal-700">
            <MapPin className="h-4 w-4 text-gold-700" />
            {college.address}
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-charcoal-200 shadow-sm">
            <iframe
              title="Marwadi University Rajkot Map"
              src="https://www.google.com/maps?q=Marwadi+University+Rajkot+Morbi+Road+Gauridad+Rajkot+Gujarat+360003&output=embed"
              className="h-80 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-4">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Marwadi+University,+Rajkot-Morbi+Road,+Gauridad,+Rajkot,+Gujarat+360003"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-charcoal-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-charcoal-800"
            >
              Get Directions <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 8. FAQS */}
      <section className="border-b border-charcoal-100 bg-charcoal-50 py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-charcoal-950 sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6">
            <FaqAccordion
              items={details.faqs.map((f, idx) => ({
                id: `marwadi-faq-${idx}`,
                question: f.question,
                answer: f.answer,
              }))}
            />
          </div>
        </div>
      </section>

      {/* 9. MYRA ENQUIRY INTEGRATION */}
      <section id="enquire" className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <StudentEnquiryForm
            colleges={allColleges}
            lockedCollegeId={college.id}
            enquirySource="Marwadi University Profile Page"
            heading="Start My Admission Assistance — Marwadi University, Rajkot"
          />
        </div>
      </section>
    </div>
  );
}
