"use client";

import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Bus,
  Calendar,
  CheckCircle2,
  Compass,
  FileCheck2,
  FlaskConical,
  GraduationCap,
  Home,
  Info,
  Layers,
  MapPin,
  PhoneCall,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { FavouriteButton } from "@/components/colleges/FavouriteButton";
import { UniversityMediaGallery } from "@/components/colleges/UniversityMediaGallery";
import { StudentEnquiryForm } from "@/components/enquiries/StudentEnquiryForm";
import { FaqAccordion } from "@/components/support/FaqAccordion";
import { formatHighestFee } from "@/lib/feeFormatter";
import type {
  AcademicSchoolRecord,
  CourseWithFee,
  FullCollegeProfile,
} from "@/types/platform";

interface UniversityProfileViewProps {
  college: FullCollegeProfile;
  allColleges: FullCollegeProfile[];
}

const RECRUITER_LOGOS = [
  { name: "Amazon", domain: "amazon.com" },
  { name: "Bosch", domain: "bosch.com" },
  { name: "Accenture", domain: "accenture.com" },
  { name: "Capgemini", domain: "capgemini.com" },
  { name: "Tata Technologies", domain: "tatatechnologies.com" },
  { name: "Cognizant", domain: "cognizant.com" },
  { name: "NTT DATA", domain: "nttdata.com" },
  { name: "Godrej & Boyce", domain: "godrej.com" },
  { name: "Bajaj", domain: "bajajauto.com" },
  { name: "JCB", domain: "jcb.com" },
  { name: "John Deere", domain: "deere.com" },
  { name: "Kotak Mahindra Bank", domain: "kotak.com" },
  { name: "IndiaMART", domain: "indiamart.com" },
] as const;

