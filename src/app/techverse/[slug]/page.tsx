import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  FlaskConical,
  GraduationCap,
  Laptop,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { SyllabusAccordion } from "@/components/techverse/SyllabusAccordion";
import { TECH_PROGRAMS } from "@/data/techverse";

export function generateStaticParams() {
  return TECH_PROGRAMS.map((program) => ({
    slug: program.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = TECH_PROGRAMS.find((p) => p.slug === slug);
  if (!program) {
    return { title: "Program Not Found | MYRA TechVerse" };
  }
  return {
    title: `${program.title} | MYRA TechVerse`,
    description: program.shortDescription,
  };
}

export default async function TechVerseCourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = TECH_PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    notFound();
  }

  const enquiryHref = `/contact?subject=${encodeURIComponent(
    `MYRA TechVerse – Track ${program.trackNumber}: ${program.title}`
  )}`;

  return (
    <>
      {/* Header / Breadcrumb */}
      <section className="border-b border-beige-100 bg-ivory-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/techverse"
            className="font-nav inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-800/75 transition-colors hover:text-rose-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to MYRA TechVerse</span>
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-nav inline-flex items-center rounded-full border border-rose-500/30 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600">
                  Track {program.trackNumber} &bull; {program.level}
                </span>
                <span className="rounded-full border border-beige-100 bg-white px-3 py-1 text-[11px] font-semibold text-charcoal-900">
                  {program.accessType}
                </span>
              </div>

              <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-charcoal-900 sm:text-5xl">
                {program.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-charcoal-800/80 sm:text-lg">
                {program.overview}
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  href={enquiryHref}
                  className="font-nav inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all hover:bg-rose-600"
                >
                  <span>Enrol / Enquire Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-beige-100 bg-white shadow-lg">
                <Image
                  src={program.image}
                  alt={program.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Details & Syllabus */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Main Content */}
            <div className="space-y-12 lg:col-span-8">
              {/* Who Should Learn & Prerequisites */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-6">
                  <div className="flex items-center gap-2 text-charcoal-900">
                    <Users className="h-4 w-4 text-rose-600" />
                    <h2 className="font-serif text-lg font-semibold">
                      Who Should Learn This Course?
                    </h2>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {program.whoShouldLearn.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-charcoal-800/80"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-6">
                  <div className="flex items-center gap-2 text-charcoal-900">
                    <ShieldCheck className="h-4 w-4 text-rose-600" />
                    <h2 className="font-serif text-lg font-semibold">
                      Prerequisites
                    </h2>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {program.prerequisites.map((req) => (
                      <li
                        key={req}
                        className="flex items-start gap-2 text-sm text-charcoal-800/80"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-charcoal-900" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Interactive Expandable Syllabus */}
              <SyllabusAccordion modules={program.modules} />

              {/* Practical Lab Exercises */}
              <div>
                <div className="flex items-center gap-2">
                  <FlaskConical className="h-5 w-5 text-rose-600" />
                  <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                    Practical Lab Exercises
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {program.practicalExercises.map((ex) => (
                    <li
                      key={ex}
                      className="flex items-start gap-2.5 text-sm text-charcoal-800/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Real-World Projects */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                  Real-World Projects
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {program.projects.map((project, idx) => (
                    <div
                      key={project}
                      className="rounded-2xl border border-beige-100 bg-ivory-50 p-5"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                        Project {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-1 font-serif text-lg font-semibold text-charcoal-900">
                        {project}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Learning Outcomes */}
              <div>
                <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                  Learning Outcomes
                </h2>
                <ul className="mt-4 space-y-3">
                  {program.learningOutcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-3 text-sm leading-relaxed text-charcoal-800/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools & Career Opportunities */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-6">
                  <div className="flex items-center gap-2 text-charcoal-900">
                    <Wrench className="h-4 w-4 text-rose-600" />
                    <h2 className="font-serif text-lg font-semibold">
                      Tools &amp; Technologies
                    </h2>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {program.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-beige-100 bg-white px-3 py-1 text-xs font-medium text-charcoal-900"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-6">
                  <div className="flex items-center gap-2 text-charcoal-900">
                    <Briefcase className="h-4 w-4 text-rose-600" />
                    <h2 className="font-serif text-lg font-semibold">
                      Career Opportunities
                    </h2>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {program.careerOpportunities.map((role) => (
                      <li
                        key={role}
                        className="flex items-start gap-2 text-sm text-charcoal-800/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar Summary */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-3xl border border-beige-100 bg-ivory-50 p-7">
                <h2 className="font-serif text-xl font-semibold text-charcoal-900">
                  Program Information
                </h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal-800/60">
                        Course Level
                      </dt>
                      <dd className="mt-0.5 font-medium text-charcoal-900">
                        {program.level}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal-800/60">
                        Duration
                      </dt>
                      <dd className="mt-0.5 font-medium text-charcoal-900">
                        {program.duration}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Laptop className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal-800/60">
                        Training Mode
                      </dt>
                      <dd className="mt-0.5 font-medium text-charcoal-900">
                        {program.trainingMode}
                      </dd>
                    </div>
                  </div>
                  <div className="border-t border-beige-100 pt-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal-800/60">
                      Course Access &amp; Fee
                    </dt>
                    <dd className="mt-0.5 font-medium text-charcoal-900">
                      {program.accessType}
                    </dd>
                    <dd className="mt-1 text-xs text-charcoal-800/75">
                      {program.feeStatus}
                    </dd>
                  </div>
                </dl>

                <Link
                  href={enquiryHref}
                  className="font-nav mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all hover:bg-rose-600"
                >
                  <span>Enquire for This Course</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
