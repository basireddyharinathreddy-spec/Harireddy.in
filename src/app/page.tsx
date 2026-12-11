import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  GraduationCap,
  HeartHandshake,
  Scale,
  Sparkles,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { StudentEnquiryForm } from "@/components/enquiries/StudentEnquiryForm";
import { HeroSection } from "@/components/home/HeroSection";
import { IconResolver } from "@/components/ui/IconResolver";
import {
  ParallaxImage,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/siteConfig";
import { getPublishedColleges } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: siteConfig.seo.defaultTitle,
  description: siteConfig.seo.defaultDescription,
};

const MYRA_TRUST_PILLARS = [
  "Verified institutional profiles",
  "Clear course & eligibility details",
  "Transparent fee presentation",
  "Dedicated parent & student counselling",
];

const WHY_CHOOSE_MYRA = [
  {
    title: "Student-Focused Guidance",
    description:
      "Recommendations grounded in each student's academic strengths, aspirations, and career direction.",
    icon: "graduationCap" as const,
  },
  {
    title: "College Discovery Assistance",
    description:
      "Structured institutional profiles featuring verified campus facilities, accreditation, and locations.",
    icon: "compass" as const,
  },
  {
    title: "Course Information",
    description:
      "Clear breakdown of programmes, specialisations, eligibility criteria, and course durations.",
    icon: "bookOpen" as const,
  },
  {
    title: "Admission Guidance",
    description:
      "Up-to-date admission procedures, key dates, and required documentation without confusion.",
    icon: "fileCheck" as const,
  },
  {
    title: "Parent & Student Support",
    description:
      "Transparent fee disclosures and side-by-side college comparisons built for family peace of mind.",
    icon: "users" as const,
  },
  {
    title: "Personalised Counselling",
    description:
      "Direct one-on-one support from MYRA counsellors who track and assist every student enquiry.",
    icon: "heartHandshake" as const,
  },
];

const HOW_MYRA_WORKS = [
  {
    step: "01",
    title: "Explore Colleges",
    description:
      "Browse independent university and college profiles with verified campus visuals and facilities.",
    href: "/colleges",
    icon: Compass,
  },
  {
    step: "02",
    title: "Discover Suitable Courses",
    description:
      "Filter degree programmes and specialisations aligned with your academic background and goals.",
    href: "/courses",
    icon: BookOpen,
  },
  {
    step: "03",
    title: "Compare Opportunities",
    description:
      "Evaluate up to three institutions side by side across eligibility, fees, hostels, and accreditation.",
    href: "/compare",
    icon: Scale,
  },
  {
    step: "04",
    title: "Connect with MYRA",
    description:
      "Submit an enquiry or speak directly with our counsellors for transparent admission support.",
    href: "#enquiry",
    icon: HeartHandshake,
  },
];

