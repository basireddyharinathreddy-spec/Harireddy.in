import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  FlaskConical,
  GraduationCap,
  Layers,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StudentEnquiryForm } from "@/components/enquiries/StudentEnquiryForm";
import { getPublishedCollegeBySlug, getPublishedColleges } from "@/lib/db";
import { formatHighestFee } from "@/lib/feeFormatter";

export const dynamic = "force-dynamic";

interface CourseDetailPageProps {
  params: Promise<{ slug: string; courseId: string }>;
}

export async function generateMetadata({
  params,
}: CourseDetailPageProps): Promise<Metadata> {
  const { slug, courseId } = await params;
  const college = await getPublishedCollegeBySlug(slug);
  const course = college?.courses.find((c) => c.id === courseId);
  if (!college || !course) return { title: "Course Not Found" };
  return {
    title: `${course.title} | ${college.name}`,
    description: `${course.title} (${course.degree_level}, ${course.duration}) at ${college.name}.`,
  };
}

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const { slug, courseId } = await params;
  const [college, allColleges] = await Promise.all([
    getPublishedCollegeBySlug(slug),
    getPublishedColleges(),
  ]);

  const course = college?.courses.find((c) => c.id === courseId);
  if (!college || !course) {
    notFound();
  }

  const isJoy = college.id === "col-02";
  const school = college.university_details?.schools.find(
    (s) => s.id === course.school_id
  );
  const feeFallback = isJoy ? "Contact for Fee Details" : "Fee Details Awaited";
  const displayFee = formatHighestFee(course.fee?.tuition_fee, feeFallback);

  return (
    <>
      <section
        className={
          isJoy
            ? "border-b border-neutral-200 bg-white py-14 text-neutral-950 lg:py-20"
            : "bg-luxury-charcoal border-b border-white/10 py-14 text-white lg:py-20"
        }
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link
              href={`/colleges/${college.slug}#course-explorer`}
              className={`font-nav inline-flex items-center gap-2 font-semibold uppercase tracking-wider ${
                isJoy
                  ? "text-neutral-600 hover:text-neutral-950"
                  : "text-rose-300 hover:text-white"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to {college.name}</span>
            </Link>
            {school && (
              <Link
                href={`/colleges/${college.slug}/schools/${school.id}`}
                className={`font-nav rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                  isJoy
                    ? "border-neutral-300 bg-neutral-100 text-neutral-900 hover:bg-neutral-200"
                    : "border-white/20 bg-white/5 text-white/85 hover:border-rose-400"
                }`}
              >
                {school.name}
              </Link>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span
              className={`font-nav inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                isJoy
                  ? "border-neutral-300 bg-neutral-100 text-neutral-900"
                  : "border-rose-500/40 bg-rose-500/15 text-rose-100"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {course.degree_level}
            </span>
            <span
              className={`font-nav inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] ${
                isJoy
                  ? "border-neutral-200 bg-white text-neutral-700"
                  : "border-white/15 bg-white/5 text-white/90"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {course.duration}
            </span>
          </div>

          <h1
            className={`mt-4 font-serif text-3xl font-semibold sm:text-5xl ${
              isJoy ? "text-neutral-950" : "text-white"
            }`}
          >
            {course.title}
          </h1>
          <p
            className={`mt-3 text-sm ${
              isJoy ? "text-neutral-600" : "text-rose-100/90"
            }`}
          >
            Specialisation: {course.specialization}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Main Details */}
            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-3xl border border-beige-100 bg-ivory-50 p-6">
                <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-charcoal-900">
                  <GraduationCap className="h-5 w-5 text-rose-500" />
                  <span>Eligibility &amp; Academic Requirements</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-800/85">
                  {course.eligibility}
                </p>
              </div>

              <div className="rounded-3xl border border-beige-100 bg-white p-6">
                <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-charcoal-900">
                  <BookOpen className="h-5 w-5 text-rose-500" />
                  <span>Curriculum &amp; Core Subjects</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-800/85">
                  {course.curriculum_highlights || course.required_subjects}
                </p>
              </div>

              {school && (
                <div className="rounded-3xl border border-beige-100 bg-ivory-50 p-6">
                  <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-charcoal-900">
                    <FlaskConical className="h-5 w-5 text-rose-500" />
                    <span>Laboratories &amp; Practical Learning</span>
                  </h2>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {school.laboratories.map((lab) => (
                      <li
                        key={lab}
                        className="flex items-start gap-2 text-xs text-charcoal-800/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                        <span>{lab}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-3xl border border-beige-100 bg-white p-6">
                  <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-charcoal-900">
                    <Layers className="h-5 w-5 text-rose-500" />
                    <span>Internship Opportunities</span>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                    {course.internship_opportunities ||
                      "Structured industry and practical internship training integrated into the curriculum."}
                  </p>
                </div>
                <div className="rounded-3xl border border-beige-100 bg-white p-6">
                  <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-charcoal-900">
                    <Briefcase className="h-5 w-5 text-rose-500" />
                    <span>Career Opportunities</span>
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                    {course.career_opportunities ||
                      "Graduates are prepared for industry, research, and higher-study pathways."}
                  </p>
                </div>
              </div>
            </div>

            {/* Fee & Admission Sidebar */}
            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-rose-500/30 bg-ivory-50 p-6">
                <p className="font-nav text-xs font-semibold uppercase tracking-wider text-rose-600">
                  Published Tuition Fee ({course.academic_year || "2026–27"})
                </p>
                <p className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
                  {displayFee}
                </p>
                <p className="mt-1 text-xs font-medium text-charcoal-800/70">
                  {course.fee?.fee_period || "Per Year"}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-charcoal-800/75">
                  {course.fee?.additional_fees_note ||
                    "Hostel, mess, and transportation charges are separate from tuition."}
                </p>
                <a
                  href="#course-enquiry"
                  className={`font-nav mt-5 block w-full rounded-full py-3 text-center text-xs font-semibold uppercase tracking-wider text-white transition-colors ${
                    isJoy
                      ? "bg-neutral-950 hover:bg-neutral-800"
                      : "bg-rose-500 hover:bg-rose-600"
                  }`}
                >
                  {isJoy ? "Apply / Enquire Now" : "Apply / Enquire via MYRA"}
                </a>
              </div>

              {college.admission && (
                <div className="rounded-3xl border border-beige-100 bg-white p-6">
                  <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                    Admission Process
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                    {college.admission.admission_process}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        id="course-enquiry"
        className={
          isJoy
            ? "border-t border-neutral-200 bg-neutral-50 py-14 lg:py-18"
            : "border-t border-beige-100 bg-ivory-50 py-14 lg:py-18"
        }
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <StudentEnquiryForm
            colleges={allColleges}
            lockedCollegeId={college.id}
            defaultSchool={course.school_name || ""}
            defaultCourseId={course.id}
            enquirySource={
              isJoy ? "JOY University Course Page" : "MYRA Course Page"
            }
            heading={`Enquire for ${course.title}`}
            description={
              isJoy
                ? `Submit your academic details for ${college.name} admissions and fee information.`
                : `Pre-filled for ${college.name} — handled directly by MYRA counsellors.`
            }
          />
        </div>
      </section>
    </>
  );
}
