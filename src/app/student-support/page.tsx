import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqAccordion } from "@/components/support/FaqAccordion";
import { IconResolver } from "@/components/ui/IconResolver";
import {
  ParallaxImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Student Support",
  description:
    "Discover MYRA Educational Services' student guidance, educational resources, personalized support, and frequently asked questions.",
};

export default function StudentSupportPage() {
  const { studentSupportPage } = siteConfig;

  return (
    <>
      {/* Hero */}
      <section className="bg-luxury-ivory border-b border-beige-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="font-nav inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span>{studentSupportPage.eyebrow}</span>
            </div>
          </Reveal>
          <TextReveal
            as="h1"
            text={studentSupportPage.heading}
            className="mt-5 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-charcoal-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          />
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal-800/80 sm:text-xl">
              {studentSupportPage.subheading}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Support Pillars */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Dedicated Care"
                title="Guidance Built Around Student Clarity"
                description="Whether you are exploring initial academic directions or organizing next steps, our support pillars keep your journey structured and stress-free."
              />
              <Reveal delay={0.1} className="mt-8">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-royal-700"
                >
                  <span>Request Personalized Support</span>
                  <ArrowRight className="h-4 w-4 text-gold-400 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </div>

            <Reveal className="lg:col-span-6">
              <ParallaxImage
                src={studentSupportPage.image}
                alt={studentSupportPage.imageAlt}
                width={1024}
                height={576}
                offset={16}
                containerClassName="aspect-[16/10] rounded-3xl shadow-xl ring-1 ring-navy-900/10"
                imageClassName="h-full w-full object-cover"
              />
            </Reveal>
          </div>

          <StaggerContainer className="mt-16 grid gap-8 lg:grid-cols-3">
            {studentSupportPage.pillars.map((pillar) => (
              <StaggerItem key={pillar.id}>
                <article
                  id={pillar.id}
                  className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-surface-50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-royal-600/30 hover:bg-white hover:shadow-xl"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                      <IconResolver name={pillar.icon} className="h-5 w-5" />
                    </div>
                    <h2 className="mt-6 font-serif text-2xl font-semibold text-navy-900">
                      {pillar.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-200/80 pt-5">
                    {pillar.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal-700" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section
        id="faq"
        className="border-t border-slate-200/80 bg-surface-100/70 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Answers"
            title="Frequently Asked Questions"
            description="Helpful answers to common questions about starting your educational consultation with MYRA."
            align="center"
          />

          <Reveal className="mt-12">
            <FaqAccordion items={studentSupportPage.faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