export default async function HomePage() {
  const colleges = await getPublishedColleges();

  // Keep the 5 active verified colleges in their exact configured order
  const activeColleges = colleges.filter(
    (c) => c.verification_status !== "Awaiting Verification"
  );

  // Derive real locations and courses for Hero Search from active colleges
  const heroLocations = Array.from(
    new Set(activeColleges.map((c) => c.location))
  ).sort();

  const heroCourses = Array.from(
    new Set(activeColleges.flatMap((c) => c.courses.map((cr) => cr.title)))
  ).sort();

  // Derive real course categories from active colleges without inventing courses
  const courseCategoryMap = new Map<
    string,
    { title: string; collegesCount: number; specializations: string[]; query: string }
  >();

  for (const college of activeColleges) {
    for (const course of college.courses) {
      const normalizedTitle = course.title.trim();
      const key = normalizedTitle.toLowerCase().startsWith("b.tech")
        ? "B.Tech Engineering"
        : normalizedTitle.toLowerCase().startsWith("bca") ||
            normalizedTitle.toLowerCase().startsWith("b.c.a")
          ? "BCA Computer Applications"
          : normalizedTitle;

      const existing = courseCategoryMap.get(key);
      if (existing) {
        if (!existing.specializations.includes(course.specialization)) {
          existing.specializations.push(course.specialization);
        }
      } else {
        courseCategoryMap.set(key, {
          title: key,
          collegesCount: 0,
          specializations: [course.specialization],
          query:
            key === "B.Tech Engineering"
              ? "B.Tech"
              : key === "BCA Computer Applications"
                ? "BCA"
                : normalizedTitle,
        });
      }
    }
  }

  for (const [, entry] of courseCategoryMap) {
    entry.collegesCount = activeColleges.filter((c) =>
      c.courses.some((cr) =>
        cr.title.toLowerCase().includes(entry.query.toLowerCase())
      )
    ).length;
  }

  const courseCategories = Array.from(courseCategoryMap.values()).slice(0, 6);

  return (
    <>
      {/* 1. CINEMATIC HERO SECTION */}
      <HeroSection locations={heroLocations} courses={heroCourses} />

      {/* 2. TRUST & MYRA INTRODUCTION */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <ParallaxImage
                src="/images/about-mentorship.jpg"
                alt="Parent and student educational counselling session with MYRA advisor"
                width={900}
                height={675}
                offset={14}
                containerClassName="aspect-[4/3] rounded-3xl shadow-xl ring-1 ring-charcoal-900/10"
                imageClassName="h-full w-full object-cover"
              />
            </Reveal>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="About MYRA Educational Services"
                title="Guidance Built on Clarity, Integrity & Trust."
                description="Choosing the right university or college is one of the most consequential decisions a family makes. MYRA Educational Services brings together verified institutional records, clear course structures, and dedicated counsellor support so parents and students can decide with confidence."
              />

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {MYRA_TRUST_PILLARS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-beige-100 bg-ivory-50 px-4 py-3 text-sm font-medium text-charcoal-900"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-rose-500"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Reveal delay={0.12} className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="font-nav inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-rose-600"
                >
                  <span>Discover Our Mission</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/our-approach"
                  className="font-nav inline-flex items-center gap-2 rounded-full border border-beige-100 bg-ivory-50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-charcoal-900 transition-colors hover:border-rose-500"
                >
                  <span>Our Approach</span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPLORE COURSES */}
      <section className="border-t border-beige-100 bg-ivory-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Academic Pathways"
              title="Explore Courses & Specialisations"
              description="Browse verified degree programmes and specialisations offered across our partner universities."
            />
            <Reveal>
              <Link
                href="/courses"
                className="font-nav group inline-flex shrink-0 items-center gap-2 rounded-full border border-rose-500/40 bg-ivory-50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-charcoal-900 transition-all hover:border-rose-500 hover:bg-rose-500 hover:text-white"
              >
                <span>Open Course Finder</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courseCategories.map((cat) => (
              <StaggerItem key={cat.title}>
                <Link
                  href={`/colleges?course=${encodeURIComponent(cat.query)}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-beige-100 bg-ivory-50/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-rose-500/50 hover:bg-white hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-rose-600 ring-1 ring-beige-100 transition-colors group-hover:bg-rose-500 group-hover:text-white">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-nav rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-charcoal-800 ring-1 ring-beige-100">
                        {cat.collegesCount}{" "}
                        {cat.collegesCount === 1 ? "Institution" : "Institutions"}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-semibold text-charcoal-900">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-charcoal-800/75">
                      {cat.specializations.slice(0, 3).join(" • ")}
                      {cat.specializations.length > 3
                        ? ` +${cat.specializations.length - 3} more`
                        : ""}
                    </p>
                  </div>

                  <span className="font-nav mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-rose-600">
                    <span>Explore Programme</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 5. WHY CHOOSE MYRA? */}
      <section className="bg-luxury-charcoal py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose MYRA"
            title="Clarity & Credibility at Every Step"
            description="We focus on honest, structured guidance for students and families—never exaggerated promises or unverified claims."
            theme="dark"
          />

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_MYRA.map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-rose-500/50">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/20 text-rose-100">
                    <IconResolver name={item.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 6. HOW MYRA WORKS */}
      <section className="border-b border-beige-100 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Your Journey"
            title="How MYRA Works"
            description="Four clear steps to move from uncertainty to a confident college decision."
            align="center"
          />

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_MYRA_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.step}>
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-beige-100 bg-ivory-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-rose-500/50 hover:bg-white hover:shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-3xl font-semibold text-rose-500">
                          {item.step}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-charcoal-900 ring-1 ring-beige-100 transition-colors group-hover:bg-charcoal-900 group-hover:text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>
                      <h3 className="mt-5 font-serif text-2xl font-semibold text-charcoal-900">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-charcoal-800/75">
                        {item.description}
                      </p>
                    </div>
                    <span className="font-nav mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-rose-600">
                      <span>Continue</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. STUDENT & PARENT EXPERIENCE */}
      <section className="bg-ivory-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="For Students & Parents"
                title="A Decision Worth Making With Care."
                description="Higher education shapes a student's confidence, skills, and worldview. Parents deserve transparent fee and facility information; students deserve clear answers about eligibility, campus life, and academic fit."
              />
              <div className="mt-8 space-y-4">
                <div className="rounded-2xl border border-beige-100 bg-white p-5">
                  <div className="flex items-center gap-2.5 text-rose-600">
                    <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                      Reassurance for Parents
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-800/75">
                    Review campus hostels, transport connectivity, safety,
                    accreditation, and verified tuition disclosures in one
                    place.
                  </p>
                </div>
                <div className="rounded-2xl border border-beige-100 bg-white p-5">
                  <div className="flex items-center gap-2.5 text-rose-600">
                    <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                      Direction for Students
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-800/75">
                    Compare universities side by side, explore authentic campus
                    galleries, and ask questions directly before committing.
                  </p>
                </div>
              </div>
            </div>

            <Reveal className="lg:col-span-6">
              <ParallaxImage
                src="/images/student-support.jpg"
                alt="Students exploring higher education opportunities with academic support"
                width={900}
                height={675}
                offset={14}
                containerClassName="aspect-[4/3] rounded-3xl shadow-xl ring-1 ring-charcoal-900/10"
                imageClassName="h-full w-full object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. FINAL ENQUIRY CTA & FORM */}
      <section
        id="enquiry"
        className="border-t border-beige-100 bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Start Your Conversation"
                title="Let's Build Your Educational Future Together."
                description="Select your preferred college and programme to submit a verified enquiry directly to MYRA Educational Services."
              />

              <div className="mt-8 rounded-2xl border border-beige-100 bg-ivory-50 p-6">
                <div className="flex items-center gap-3">
                  <Compass
                    className="h-5 w-5 text-rose-500"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                    Direct Counsellor Follow-Up
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-800/75">
                  Every enquiry receives a unique tracking reference ID and is
                  connected directly to the institution and course you select.
                </p>
                <div className="mt-5">
                  <Link
                    href="/contact"
                    className="font-nav inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-rose-600"
                  >
                    <span>Connect with MYRA</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <StudentEnquiryForm colleges={colleges} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
