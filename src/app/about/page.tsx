import { UserRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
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
  title: "About Us",
  description:
    "Learn about MYRA Educational Services—who we are, our mission, vision, values, commitment to students, and approach to educational excellence.",
};

const LEADERSHIP_TEAM: ReadonlyArray<{
  name: string;
  designation: string;
  initials: string;
  photo?: string;
}> = [
  {
    name: "S. R. Ashok Reddy",
    designation: "Chairman",
    initials: "SR",
    photo: "/images/leadership/ashok-reddy.jpg",
  },
  {
    name: "J. Mounish Reddy",
    designation: "Director",
    initials: "JM",
    photo: "/images/leadership/mounish-reddy.jpg",
  },
  {
    name: "C. Vijayendra",
    designation: "Managing Director",
    initials: "CV",
    photo: "/images/leadership/vijayendra.jpg",
  },
  {
    name: "G. Hareesh Tej",
    designation: "Manager",
    initials: "GH",
    photo: "/images/leadership/hareesh-tej.jpg",
  },
];

export default function AboutPage() {
  const { aboutPage } = siteConfig;

  return (
    <>
      {/* Editorial Hero Header */}
      <section className="bg-luxury-ivory border-b border-beige-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="font-nav inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span>{aboutPage.eyebrow}</span>
            </div>
          </Reveal>
          <TextReveal
            as="h1"
            text={aboutPage.heading}
            className="mt-5 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-charcoal-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          />
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal-800/80 sm:text-xl">
              {aboutPage.intro}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Who We Are */}
      <section id="who-we-are" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Identity"
                title={aboutPage.whoWeAre.title}
              />
              <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                {aboutPage.whoWeAre.paragraphs.map((p, index) => (
                  <Reveal key={index} delay={index * 0.08}>
                    <p>{p}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal className="lg:col-span-6">
              <ParallaxImage
                src="/images/about-mentorship.jpg"
                alt="MYRA educational advisor consulting closely with a student"
                width={900}
                height={675}
                offset={16}
                containerClassName="aspect-[4/3] rounded-3xl shadow-xl ring-1 ring-navy-900/10"
                imageClassName="h-full w-full object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Leadership */}
      <section
        id="our-leadership"
        className="border-t border-slate-200/80 bg-ivory-50 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership"
            title="Our Leadership"
            align="center"
          />

          <StaggerContainer className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP_TEAM.map((leader) => (
              <StaggerItem key={leader.name}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-xl">
                  {/* Portrait */}
                  <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#050C18] via-[#081426] to-[#17263D]">
                    {leader.photo ? (
                      <Image
                        src={leader.photo}
                        alt={`${leader.name} — ${leader.designation}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(198,164,92,0.18),transparent_65%)]"
                        />
                        <div className="relative flex flex-col items-center justify-center">
                          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#C6A45C]/45 bg-[#050C18]/75 text-[#E1C78E] shadow-lg transition-transform duration-300 group-hover:scale-105">
                            <UserRound className="h-9 w-9" aria-hidden="true" />
                          </div>
                          <span className="font-nav mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C6A45C]/80">
                            {leader.initials}
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Name & Designation */}
                  <div className="flex flex-1 flex-col items-center justify-center px-6 py-7 text-center">
                    <h3 className="font-serif text-2xl font-semibold tracking-tight text-navy-900">
                      {leader.name}
                    </h3>
                    <p className="font-nav mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">
                      {leader.designation}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Our Mission & Our Vision */}
      <section
        id="mission-vision"
        className="border-y border-slate-200/80 bg-surface-50 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-royal-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-royal-700" />
                  Purpose
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-navy-900">
                  {aboutPage.mission.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {aboutPage.mission.description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl border border-navy-900/10 bg-navy-900 p-8 text-white shadow-xl sm:p-10">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                  Direction
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-white">
                  {aboutPage.vision.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {aboutPage.vision.description}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section id="our-values" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Principles"
            title={aboutPage.values.title}
            align="center"
          />

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPage.values.items.map((value) => (
              <StaggerItem key={value.title}>
                <div className="h-full rounded-2xl border border-slate-200 bg-surface-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-royal-600/30 hover:bg-white hover:shadow-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <IconResolver name={value.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-navy-900">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Our Approach to Educational Excellence */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Methodology"
            title={aboutPage.approach.title}
            description={aboutPage.approach.description}
            align="center"
          />

          <StaggerContainer className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPage.approach.pillars.map((pillar) => (
              <StaggerItem key={pillar.step}>
                <div className="h-full rounded-2xl border border-slate-200 bg-surface-50 p-8 transition-all duration-300 hover:border-gold-500/40 hover:bg-white hover:shadow-lg">
                  <span className="font-serif text-3xl font-semibold text-gold-600">
                    {pillar.step}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-navy-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Our Events & Activities */}
      <section
        id="events-activities"
        className="border-t border-slate-200/80 bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Events & Activities"
            title="Our Events & Activities"
            description="Connecting students with opportunities through career guidance, educational awareness and professional counselling."
            align="center"
          />

          <Reveal delay={0.1} className="mx-auto mt-12 max-w-5xl">
            <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-ivory-50 shadow-xl ring-1 ring-navy-900/10">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/hero-myra-seminar.jpg"
                  alt="MYRA Educational Services representative addressing students at an educational guidance seminar"
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="border-t border-slate-200/80 bg-white px-6 py-4 text-center text-sm text-slate-600">
                MYRA Educational Services — Career Guidance &amp; Educational
                Opportunities Seminar
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
