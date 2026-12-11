import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
  Layers,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StudentEnquiryForm } from "@/components/enquiries/StudentEnquiryForm";
import { getPublishedCollegeBySlug, getPublishedColleges } from "@/lib/db";
import { formatHighestFee } from "@/lib/feeFormatter";

export const dynamic = "force-dynamic";

interface SchoolPageProps {
  params: Promise<{ slug: string; schoolId: string }>;
}

export async function generateMetadata({
  params,
}: SchoolPageProps): Promise<Metadata> {
  const { slug, schoolId } = await params;
  const college = await getPublishedCollegeBySlug(slug);
  const school = college?.university_details?.schools.find(
    (s) => s.id === schoolId
  );
  if (!college || !school) return { title: "School Not Found" };
  return {
    title: `${school.name} | ${college.name}`,
    description: school.overview,
  };
}

export default async function SchoolDetailPage({ params }: SchoolPageProps) {
  const { slug, schoolId } = await params;
  const [college, allColleges] = await Promise.all([
    getPublishedCollegeBySlug(slug),
    getPublishedColleges(),
  ]);

  const school = college?.university_details?.schools.find(
    (s) => s.id === schoolId
  );

  if (!college || !school) {
    notFound();
  }

  const isJoy = college.id === "col-02";
  const schoolCourses = college.courses.filter((c) => c.school_id === school.id);
  const feeFallback = isJoy ? "Contact for Fee Details" : "Fee Details Awaited";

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
          <Link
            href={`/colleges/${college.slug}#schools`}
            className={`font-nav inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${
              isJoy
                ? "text-neutral-600 hover:text-neutral-950"
                : "text-rose-300 hover:text-white"
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {college.name} Schools</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span
              className={`font-nav rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                isJoy
                  ? "border-neutral-300 bg-neutral-100 text-neutral-900"
                  : "border-rose-500/40 bg-rose-500/15 text-rose-100"
              }`}
            >
              {school.short_name} · {college.name}
            </span>
            <span
              className={`font-nav rounded-full border px-3 py-1 text-[11px] ${
                isJoy
                  ? "border-neutral-200 bg-white text-neutral-700"
                  : "border-white/15 bg-white/5 text-white/90"
              }`}
            >
              {schoolCourses.length} Verified Programmes
            </span>
          </div>

          <h1
            className={`mt-4 font-serif text-3xl font-semibold sm:text-5xl ${
              isJoy ? "text-neutral-950" : "text-white"
            }`}
          >
            {school.name}
          </h1>
          <p
            className={`mt-4 max-w-3xl text-sm leading-relaxed sm:text-base ${
              isJoy ? "text-neutral-600" : "text-white/80"
            }`}
          >
            {school.overview}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-3xl border border-beige-100 bg-ivory-50 p-6">
              <Building2 className="h-5 w-5 text-rose-500" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-charcoal-900">
                Departments &amp; Leadership
              </h2>
              <p className="mt-2 text-xs font-medium text-charcoal-800/80">
                {school.leadership}
              </p>
              <ul className="mt-4 space-y-2 text-xs text-charcoal-800/85">
                {school.departments.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-beige-100 bg-ivory-50 p-6">
              <FlaskConical className="h-5 w-5 text-rose-500" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-charcoal-900">
                Laboratories &amp; Studios
              </h2>
              <ul className="mt-4 space-y-2 text-xs text-charcoal-800/85">
                {school.laboratories.map((lab) => (
                  <li key={lab} className="flex items-start gap-2">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                    <span>{lab}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-beige-100 bg-ivory-50 p-6">
              <GraduationCap className="h-5 w-5 text-rose-500" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-charcoal-900">
                Research &amp; Career Scope
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-charcoal-800/80">
                <strong>Research:</strong> {school.research_activities}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-charcoal-800/80">
                <strong>Career Pathways:</strong> {school.career_scope}
              </p>
            </div>
          </div>

          {/* Programmes Offered in this School */}
          <div className="mt-14">
            <div className="flex items-center gap-2 text-rose-600">
              <Layers className="h-4 w-4" />
              <span className="font-nav text-xs font-semibold uppercase tracking-wider">
                Programmes Offered
              </span>
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
              Courses under {school.name}
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {schoolCourses.map((course) => (
                <div
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-beige-100 bg-white p-5 shadow-xs transition-all hover:border-rose-500/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-nav rounded-full bg-ivory-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rose-600">
                        {course.degree_level}
                      </span>
                      <span className="text-[11px] text-charcoal-800/65">
                        {course.duration}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-semibold text-charcoal-900">
                      {course.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-charcoal-800/75">
                      {course.specialization}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-beige-100 pt-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[11px] text-charcoal-800/65">
                        Annual Tuition Fee
                      </span>
                      <span className="font-serif text-lg font-semibold text-charcoal-900">
                        {formatHighestFee(course.fee?.tuition_fee, feeFallback)}
                      </span>
                    </div>
                    <Link
                      href={`/colleges/${college.slug}/courses/${course.id}`}
                      className="font-nav mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-600 hover:text-charcoal-900"
                    >
                      <span>View Full Course Page</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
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
            defaultSchool={school.name}
            enquirySource={
              isJoy ? "JOY University School Page" : "MYRA School Page"
            }
            heading={
              isJoy
                ? `Enquire for ${school.name}`
                : `Enquire for ${school.name}`
            }
            description={
              isJoy
                ? "Submit your academic details for verified programme, fee, and scholarship information."
                : "Connect with MYRA Educational Services for eligibility and admission guidance."
            }
          />
        </div>
      </section>
    </>
  );
}
