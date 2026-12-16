import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner } from "@/components/sections/CtaBanner";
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
  title: "Our Approach",
  description:
    "Discover MYRA Educational Services' structured, student-centered approach to educational guidance and opportunities.",
};

export default function OurApproachPage() {
  const { ourApproachPage, home } = siteConfig;

  return (
    <>
      {/* Editorial Header */}
      <section className="bg-luxury-ivory border-b border-beige-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="font-nav inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span>{ourApproachPage.eyebrow}</span>
            </div>
          </Reveal>
          <TextReveal
            as="h1"
            text={ourApproachPage.heading}
            className="mt-5 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-charcoal-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          />
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl whitespace-pre-line text-base leading-relaxed text-charcoal-800/80 sm:text-xl">
              {ourApproachPage.subheading}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Core Principles */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Philosophy"
                title="Calm, Structured, Student-First"
                description="Every section here is editable so MYRA Educational Services can present its confirmed consultation methodology and standards."
              />
              <Reveal delay={0.1} className="mt-8">
                <Link
                  href="/contact"
                  className="font-nav group inline-flex items-center gap-2.5 rounded-full bg-charcoal-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all hover:bg-rose-600"
                >
                  <span>Connect With Us</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </div>

            <Reveal className="lg:col-span-6">
              <ParallaxImage
                src={ourApproachPage.image}
                alt={ourApproachPage.imageAlt}
                width={900}
                height={675}
                offset={16}
                containerClassName="aspect-[4/3] rounded-3xl shadow-xl ring-1 ring-charcoal-900/10"
                imageClassName="h-full w-full object-cover"
              />
            </Reveal>
          </div>

          <StaggerContainer className="mt-16 grid gap-8 lg:grid-cols-3">
            {ourApproachPage.principles.map((principle) => (
              <StaggerItem key={principle.id}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-beige-100 bg-ivory-50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-rose-500/45 hover:bg-white hover:shadow-xl">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-beige-100 text-rose-600">
                      <IconResolver name={principle.icon} className="h-5 w-5" />
                    </div>
                    <h2 className="mt-6 font-serif text-2xl font-semibold text-charcoal-900">
                      {principle.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal-800/75 sm:text-base">
                      {principle.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-beige-100 pt-5">
                    {principle.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-charcoal-800/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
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

      {/* 4-Step Process */}
      <section className="border-t border-beige-100 bg-ivory-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Consultation Journey"
            title={home.process.heading}
            description={home.process.subheading}
            align="center"
          />

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {home.process.steps.map((step) => (
              <StaggerItem key={step.step}>
                <div className="flex h-full flex-col rounded-2xl border border-beige-100 bg-white p-7 shadow-2xs">
                  <span className="font-serif text-3xl font-semibold text-rose-600">
                    {step.step}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal-900">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-800/75">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
