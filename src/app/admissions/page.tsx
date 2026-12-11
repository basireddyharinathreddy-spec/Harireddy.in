import { ArrowRight, Calendar, FileText, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reveal, TextReveal } from "@/components/ui/MotionPrimitives";
import { getPublishedColleges } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "View admission procedures, important dates, eligibility criteria, required documents, and current admission announcements across colleges on MYRA.",
};

export default async function AdmissionsPage() {
  const colleges = await getPublishedColleges();
  const todayIso = new Date().toISOString().slice(0, 10);

  const activeAdmissions = colleges.filter((col) => {
    const exp = col.admission?.announcement_expires_at;
    return !exp || exp >= todayIso;
  });

  return (
    <>
      <section className="bg-luxury-ivory border-b border-beige-100 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="font-nav inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span>Admissions Hub</span>
            </div>
          </Reveal>
          <TextReveal
            as="h1"
            text="Admissions Information & Updates"
            className="mt-5 font-serif text-4xl font-semibold tracking-tight text-charcoal-900 sm:text-5xl"
          />
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal-800/80 sm:text-lg">
              Current admission procedures, important dates, required documents,
              and verified announcements. Expired announcements are
              automatically hidden.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory-50/60 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {activeAdmissions.map((college) => (
            <article
              key={college.id}
              className="rounded-3xl border border-beige-100 bg-white p-7 shadow-2xs sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-beige-100 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-nav inline-flex items-center gap-1 rounded-full bg-ivory-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-rose-600 ring-1 ring-beige-100">
                      <ShieldCheck className="h-3 w-3" />
                      {college.admission?.verification_status ||
                        "Awaiting Verification"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-charcoal-800/70">
                      <Calendar className="h-3.5 w-3.5 text-rose-500" />
                      Last Updated:{" "}
                      {college.admission?.last_updated_date || "—"}
                    </span>
                  </div>
                  <h2 className="mt-3 font-serif text-2xl font-semibold text-charcoal-900 sm:text-3xl">
                    {college.name}
                  </h2>
                  {college.admission?.announcement_title && (
                    <p className="mt-1 text-sm font-medium text-rose-600">
                      {college.admission.announcement_title}
                    </p>
                  )}
                </div>

                <Link
                  href={`/colleges/${college.slug}#admissions`}
                  className="font-nav inline-flex items-center gap-1.5 rounded-full bg-charcoal-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white hover:bg-rose-600"
                >
                  <span>Full College Profile</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {college.admission?.announcement_body && (
                <p className="mt-5 text-sm leading-relaxed text-charcoal-800/80">
                  {college.admission.announcement_body}
                </p>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-4">
                  <h3 className="font-nav text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                    Admission Procedure
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                    {college.admission?.admission_process ||
                      "Awaiting Verification"}
                  </p>
                </div>

                <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-4">
                  <h3 className="font-nav text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                    Important Dates
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                    {college.admission?.important_dates ||
                      "Awaiting Verification"}
                  </p>
                </div>

                <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-4">
                  <h3 className="font-nav inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                    <FileText className="h-3 w-3" />
                    Required Documents
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                    {college.admission?.required_documents ||
                      "Awaiting Verification"}
                  </p>
                </div>

                <div className="rounded-2xl border border-beige-100 bg-ivory-50 p-4">
                  <h3 className="font-nav text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                    Application Info
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-800/80">
                    {college.admission?.application_info ||
                      "Awaiting Verification"}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
