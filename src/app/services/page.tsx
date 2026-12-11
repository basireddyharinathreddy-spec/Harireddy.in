import { SlidersHorizontal } from "lucide-react";
import type { Metadata } from "next";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ServicesCatalog } from "@/components/services/ServicesCatalog";
import { Reveal, TextReveal } from "@/components/ui/MotionPrimitives";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore MYRA Educational Services' customizable educational guidance, academic pathway planning, and student support offerings.",
};

export default function ServicesPage() {
  const { servicesPage } = siteConfig;

  return (
    <>
      <section className="bg-luxury-ivory border-b border-beige-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="font-nav inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span>{servicesPage.eyebrow}</span>
            </div>
          </Reveal>
          <TextReveal
            as="h1"
            text={servicesPage.heading}
            className="mt-5 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-charcoal-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          />
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal-800/80 sm:text-xl">
              {servicesPage.subheading}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 flex items-start gap-3 rounded-2xl border border-royal-600/15 bg-white p-4 text-sm text-slate-600 shadow-2xs">
            <SlidersHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-royal-700" />
            <p>
              Every service card below is centrally managed in{" "}
              <code className="rounded bg-surface-100 px-1.5 py-0.5 text-xs font-medium text-navy-900">
                src/data/siteConfig.ts
              </code>{" "}
              so MYRA Educational Services can customize titles, descriptions,
              and confirmed benefits without touching layout code.
            </p>
          </Reveal>

          <ServicesCatalog services={servicesPage.services} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
