"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";

interface HeroSectionProps {
  locations?: string[];
  courses?: string[];
}

export function HeroSection({
  locations = [],
  courses = [],
}: HeroSectionProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedCourse, setSelectedCourse] = useState("all");
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    const trimmed = searchQuery.trim();
    if (trimmed) params.set("q", trimmed);
    if (selectedLocation !== "all") params.set("location", selectedLocation);
    if (selectedCourse !== "all") params.set("course", selectedCourse);
    const qs = params.toString();
    router.push(qs ? `/colleges?${qs}` : "/colleges");
  }

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#C6A45C]/25 bg-gradient-to-br from-[#050C18] via-[#081426] to-[#17263D] text-[#E5E7EB]"
    >
      {/* Subtle architectural radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#C6A45C]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy + Discovery Search Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-nav inline-flex items-center gap-2.5 rounded-full border border-[#C6A45C]/40 bg-[#050C18]/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E1C78E]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6A45C]" />
              <span>MYRA Educational Services</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.6rem] lg:leading-[1.06]"
            >
              Your Future Deserves the Right Beginning.
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#E5E7EB]/85 sm:text-lg"
            >
              Discover the right college, explore opportunities and make
              confident educational decisions with MYRA Educational Services.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/colleges"
                className="font-nav group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C6A45C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#081426] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E1C78E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E1C78E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#081426] sm:w-auto"
              >
                <span>Explore Colleges</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/contact"
                className="font-nav inline-flex w-full items-center justify-center rounded-full border border-[#C6A45C]/50 bg-[#17263D]/70 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:border-[#E1C78E] hover:bg-[#17263D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E1C78E] sm:w-auto"
              >
                Talk to Our Counsellors
              </Link>
            </motion.div>

            {/* Hero College & Course Discovery Search */}
            <motion.form
              onSubmit={handleSearch}
              aria-label="College and course discovery search"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 rounded-2xl border border-white/15 bg-white p-2.5 shadow-[0_20px_50px_-15px_rgba(5,12,24,0.65)]"
            >
              <div className="grid gap-2 sm:grid-cols-12 sm:items-center">
                {/* Keyword */}
                <div className="flex items-center gap-2.5 rounded-xl bg-[#F8FAFC] px-3.5 py-2.5 sm:col-span-5">
                  <Search
                    className="h-4 w-4 shrink-0 text-[#A88743]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="College, course, or specialisation..."
                    aria-label="Search colleges, courses, or specialisations"
                    className="w-full bg-transparent text-sm text-[#081426] placeholder:text-[#17263D]/50 focus:outline-none"
                  />
                </div>

                {/* Location Filter */}
                <div className="flex items-center gap-2 rounded-xl bg-[#F8FAFC] px-3 py-2.5 sm:col-span-3">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#A88743]"
                    aria-hidden="true"
                  />
                  <select
                    aria-label="Filter by location"
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full bg-transparent text-xs font-medium text-[#081426] focus:outline-none"
                  >
                    <option value="all">All Locations</option>
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Course Filter */}
                <div className="flex items-center gap-2 rounded-xl bg-[#F8FAFC] px-3 py-2.5 sm:col-span-2">
                  <BookOpen
                    className="h-4 w-4 shrink-0 text-[#A88743]"
                    aria-hidden="true"
                  />
                  <select
                    aria-label="Filter by course"
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full bg-transparent text-xs font-medium text-[#081426] focus:outline-none"
                  >
                    <option value="all">Course</option>
                    {courses.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="font-nav inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#081426] px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#17263D] sm:col-span-2"
                >
                  <span>Search</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.form>

            {/* Trust Pillars */}
            <motion.ul
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#C6A45C]/25 pt-5"
            >
              {[
                "Verified Institutional Profiles",
                "Parent-Friendly Transparency",
                "Personalised Admission Guidance",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-[#E5E7EB]/85"
                >
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-[#C6A45C]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Cinematic Campus Visual Composition */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-3xl border border-[#C6A45C]/35 sm:block"
              />
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#17263D] shadow-2xl ring-1 ring-white/15">
                <motion.div
                  style={shouldReduceMotion ? undefined : { y: imageY }}
                  className="relative -top-[4%] h-[108%] w-full"
                >
                  <Image
                    src="/images/hero-myra-counselling.jpg"
                    alt="MYRA Educational Services counsellor guiding students in a session"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050C18]/80 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#050C18]/80 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-[#C6A45C]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E1C78E]">
                        Independent Guidance
                      </p>
                      <p className="text-xs text-white/90">
                        Transparent college &amp; course discovery
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