export function UniversityProfileView({
  college,
  allColleges,
}: UniversityProfileViewProps) {
  const details = college.university_details!;
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const [heroMuted, setHeroMuted] = useState(true);

  const localSandipPhotos = useMemo(
    () => [
      {
        id: "sandip-local-1",
        college_id: college.id,
        image_url: "/images/sandip/campus-main-building.jpg",
        caption: "Sandip University Main Academic Building, Nashik",
        category: "Campus Overview",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 1,
      },
      {
        id: "sandip-local-2",
        college_id: college.id,
        image_url: "/images/sandip/campus-aerial-1.jpg",
        caption: "Aerial View of Sandip University Academic Complex",
        category: "Campus Overview",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 2,
      },
      {
        id: "sandip-local-3",
        college_id: college.id,
        image_url: "/images/sandip/campus-panorama.jpg",
        caption: "Panoramic View of the Nashik Campus & Surrounding Hills",
        category: "Campus Overview",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 3,
      },
      {
        id: "sandip-local-4",
        college_id: college.id,
        image_url: "/images/sandip/campus-pathway.jpg",
        caption: "Landscaped Campus Walkways & Architectural Infrastructure",
        category: "Infrastructure",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 4,
      },
      {
        id: "sandip-local-5",
        college_id: college.id,
        image_url: "/images/sandip/classroom-students.jpg",
        caption: "Students Attending Lecture in Academic Classroom",
        category: "Classrooms & Labs",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 5,
      },
      {
        id: "sandip-local-6",
        college_id: college.id,
        image_url: "/images/sandip/campus-library-plaza.jpg",
        caption: "Central Library & Academic Quadrangle",
        category: "Library",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 6,
      },
      {
        id: "sandip-local-7",
        college_id: college.id,
        image_url: "/images/sandip/campus-clocktower.jpg",
        caption: "Clock Tower Courtyard & Student Amphitheatre",
        category: "Student Life",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 7,
      },
      {
        id: "sandip-local-8",
        college_id: college.id,
        image_url: "/images/sandip/sports-football.jpg",
        caption: "Students Playing Football on the Campus Sports Ground",
        category: "Sports & Activities",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 8,
      },
      {
        id: "sandip-local-9",
        college_id: college.id,
        image_url: "/images/sandip/sports-cricket.jpg",
        caption: "Campus Cricket Ground & Inter-College Matches",
        category: "Sports & Activities",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 9,
      },
      {
        id: "sandip-local-10",
        college_id: college.id,
        image_url: "/images/sandip/smart-classroom-1.jpg",
        caption: "Smart Lecture Theatre & Interactive Teaching Session",
        category: "Classrooms & Labs",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 10,
      },
      {
        id: "sandip-local-11",
        college_id: college.id,
        image_url: "/images/sandip/smart-classroom-2.jpg",
        caption: "International Classroom & Digital Presentation Hall",
        category: "Classrooms & Labs",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 11,
      },
      {
        id: "sandip-local-12",
        college_id: college.id,
        image_url: "/images/sandip/smart-classroom-3.jpg",
        caption: "Modern Tiered Lecture Hall with Audio-Visual Setup",
        category: "Classrooms & Labs",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 12,
      },
      {
        id: "sandip-local-13",
        college_id: college.id,
        image_url: "/images/sandip/smart-classroom-4.jpg",
        caption: "Seminar & Interactive Classroom Session",
        category: "Classrooms & Labs",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 13,
      },
      {
        id: "sandip-local-14",
        college_id: college.id,
        image_url: "/images/sandip/lecture-hall-5.jpg",
        caption: "Academic Classroom & Faculty Instruction",
        category: "Classrooms & Labs",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 14,
      },
      {
        id: "sandip-local-15",
        college_id: college.id,
        image_url: "/images/sandip/design-workshop.jpg",
        caption: "School of Design Hands-On Workshop with Visiting Students",
        category: "Student Life",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 15,
      },
      {
        id: "sandip-local-16",
        college_id: college.id,
        image_url: "/images/sandip/industrial-visit-nec.jpg",
        caption: "Industrial Visit & Skill Development at Nashik Engineering Cluster",
        category: "Student Life",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 16,
      },
      {
        id: "sandip-local-17",
        college_id: college.id,
        image_url: "/images/sandip/international-students.jpg",
        caption: "International Exchange Students at Sandip University",
        category: "Student Life",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 17,
      },
      {
        id: "sandip-local-18",
        college_id: college.id,
        image_url: "/images/sandip/seminar-data-viz.jpg",
        caption: "Data Visualization & AI Tools Seminar Session",
        category: "Student Life",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 18,
      },
      {
        id: "sandip-local-19",
        college_id: college.id,
        image_url: "/images/sandip/cultural-enrichment.jpg",
        caption: "Skill Enhancement & Cultural Enrichment Programme",
        category: "Student Life",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 19,
      },
      {
        id: "sandip-local-20",
        college_id: college.id,
        image_url: "/images/sandip/ncc-parade.jpg",
        caption: "NCC Parade & Ceremonial March at Campus Amphitheatre",
        category: "Sports & Activities",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 20,
      },
      {
        id: "sandip-local-21",
        college_id: college.id,
        image_url: "/images/sandip/republic-day-campus.jpg",
        caption: "Republic Day Celebration & Flag Hoisting at Campus",
        category: "Sports & Activities",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 21,
      },
      {
        id: "sandip-local-22",
        college_id: college.id,
        image_url: "/images/sandip/placement-cognizant.jpg",
        caption: "Training & Placement Cell — Cognizant Campus Selections",
        category: "Student Life",
        source_url: "",
        source_label: "Sandip University Campus",
        sort_order: 22,
      },
    ],
    [college.id]
  );

  function toggleHeroSound() {
    const vid = heroVideoRef.current;
    if (!vid) return;
    const nextMuted = !heroMuted;
    vid.muted = nextMuted;
    setHeroMuted(nextMuted);
  }

  // School Detail Modal state
  const [selectedSchool, setSelectedSchool] =
    useState<AcademicSchoolRecord | null>(null);

  // Course Explorer filters & detail modal
  const [searchQuery, setSearchQuery] = useState("");
  const [schoolFilter, setSchoolFilter] = useState("ALL");
  const [degreeFilter, setDegreeFilter] = useState("ALL");
  const [specializationFilter, setSpecializationFilter] = useState("ALL");
  const [selectedCourse, setSelectedCourse] = useState<CourseWithFee | null>(
    null
  );

  // Pre-filled enquiry state when user clicks "Enquire" from a school or course
  const [preselectedSchoolName, setPreselectedSchoolName] = useState("");
  const [preselectedCourseId, setPreselectedCourseId] = useState("");

  const degreeLevels = useMemo(() => {
    const set = new Set(college.courses.map((c) => c.degree_level));
    return ["ALL", ...Array.from(set)];
  }, [college.courses]);

  const specializations = useMemo(() => {
    const set = new Set(college.courses.map((c) => c.specialization));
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
      if (
        specializationFilter !== "ALL" &&
        course.specialization !== specializationFilter
      ) {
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
  }, [
    college.courses,
    degreeFilter,
    schoolFilter,
    searchQuery,
    specializationFilter,
  ]);

  function jumpToEnquiry(schoolName?: string, courseId?: string) {
    if (schoolName) setPreselectedSchoolName(schoolName);
    if (courseId) setPreselectedCourseId(courseId);
    setSelectedSchool(null);
    setSelectedCourse(null);
    const el = document.getElementById("myra-enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      {/* 1. PREMIUM CINEMATIC HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#050C18] py-16 text-white lg:py-24">
        {/* Full-screen background campus video at full clarity */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <video
            ref={heroVideoRef}
            src="/videos/sandip/campus-tour-1.mp4"
            poster="/images/sandip/campus-main-building.jpg"
            autoPlay
            loop
            muted={heroMuted}
            playsInline
            preload="auto"
            className="h-full w-full object-cover"
          />
        </div>
        {/* Subtle readability gradient behind text only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-charcoal-900/75 via-charcoal-900/35 to-transparent"
        />

        {/* Single Sound Toggle for Hero Video */}
        <button
          type="button"
          onClick={toggleHeroSound}
          aria-label={heroMuted ? "Unmute campus video" : "Mute campus video"}
          className="font-nav absolute bottom-5 right-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/25 bg-charcoal-900/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md transition-colors hover:border-rose-500 hover:text-rose-100"
        >
          {heroMuted ? (
            <>
              <VolumeX className="h-3.5 w-3.5 text-rose-500" />
              <span>Sound Off</span>
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5 text-rose-500" />
              <span>Sound On</span>
            </>
          )}
        </button>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-nav inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-charcoal-900/60 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-100 backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-rose-500" />
                {college.verification_status} via MYRA
              </span>
              <span className="font-nav rounded-full border border-white/20 bg-charcoal-900/50 px-3 py-1 text-[11px] font-medium text-white/95 backdrop-blur-sm">
                UGC Recognized · NAAC &apos;A&apos; Grade
              </span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {college.name}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-sm text-white/95 sm:text-base">
              <MapPin className="h-4 w-4 shrink-0 text-rose-500" />
              <span>{college.location}</span>
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90">
              {college.short_description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#course-explorer"
                className="font-nav inline-flex items-center gap-2 rounded-full bg-rose-500 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all hover:bg-rose-600"
              >
                <BookOpen className="h-4 w-4" />
                <span>Explore Courses ({college.courses.length})</span>
              </a>
              <button
                type="button"
                onClick={() => jumpToEnquiry()}
                className="font-nav inline-flex items-center gap-2 rounded-full border border-rose-500/50 bg-charcoal-900/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm transition-all hover:bg-white hover:text-charcoal-900"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Request Counselling</span>
              </button>
              <a
                href="#media-gallery"
                className="font-nav inline-flex items-center gap-2 rounded-full border border-white/25 bg-charcoal-900/60 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm transition-all hover:border-rose-400 hover:bg-rose-500/20"
              >
                <span>Campus Gallery</span>
              </a>
              <FavouriteButton
                slug={college.slug}
                collegeName={college.name}
              />
            </div>

            <p className="mt-5 text-xs text-white/75">
              MYRA Educational Services is an independent discovery and
              counselling platform. All enquiries are handled directly by MYRA
              counsellors.
            </p>
          </div>
        </div>
      </section>

      {/* QUICK NAVIGATION BAR */}
      <nav
        aria-label="University sections"
        className="sticky top-[72px] z-30 border-b border-beige-100 bg-white/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {[
            { href: "#overview", label: "Overview" },
            { href: "#media-gallery", label: "Campus Gallery" },
            { href: "#schools", label: "Academic Schools" },
            { href: "#course-explorer", label: "Course Explorer" },
            { href: "#fees-scholarships", label: "Fee Structure" },
            { href: "#facilities", label: "Campus & Facilities" },
            { href: "#hostel-life", label: "Hostel & Life" },
            { href: "#placements", label: "Placements" },
            { href: "#admissions", label: "Admissions" },
            { href: "#myra-services", label: "MYRA Services" },
            { href: "#faqs", label: "FAQs" },
            { href: "#myra-enquiry", label: "Enquire Now" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-nav shrink-0 rounded-full border border-transparent px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal-800 transition-colors hover:border-rose-500/30 hover:bg-ivory-50 hover:text-rose-600"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* 2. UNIVERSITY OVERVIEW */}
      <section id="overview" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
                University Overview
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
                History, Recognition &amp; Academic Vision
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-800/85 sm:text-base">
                {college.about_text}
              </p>

              <div className="mt-6 rounded-2xl border border-beige-100 bg-ivory-50 p-6">
                <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                  Vision &amp; Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-800/80">
                  {details.vision_mission}
                </p>
                <h4 className="mt-4 font-nav text-xs font-semibold uppercase tracking-wider text-rose-600">
                  Key Institutional Milestones
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-charcoal-800/85">
                  {details.milestones.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-6">
                <h3 className="font-serif text-2xl font-semibold text-charcoal-900">
                  Key Institutional Facts
                </h3>
                <dl className="mt-4 space-y-3.5 text-sm">
                  <div className="border-b border-beige-100 pb-3">
                    <dt className="font-nav text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                      Established
                    </dt>
                    <dd className="mt-1 font-medium text-charcoal-900">
                      {details.established_year}
                    </dd>
                  </div>
                  <div className="border-b border-beige-100 pb-3">
                    <dt className="font-nav text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                      Founder &amp; Management
                    </dt>
                    <dd className="mt-1 text-charcoal-800/85">
                      {details.founder_management}
                    </dd>
                  </div>
                  <div className="border-b border-beige-100 pb-3">
                    <dt className="font-nav text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                      Recognition &amp; Accreditation
                    </dt>
                    <dd className="mt-1 font-medium text-charcoal-900">
                      {college.affiliation_accreditation}
                    </dd>
                  </div>
                  <div className="border-b border-beige-100 pb-3">
                    <dt className="font-nav text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                      Campus Area &amp; Location
                    </dt>
                    <dd className="mt-1 text-charcoal-800/85">
                      {details.campus_area} — {college.address}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-nav text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                      Research &amp; Collaborations
                    </dt>
                    <dd className="mt-1 text-charcoal-800/85">
                      {details.research_collaborations}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-rose-500/30 bg-rose-100/40 p-5">
                <p className="font-nav text-xs font-semibold uppercase tracking-wider text-rose-600">
                  MYRA Guidance Desk
                </p>
                <p className="mt-1.5 text-sm text-charcoal-900">
                  Need help understanding Sandip University&apos;s schools or
                  2026–27 eligibility?
                </p>
                <button
                  type="button"
                  onClick={() => jumpToEnquiry()}
                  className="font-nav mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-600 hover:text-charcoal-900"
                >
                  <span>Talk to MYRA Counselling Team</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ACADEMIC SCHOOLS */}
      <section
        id="schools"
        className="border-y border-beige-100 bg-ivory-50 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
                Academic Structure
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
                7 Verified Academic Schools
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-charcoal-800/75">
                Click any school to open its dedicated detail view with
                departments, laboratories, research activities, and programmes.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {details.schools.map((school) => {
              const schoolCourseCount = college.courses.filter(
                (c) => c.school_id === school.id
              ).length;
              return (
                <article
                  key={school.id}
                  className="group flex flex-col justify-between rounded-2xl border border-beige-100 bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-rose-500/50 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-beige-100 text-rose-600">
                        <Building2 className="h-5 w-5" />
                      </span>
                      <span className="font-nav rounded-full bg-ivory-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-charcoal-900">
                        {school.departments.length} Departments
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal-900">
                      {school.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-charcoal-800/75">
                      {school.overview}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {school.departments.slice(0, 3).map((dept) => (
                        <span
                          key={dept}
                          className="rounded-md bg-ivory-50 px-2.5 py-1 text-[11px] font-medium text-charcoal-800"
                        >
                          {dept}
                        </span>
                      ))}
                      {school.departments.length > 3 && (
                        <span className="rounded-md bg-ivory-50 px-2.5 py-1 text-[11px] font-medium text-rose-600">
                          +{school.departments.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-beige-100 pt-4">
                    <span className="text-xs font-medium text-charcoal-800/70">
                      {schoolCourseCount} Listed{" "}
                      {schoolCourseCount === 1 ? "Programme" : "Programmes"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedSchool(school)}
                      className="font-nav inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-600 hover:text-charcoal-900"
                    >
                      <span>Open School View</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. COURSE EXPLORER */}
      <section id="course-explorer" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
            Course Explorer (2026–27)
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
            Explore Programmes, Eligibility &amp; Fees
          </h2>

          {/* Search & Filters */}
          <div className="mt-8 grid gap-4 rounded-2xl border border-beige-100 bg-ivory-50 p-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-800/50" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search course, specialization..."
                aria-label="Search courses"
                className="w-full rounded-xl border border-beige-100 bg-white py-2.5 pl-10 pr-4 text-sm text-charcoal-900 focus:border-rose-500 focus:outline-none"
              />
            </div>

            <select
              value={schoolFilter}
              onChange={(e) => setSchoolFilter(e.target.value)}
              aria-label="Filter by academic school"
              className="w-full rounded-xl border border-beige-100 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:outline-none"
            >
              <option value="ALL">All Academic Schools</option>
              {details.schools.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.short_name}
                </option>
              ))}
            </select>

            <select
              value={degreeFilter}
              onChange={(e) => setDegreeFilter(e.target.value)}
              aria-label="Filter by degree level"
              className="w-full rounded-xl border border-beige-100 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:outline-none"
            >
              {degreeLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl === "ALL" ? "All Degree Levels" : lvl}
                </option>
              ))}
            </select>

            <select
              value={specializationFilter}
              onChange={(e) => setSpecializationFilter(e.target.value)}
              aria-label="Filter by specialization"
              className="w-full rounded-xl border border-beige-100 bg-white px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:outline-none"
            >
              {specializations.map((sp) => (
                <option key={sp} value={sp}>
                  {sp === "ALL" ? "All Specializations" : sp}
                </option>
              ))}
            </select>
          </div>

          <p className="mt-4 text-xs font-medium text-charcoal-800/70">
            Showing {filteredCourses.length} of {college.courses.length}{" "}
            verified programmes
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className="flex flex-col justify-between rounded-2xl border border-beige-100 bg-white p-6 shadow-2xs transition-all hover:border-rose-500/45 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-nav rounded-full bg-rose-100/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-rose-600">
                      {course.degree_level}
                    </span>
                    <span className="text-xs font-medium text-charcoal-800/70">
                      {course.duration}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-semibold text-charcoal-900">
                    {course.title}
                  </h3>
                  {course.school_name && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {course.school_name}
                    </p>
                  )}

                  <dl className="mt-4 space-y-2 text-xs text-charcoal-800/80">
                    <div>
                      <dt className="inline font-semibold text-charcoal-900">
                        Specialization:{" "}
                      </dt>
                      <dd className="inline">{course.specialization}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-charcoal-900">
                        Eligibility:{" "}
                      </dt>
                      <dd className="inline">{course.eligibility}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-charcoal-900">
                        Tuition Fee:{" "}
                      </dt>
                      <dd className="inline font-semibold text-rose-600">
                        {formatHighestFee(course.fee?.tuition_fee)}
                        {formatHighestFee(course.fee?.tuition_fee) !==
                          "Fee Details Awaited" &&
                          ` (${course.fee?.fee_period || "Per Year"})`}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-beige-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="font-nav inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal-900 hover:text-rose-600"
                  >
                    <Info className="h-3.5 w-3.5 text-rose-500" />
                    <span>Course Details &amp; Syllabus</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      jumpToEnquiry(course.school_name || "", course.id)
                    }
                    className="font-nav inline-flex items-center gap-1.5 rounded-full bg-charcoal-900 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-rose-600"
                  >
                    <span>Enquire About Course</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEES AND SCHOLARSHIPS */}
      <section
        id="fees-scholarships"
        className="border-y border-beige-100 bg-ivory-50 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
            Academic Year 2026–27
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
            2026–27 Fee Structure
          </h2>

          {/* Course-wise Fee Table */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-beige-100 bg-white shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-beige-100 bg-ivory-50 font-nav text-[11px] uppercase tracking-wider text-charcoal-900">
                  <tr>
                    <th className="px-5 py-3.5">Programme</th>
                    <th className="px-5 py-3.5">Annual Tuition</th>
                    <th className="px-5 py-3.5">Semester (Indicative)</th>
                    <th className="px-5 py-3.5">Total Programme Fee</th>
                    <th className="px-5 py-3.5">Additional / Year</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige-100">
                  {college.courses.map((course) => (
                    <tr key={course.id} className="hover:bg-ivory-50/60">
                      <td className="px-5 py-3.5 font-medium text-charcoal-900">
                        {course.title}
                        <span className="block text-xs font-normal text-charcoal-800/70">
                          {course.duration}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-rose-600">
                        {formatHighestFee(
                          course.fee?.annual_fee || course.fee?.tuition_fee
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-charcoal-800/80">
                        {formatHighestFee(course.fee?.semester_fee)}
                      </td>
                      <td className="px-5 py-3.5 text-charcoal-900">
                        {formatHighestFee(course.fee?.total_program_fee)}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-charcoal-800/75">
                        {course.fee?.exam_fee || course.fee?.additional_fees_note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CAMPUS AND FACILITIES */}
      <section id="facilities" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
            Campus Infrastructure
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
            Campus &amp; Verified Student Facilities
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {details.facilities_detail.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-beige-100 bg-ivory-50 p-5"
              >
                <Sparkles className="h-5 w-5 text-rose-500" />
                <h3 className="mt-3 font-serif text-xl font-semibold text-charcoal-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CINEMATIC PHOTO & VIDEO GALLERY */}
      <UniversityMediaGallery
        universityName={college.name}
        photos={localSandipPhotos}
        videos={college.videos ?? []}
      />

      {/* COLLEGE TOUR VIDEO SECTION */}
      <section className="border-b border-beige-100 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
              Campus Video Tour
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
              Experience Sandip University
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-800/80">
              Explore the Nashik campus, academic blocks, and student
              facilities through our curated campus tour videos.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Campus Overview Tour",
                src: "/videos/sandip/campus-tour-1.mp4",
                poster: "/images/sandip/campus-main-building.jpg",
              },
              {
                title: "Academic & Campus Walk",
                src: "/videos/sandip/campus-tour-2.mp4",
                poster: "/images/sandip/campus-aerial-1.jpg",
              },
              {
                title: "Campus Life & Facilities",
                src: "/videos/sandip/campus-tour-3.mp4",
                poster: "/images/sandip/campus-clocktower.jpg",
              },
            ].map((vid) => (
              <div
                key={vid.src}
                className="overflow-hidden rounded-2xl border border-beige-100 bg-ivory-50 shadow-xs"
              >
                <div className="aspect-video w-full bg-charcoal-900">
                  <video
                    src={vid.src}
                    poster={vid.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-4 py-3">
                  <h3 className="font-serif text-lg font-semibold text-charcoal-900">
                    {vid.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOSTEL AND STUDENT LIFE */}
      <section
        id="hostel-life"
        className="border-y border-beige-100 bg-ivory-50 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
            Residential &amp; Campus Life
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
            Hostel, Transport &amp; Student Welfare
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-beige-100 bg-white p-6">
              <Home className="h-5 w-5 text-rose-500" />
              <h3 className="mt-3 font-serif text-2xl font-semibold text-charcoal-900">
                On-Campus Hostel &amp; Fees
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal-800/80">
                {details.hostel_fees_detail}
              </p>
            </div>

            <div className="rounded-2xl border border-beige-100 bg-white p-6">
              <Bus className="h-5 w-5 text-rose-500" />
              <h3 className="mt-3 font-serif text-2xl font-semibold text-charcoal-900">
                Mess &amp; City Bus Transport
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal-800/80">
                {details.mess_transport_detail}
              </p>
            </div>

            <div className="rounded-2xl border border-beige-100 bg-white p-6">
              <ShieldAlert className="h-5 w-5 text-rose-500" />
              <h3 className="mt-3 font-serif text-2xl font-semibold text-charcoal-900">
                Anti-Ragging &amp; Grievance Cell
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal-800/80">
                {details.grievance_antiragging.grm_info}
              </p>
              <p className="mt-3 text-xs font-medium text-charcoal-900">
                {details.grievance_antiragging.helpline}
              </p>
              <p className="mt-1 text-xs text-charcoal-800/75">
                {details.grievance_antiragging.anti_ragging_chair}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PLACEMENTS AND CAREERS */}
      <section
        id="placements"
        className="bg-luxury-charcoal py-16 text-white lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-100">
                Placements &amp; Careers ({details.placements.year})
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
                Career Outcomes &amp; Corporate Recruiters
              </h2>
            </div>
            <p className="text-xs text-white/65">
              {details.placements.source_note}
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <Briefcase className="h-5 w-5 text-rose-500" />
              <p className="mt-3 font-serif text-2xl font-semibold text-white">
                {details.placements.highest_international}
              </p>
              <p className="mt-1 text-xs text-white/70">
                Reported Highest International Package
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <Award className="h-5 w-5 text-rose-500" />
              <p className="mt-3 font-serif text-2xl font-semibold text-white">
                {details.placements.highest_domestic}
              </p>
              <p className="mt-1 text-xs text-white/70">
                Reported Highest Domestic Package
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <GraduationCap className="h-5 w-5 text-rose-500" />
              <p className="mt-3 font-serif text-2xl font-semibold text-white">
                {details.placements.average_package}
              </p>
              <p className="mt-1 text-xs text-white/70">
                Reported Average Package
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <Users className="h-5 w-5 text-rose-500" />
              <p className="mt-3 font-serif text-2xl font-semibold text-white">
                {details.placements.recruiters_count}
              </p>
              <p className="mt-1 text-xs text-white/70">
                Active Corporate Recruiting Network
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-serif text-xl font-semibold text-white">
              Prominent Recruiting Companies
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {RECRUITER_LOGOS.map((company) => (
                <div
                  key={company.name}
                  className="group flex h-24 flex-col items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white px-4 py-3 text-center shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-500/50 hover:shadow-lg"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://logo.clearbit.com/${company.domain}`}
                    alt={`${company.name} logo`}
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallbackUsed) {
                        img.dataset.fallbackUsed = "1";
                        img.src = `https://www.google.com/s2/favicons?domain=${company.domain}&sz=128`;
                      } else {
                        img.style.display = "none";
                      }
                    }}
                    className="h-9 w-auto max-w-[120px] object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="font-nav text-[10px] font-semibold tracking-wide text-charcoal-900">
                    {company.name}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/80">
              100% placement assistance backed by aptitude training, mock
              interviews, corporate internships, industry-certified value-added
              modules, and entrepreneurship cell mentoring.
            </p>
          </div>
        </div>
      </section>

      {/* 9. ADMISSIONS & 14 UNIVERSITY SERVICES INSIDE MYRA */}
      <section id="admissions" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
                2026–27 Admissions
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
                Admission Process &amp; MYRA Assistance
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-800/85">
                {college.admission?.admission_process}
              </p>
              <div className="mt-5 rounded-2xl border border-rose-500/30 bg-ivory-50 p-5 text-xs leading-relaxed text-charcoal-800/85">
                <strong className="text-charcoal-900">
                  Transparency Disclosure:{" "}
                </strong>
                MYRA guides students through eligibility checks, document
                preparation, and formal university application steps. Submitting
                an enquiry on MYRA is a counselling request and not a confirmed
                university seat allotment.
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-5">
                <div className="flex items-center gap-2 text-rose-600">
                  <Calendar className="h-4 w-4" />
                  <h3 className="font-nav text-xs font-semibold uppercase tracking-wider">
                    2026–27 Admission Cycle
                  </h3>
                </div>
                <p className="mt-2 text-sm text-charcoal-900">
                  {college.admission?.important_dates}
                </p>
              </div>
              <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-5">
                <div className="flex items-center gap-2 text-rose-600">
                  <FileCheck2 className="h-4 w-4" />
                  <h3 className="font-nav text-xs font-semibold uppercase tracking-wider">
                    Required Documents Checklist
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-800/85">
                  {college.admission?.required_documents}
                </p>
              </div>
            </div>
          </div>

          {/* 14 University Services Inside MYRA */}
          <div id="myra-services" className="mt-16">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
              Service Transparency Matrix
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
              14 University Services Inside MYRA
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-charcoal-800/75">
              Clear distinction between services provided directly by Sandip
              University, guidance delivered by MYRA, and items requiring final
              university confirmation.
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-beige-100 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-beige-100 bg-ivory-50 font-nav text-[11px] uppercase tracking-wider text-charcoal-900">
                    <tr>
                      <th className="px-4 py-3.5">Service Category</th>
                      <th className="px-4 py-3.5">Provided by University</th>
                      <th className="px-4 py-3.5">MYRA Guidance &amp; Assistance</th>
                      <th className="px-4 py-3.5">Requires University Confirmation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-beige-100">
                    {details.services_matrix.map((row) => (
                      <tr key={row.category} className="hover:bg-ivory-50/50">
                        <td className="px-4 py-3 font-semibold text-charcoal-900">
                          {row.category}
                        </td>
                        <td className="px-4 py-3 text-charcoal-800/85">
                          {row.university_provides}
                        </td>
                        <td className="px-4 py-3 text-rose-600 font-medium">
                          {row.myra_assists}
                        </td>
                        <td className="px-4 py-3 text-charcoal-800/75">
                          {row.requires_confirmation}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQS */}
      <section
        id="faqs"
        className="border-t border-beige-100 bg-ivory-50 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
              Parent &amp; Student Questions
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-8">
            <FaqAccordion
              items={details.faqs.map((faq, idx) => ({
                id: `sandip-faq-${idx}`,
                question: faq.question,
                answer: faq.answer,
              }))}
            />
          </div>
        </div>
      </section>

      {/* 11. MYRA ENQUIRY */}
      <section
        id="myra-enquiry"
        className="border-t border-beige-100 bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <StudentEnquiryForm
            colleges={allColleges}
            lockedCollegeId={college.id}
            defaultSchool={preselectedSchoolName}
            defaultCourseId={preselectedCourseId}
            enquirySource="Sandip University Profile Page"
            heading="Start My Admission Assistance — Sandip University, Nashik"
            description="Submit your enquiry directly to MYRA Educational Services. Our counselling team will verify your eligibility, explain 2026–27 fees, and guide your next steps."
          />
        </div>
      </section>

      {/* DEDICATED SCHOOL DETAIL MODAL */}
      {selectedSchool && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedSchool.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-beige-100 bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-beige-100 pb-4">
              <div>
                <p className="font-nav text-xs font-semibold uppercase tracking-wider text-rose-600">
                  Dedicated Academic School View
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-charcoal-900 sm:text-3xl">
                  {selectedSchool.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSchool(null)}
                aria-label="Close school detail"
                className="rounded-full border border-beige-100 p-2 text-charcoal-800 hover:bg-ivory-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm text-charcoal-800/85">
              <p className="leading-relaxed">{selectedSchool.overview}</p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-ivory-50 p-4">
                  <h4 className="font-nav flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-600">
                    <Layers className="h-3.5 w-3.5" />
                    <span>Departments</span>
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs text-charcoal-900">
                    {selectedSchool.departments.map((d) => (
                      <li key={d}>• {d}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-ivory-50 p-4">
                  <h4 className="font-nav flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-600">
                    <FlaskConical className="h-3.5 w-3.5" />
                    <span>Specialized Laboratories</span>
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs text-charcoal-900">
                    {selectedSchool.laboratories.map((l) => (
                      <li key={l}>• {l}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h4 className="font-nav text-xs font-semibold uppercase tracking-wider text-charcoal-900">
                  Facilities &amp; Leadership
                </h4>
                <p className="mt-1 text-xs">
                  <strong>Leadership:</strong> {selectedSchool.leadership}
                </p>
                <p className="mt-1 text-xs">
                  <strong>Facilities:</strong>{" "}
                  {selectedSchool.facilities.join(" · ")}
                </p>
              </div>

              <div>
                <h4 className="font-nav text-xs font-semibold uppercase tracking-wider text-charcoal-900">
                  Research Activities &amp; Career Scope
                </h4>
                <p className="mt-1 text-xs">
                  <strong>Research:</strong> {selectedSchool.research_activities}
                </p>
                <p className="mt-1 text-xs">
                  <strong>Career Scope:</strong> {selectedSchool.career_scope}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-beige-100 pt-4">
              <button
                type="button"
                onClick={() => {
                  setSchoolFilter(selectedSchool.id);
                  setSelectedSchool(null);
                  document
                    .getElementById("course-explorer")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-nav rounded-full border border-beige-100 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal-900 hover:bg-ivory-50"
              >
                Filter Courses in This School
              </button>
              <button
                type="button"
                onClick={() => jumpToEnquiry(selectedSchool.name)}
                className="font-nav inline-flex items-center gap-2 rounded-full bg-rose-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-rose-600"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Request Counselling for School</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DEDICATED COURSE DETAIL MODAL */}
      {selectedCourse && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCourse.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-beige-100 bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-beige-100 pb-4">
              <div>
                <span className="font-nav rounded-full bg-rose-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-rose-600">
                  {selectedCourse.degree_level} · {selectedCourse.academic_year || "2026–27"}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-charcoal-900">
                  {selectedCourse.title}
                </h3>
                <p className="mt-1 text-xs text-rose-600">
                  {selectedCourse.school_name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close course detail"
                className="rounded-full border border-beige-100 p-2 text-charcoal-800 hover:bg-ivory-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <dl className="mt-5 grid gap-3 text-xs sm:grid-cols-2">
              <div className="rounded-xl bg-ivory-50 p-3.5">
                <dt className="font-semibold text-charcoal-900">Duration</dt>
                <dd className="mt-1 text-charcoal-800/80">
                  {selectedCourse.duration}
                </dd>
              </div>
              <div className="rounded-xl bg-ivory-50 p-3.5">
                <dt className="font-semibold text-charcoal-900">
                  Minimum Marks
                </dt>
                <dd className="mt-1 text-charcoal-800/80">
                  {selectedCourse.minimum_marks || "As per University Norms"}
                </dd>
              </div>
              <div className="rounded-xl bg-ivory-50 p-3.5 sm:col-span-2">
                <dt className="font-semibold text-charcoal-900">
                  Required Subjects &amp; Eligibility
                </dt>
                <dd className="mt-1 text-charcoal-800/80">
                  {selectedCourse.required_subjects || selectedCourse.eligibility}
                </dd>
              </div>
              <div className="rounded-xl bg-ivory-50 p-3.5 sm:col-span-2">
                <dt className="font-semibold text-charcoal-900">
                  Annual &amp; Total Fee
                </dt>
                <dd className="mt-1 font-semibold text-rose-600">
                  Annual:{" "}
                  {formatHighestFee(
                    selectedCourse.fee?.annual_fee ||
                      selectedCourse.fee?.tuition_fee
                  )}{" "}
                  | Total:{" "}
                  {formatHighestFee(selectedCourse.fee?.total_program_fee)}
                </dd>
              </div>
              <div className="rounded-xl bg-ivory-50 p-3.5 sm:col-span-2">
                <dt className="font-semibold text-charcoal-900">
                  Curriculum &amp; Internships
                </dt>
                <dd className="mt-1 text-charcoal-800/80">
                  {selectedCourse.curriculum_highlights}{" "}
                  {selectedCourse.internship_opportunities}
                </dd>
              </div>
              <div className="rounded-xl bg-ivory-50 p-3.5 sm:col-span-2">
                <dt className="font-semibold text-charcoal-900">
                  Career Opportunities &amp; Scholarships
                </dt>
                <dd className="mt-1 text-charcoal-800/80">
                  {selectedCourse.career_opportunities} ·{" "}
                  {selectedCourse.scholarship_options}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex justify-end gap-3 border-t border-beige-100 pt-4">
              <button
                type="button"
                onClick={() =>
                  jumpToEnquiry(
                    selectedCourse.school_name || "",
                    selectedCourse.id
                  )
                }
                className="font-nav inline-flex items-center gap-2 rounded-full bg-rose-500 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-rose-600"
              >
                <span>Start Admission Assistance</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
