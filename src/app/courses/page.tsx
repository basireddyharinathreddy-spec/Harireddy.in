import type { Metadata } from "next";
import { CourseFinder } from "@/components/courses/CourseFinder";
import { Reveal, TextReveal } from "@/components/ui/MotionPrimitives";
import { getPublishedColleges } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Find Courses",
  description:
    "Search and filter courses by degree level and specialization across published college profiles on MYRA Educational Services.",
};

export default async function CoursesPage() {
  const colleges = await getPublishedColleges();

  return (
    <>
      <section className="border-b border-[#C6A45C]/25 bg-gradient-to-br from-[#050C18] via-[#081426] to-[#17263D] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="font-nav inline-flex items-center gap-2 rounded-full border border-[#C6A45C]/40 bg-[#050C18]/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E1C78E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6A45C]" />
              <span>Course Discovery</span>
            </div>
          </Reveal>
          <TextReveal
            as="h1"
            text="Find Courses"
            className="mt-5 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl"
          />
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E5E7EB]/80 sm:text-lg">
              Explore courses offered independently by each institution, along
              with eligibility, duration, and verified fee disclosures.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory-50/60 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CourseFinder colleges={colleges} />
        </div>
      </section>
    </>
  );
}
