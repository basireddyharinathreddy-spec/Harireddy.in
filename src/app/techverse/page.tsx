import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  GraduationCap,
  Layers,
  Laptop,
  MapPin,
  Sparkles,
} from "lucide-react";
import { TechVerseExplorer } from "@/components/techverse/TechVerseExplorer";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  CAREER_LAUNCHPAD_ITEMS,
  FREE_ACCESS_ITEMS,
  FUTURE_PLATFORM_MODULES,
  PAID_PROGRAM_ITEMS,
  TECH_PROGRAMS,
  TECHVERSE_BENEFITS,
  TECHVERSE_BRAND,
} from "@/data/techverse";

export const metadata: Metadata = {
  title: "MYRA TechVerse | 2026 Technology Learning & Career Readiness",
  description:
    "MYRA TechVerse — Learn Today's Technologies. Build Tomorrow's Career. Explore 9 industry-oriented 2026 technology tracks, Career Launchpad, and free training for eligible MYRA students.",
};

export default function TechVersePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-beige-100 bg-ivory-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="font-nav inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                  <span>{TECHVERSE_BRAND.name}</span>
                </div>
                <h1 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-charcoal-900 sm:text-5xl lg:text-6xl">
                  {TECHVERSE_BRAND.heroHeading}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-charcoal-800/80 sm:text-lg">
                  {TECHVERSE_BRAND.heroDescription}
                </p>
                <p className="mt-3 text-sm font-medium text-charcoal-900">
                  {TECHVERSE_BRAND.tagline}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="#programs"
                  className="font-nav group inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all hover:bg-rose-600"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#free-training"
                  className="font-nav inline-flex items-center gap-2 rounded-full border border-charcoal-900/20 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-charcoal-900 transition-all hover:border-rose-500 hover:text-rose-600"
                >
                  <span>Discover Free Training</span>
                </a>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-beige-100 bg-white shadow-xl">
                <Image
                  src={TECHVERSE_BRAND.heroImage}
                  alt={TECHVERSE_BRAND.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Brand Positioning Strip */}
          <Reveal delay={0.16} className="mt-12">
            <div className="rounded-2xl border border-beige-100 bg-white px-6 py-5 shadow-2xs sm:px-8">
              <p className="text-center text-sm leading-relaxed text-charcoal-800/80 sm:text-base">
                <span className="font-semibold text-charcoal-900">
                  MYRA TechVerse
                </span>{" "}
                is the technology education and skill development initiative of{" "}
                <span className="font-semibold text-charcoal-900">
                  MYRA Educational Services
                </span>
                . {TECHVERSE_BRAND.supportingStatement}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Explore Technology Programs (Search, Filter & 9 Tracks) */}
      <section id="programs" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="2026 Technology Tracks"
            title="Explore Technology Programs"
            description="Nine structured, industry-oriented technology tracks with module-wise syllabi, practical labs, and real-world projects."
            align="center"
          />

          <div className="mt-12">
            <TechVerseExplorer programs={TECH_PROGRAMS} />
          </div>
        </div>
      </section>

      {/* Career Launchpad */}
      <section
        id="free-training"
        className="border-y border-beige-100 bg-ivory-50 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <div className="font-nav inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-800">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Career Launchpad &bull; FREE for Eligible MYRA Students</span>
              </div>
              <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-charcoal-900 sm:text-4xl">
                Career Launchpad
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal-800/80">
                Students who join participating colleges through MYRA Educational
                Services receive complimentary access to eligible Career
                Launchpad and foundational readiness programs.
              </p>
            </Reveal>
          </div>

          <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_LAUNCHPAD_ITEMS.map((item) => (
              <StaggerItem key={item.title}>
                <div className="flex h-full flex-col rounded-2xl border border-beige-100 bg-white p-5 shadow-2xs">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <h3 className="font-serif text-base font-semibold text-charcoal-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-800/75">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Free vs Paid Course Classification */}
      <section id="professional-courses" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Program Access"
            title="Free MYRA Student Benefits &amp; Paid Advanced Programs"
            description="Transparent distinction between complimentary foundational training for MYRA-admitted students and paid specialized technology programs."
            align="center"
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Free MYRA Student Access */}
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/40 p-8">
              <span className="font-nav inline-block rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                Free MYRA Student Access
              </span>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal-900">
                Complimentary Foundational Training
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-800/80">
                Students who join participating colleges through MYRA Educational
                Services are eligible for these foundational programs at no
                additional fee:
              </p>
              <ul className="mt-6 space-y-2.5">
                {FREE_ACCESS_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-charcoal-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Paid Advanced Programs */}
            <div className="rounded-3xl border border-beige-100 bg-ivory-50 p-8">
              <span className="font-nav inline-block rounded-full bg-charcoal-900 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                Paid Advanced Programs
              </span>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal-900">
                Specialized Industry Tracks
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-800/80">
                Open to all learners—including students who did not join through
                MYRA—looking for in-depth, project-driven specialization:
              </p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {PAID_PROGRAM_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-charcoal-900"
                  >
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <Link
                  href="/contact?subject=MYRA%20TechVerse%20Professional%20Program%20Enquiry"
                  className="font-nav inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-rose-600"
                >
                  <span>Enquire About Batch Fees &amp; Schedule</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Learning Delivery Modes */}
          <div className="mt-12 rounded-3xl border border-beige-100 bg-ivory-50 p-8">
            <h3 className="font-serif text-xl font-semibold text-charcoal-900">
              Learning Delivery Modes
            </h3>
            <p className="mt-1.5 text-sm text-charcoal-800/75">
              Actual mode availability is confirmed per batch and course track.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Online Training",
                  desc: "Live interactive sessions and guided remote practice.",
                  icon: Laptop,
                },
                {
                  title: "Offline Training",
                  desc: "In-person classroom instruction where scheduled.",
                  icon: GraduationCap,
                },
                {
                  title: "College Campus Training",
                  desc: "On-campus workshops and readiness bootcamps.",
                  icon: MapPin,
                },
              ].map((mode) => (
                <div
                  key={mode.title}
                  className="rounded-2xl border border-beige-100 bg-white p-5"
                >
                  <mode.icon className="h-5 w-5 text-rose-600" />
                  <h4 className="mt-3 font-serif text-base font-semibold text-charcoal-900">
                    {mode.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-charcoal-800/75">
                    {mode.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Student Benefits Section */}
      <section className="border-t border-beige-100 bg-ivory-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Student Benefits"
            title="More Than Learning. A Step Towards Your Career."
            description="Practical technology education paired with structured communication and career readiness."
            align="center"
          />

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TECHVERSE_BENEFITS.map((benefit) => (
              <StaggerItem key={benefit.title}>
                <div className="flex h-full flex-col rounded-2xl border border-beige-100 bg-white p-7 shadow-2xs">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-beige-100 text-rose-600">
                    <Award className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-800/75">
                    {benefit.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Future Learning Platform Architecture (Planned Roadmap) */}
      <section className="border-t border-beige-100 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Platform Roadmap"
            title="Built to Grow With Every Learner"
            description="MYRA TechVerse is architected for upcoming digital learning capabilities as batches and student cohorts expand."
            align="center"
          />

          <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FUTURE_PLATFORM_MODULES.map((mod) => (
              <StaggerItem key={mod.id}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-beige-100 bg-ivory-50 p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Layers className="h-4 w-4 text-charcoal-900" />
                      <span className="rounded-full border border-beige-100 bg-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/70">
                        {mod.status}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-semibold text-charcoal-900">
                      {mod.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal-800/75">
                      {mod.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Closing Call to Action */}
      <section className="border-t border-beige-100 bg-charcoal-900 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Your Future Deserves the Right Skills.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80">
              Start exploring technology programs and take your next step
              towards a more confident future.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#programs"
                className="font-nav inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-charcoal-900 transition-all hover:bg-rose-500 hover:text-white"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact?subject=MYRA%20TechVerse%20Enquiry"
                className="font-nav inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all hover:border-white hover:bg-white/10"
              >
                <span>Enquire Now</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
