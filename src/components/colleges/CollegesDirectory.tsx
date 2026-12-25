"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ExternalLink,
  GraduationCap,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FavouriteButton } from "@/components/colleges/FavouriteButton";
import type { FullCollegeProfile } from "@/types/platform";

interface CollegesDirectoryProps {
  colleges: FullCollegeProfile[];
  initialQuery?: string;
  initialLocation?: string;
  initialCourse?: string;
}

const COLLEGE_LOGOS: Record<string, string> = {
  "col-01": "/images/sandip/logo.png",
  "col-02": "/images/joy/logo.png",
  "col-03": "/images/sanskriti/logo.png",
  "col-04": "/images/gni/logo.webp",
  "col-05": "/images/sgu/logo.png",
  "col-06": "/images/kavery/logo.webp",
  "col-07": "/images/sju/logo.png",
  "col-08": "/images/colleges/marwadi-university/logo.png",
  "col-09": "/images/grd/logo.svg",
  "col-10": "/images/akash/logo.svg",
  "col-11": "/images/sapthagiri/logo.png",
};

export function CollegesDirectory({
  colleges,
  initialQuery = "",
  initialLocation = "all",
  initialCourse = "all",
}: CollegesDirectoryProps) {
  const shouldReduceMotion = useReducedMotion();

  // Dynamically include ALL published, verified institutions (no hardcoded count cap)
  const allPublished = useMemo(
    () =>
      colleges.filter(
        (c) =>
          c.status === "published" &&
          c.verification_status !== "Awaiting Verification" &&
          !c.name.includes("[Name Pending Verification]")
      ),
    [colleges]
  );

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [locationFilter, setLocationFilter] = useState(initialLocation || "all");
  const [courseFilter, setCourseFilter] = useState(initialCourse || "all");

  const availableLocations = useMemo(
    () => Array.from(new Set(allPublished.map((c) => c.location))).sort(),
    [allPublished]
  );

  const directoryFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const cf = courseFilter.trim().toLowerCase();
    return allPublished.filter((col) => {
      if (locationFilter !== "all" && col.location !== locationFilter) {
        return false;
      }
      if (
        cf &&
        cf !== "all" &&
        !col.courses.some(
          (cr) =>
            cr.title.toLowerCase().includes(cf) ||
            cr.specialization.toLowerCase().includes(cf)
        )
      ) {
        return false;
      }
      if (!q) return true;
      return (
        col.name.toLowerCase().includes(q) ||
        col.location.toLowerCase().includes(q) ||
        col.institution_type.toLowerCase().includes(q) ||
        col.short_description.toLowerCase().includes(q) ||
        col.courses.some(
          (cr) =>
            cr.title.toLowerCase().includes(q) ||
            cr.specialization.toLowerCase().includes(q)
        )
      );
    });
  }, [allPublished, searchQuery, locationFilter, courseFilter]);

  const filtered = allPublished;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [imageLoaded, setImageLoaded] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const safeIndex =
    filtered.length === 0
      ? 0
      : Math.min(currentIndex, Math.max(0, filtered.length - 1));
  const currentCollege = filtered[safeIndex] ?? null;

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => Math.min(filtered.length - 1, prev + 1));
  }, [filtered.length]);

  const jumpTo = useCallback(
    (idx: number) => {
      setDirection(idx >= safeIndex ? 1 : -1);
      setCurrentIndex(idx);
    },
    [safeIndex]
  );

  // Keyboard arrow navigation
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "select" || tag === "textarea") return;
      if (e.key === "ArrowLeft" && safeIndex > 0) {
        goPrev();
      } else if (e.key === "ArrowRight" && safeIndex < filtered.length - 1) {
        goNext();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [safeIndex, filtered.length, goPrev, goNext]);

  const formattedCurrent = String(safeIndex + 1).padStart(2, "0");
  const formattedTotal = String(filtered.length).padStart(2, "0");

  return (
    <div>
      {/* Cinematic One-College-at-a-Time Showcase */}
      {!currentCollege ? null : (
        <div>
          {/* Cinematic Stage (supports touch swipe on mobile) */}
          <div
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const delta = endX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) < 45) return;
              if (delta < 0 && safeIndex < filtered.length - 1) {
                goNext();
              } else if (delta > 0 && safeIndex > 0) {
                goPrev();
              }
            }}
            className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl border border-[#C6A45C]/30 bg-[#050C18] text-white shadow-2xl touch-pan-y sm:min-h-[460px] lg:min-h-[clamp(440px,calc(100dvh-13.5rem),560px)]"
          >
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.div
                key={currentCollege.id}
                custom={direction}
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex min-h-[420px] flex-1 flex-col justify-between sm:min-h-[460px] lg:min-h-[clamp(440px,calc(100dvh-13.5rem),560px)]"
              >
                {/* Clean loading shimmer while campus image loads */}
                {!imageLoaded && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 animate-pulse bg-[#081426]"
                  />
                )}

                {/* Full-Bleed Cinematic Campus Background with Zoom */}
                <motion.div
                  aria-hidden="true"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { scale: direction > 0 ? 1.06 : 0.98 }
                  }
                  animate={{ scale: 1.01 }}
                  exit={
                    shouldReduceMotion
                      ? undefined
                      : { scale: direction > 0 ? 0.97 : 1.05 }
                  }
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-0"
                >
                  <Image
                    src={currentCollege.campus_image_url}
                    alt={currentCollege.name}
                    fill
                    priority
                    sizes="100vw"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageLoaded(true)}
                    className="object-cover object-center"
                  />
                </motion.div>

                {/* Dark Navy Gradient Overlays for High-Contrast Readability */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050C18]/95 via-[#081426]/82 to-[#050C18]/45"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050C18]/95 via-transparent to-[#050C18]/50"
                />

                {/* Top Bar: Official University Logo + Counter + Verification + Favourite */}
                <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 px-6 pt-6 sm:px-10 sm:pt-8">
                  <div className="flex flex-col items-start gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      {(COLLEGE_LOGOS[currentCollege.id] ||
                        currentCollege.logo_url) && (
                        <div className="inline-flex h-12 items-center justify-center rounded-2xl border border-white/40 bg-white/95 px-4 py-1.5 shadow-lg sm:h-14">
                          <Image
                            src={
                              COLLEGE_LOGOS[currentCollege.id] ||
                              currentCollege.logo_url
                            }
                            alt={`${currentCollege.name} Official Logo`}
                            width={180}
                            height={48}
                            priority
                            className="h-8 w-auto max-w-[160px] object-contain sm:h-10 sm:max-w-[180px]"
                          />
                        </div>
                      )}
                      <span className="font-nav rounded-full border border-[#C6A45C]/45 bg-[#050C18]/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E1C78E] backdrop-blur-md">
                        COLLEGE {formattedCurrent} / {formattedTotal}
                      </span>
                    </div>

                    <div className="space-y-1 pl-0.5">
                      <p className="font-nav flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E1C78E]">
                        <Building2
                          className="h-3.5 w-3.5 shrink-0 text-[#C6A45C]"
                          aria-hidden="true"
                        />
                        <span>{currentCollege.institution_type}</span>
                      </p>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          currentCollege.address || currentCollege.location
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Open ${currentCollege.name} on Google Maps`}
                        className="group inline-flex cursor-pointer items-center gap-1.5 text-xs text-white/90 transition-colors hover:text-[#E1C78E] sm:text-sm"
                      >
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-[#C6A45C]"
                          aria-hidden="true"
                        />
                        <span className="underline-offset-4 group-hover:underline">
                          {currentCollege.address || currentCollege.location}
                        </span>
                        <ExternalLink
                          className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                    <span className="font-nav hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-white/90 backdrop-blur-md sm:inline-flex">
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-[#C6A45C]"
                        aria-hidden="true"
                      />
                      {currentCollege.verification_status}
                    </span>

                  <div className="flex items-center gap-3">
                    <FavouriteButton
                      slug={currentCollege.slug}
                      collegeName={currentCollege.name}
                    />
                  </div>
                </div>

                {/* Main Content Area: Sequential Animated Reveal */}
                <div className="relative z-10 flex items-end px-6 py-10 sm:px-10 lg:py-12">
                  {/* Identity, Title, Location, Intro & CTA */}
                  <div className="max-w-3xl">
                    <motion.h2
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 18 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.14 }}
                      className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:whitespace-nowrap lg:text-5xl xl:text-[3.25rem] xl:leading-[1.08]"
                    >
                      {currentCollege.id === "col-01"
                        ? "Sandip University"
                        : currentCollege.name}
                    </motion.h2>

                    <motion.p
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 16 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="mt-4 max-w-2xl text-sm leading-relaxed text-[#E5E7EB]/85 sm:text-base"
                    >
                      {currentCollege.short_description}
                    </motion.p>

                    <motion.div
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 14 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.26 }}
                      className="mt-7 flex flex-wrap items-center gap-4"
                    >
                      <Link
                        href={`/colleges/${currentCollege.slug}`}
                        className="font-nav group inline-flex items-center gap-2 rounded-full bg-[#C6A45C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#081426] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E1C78E]"
                      >
                        <span>Explore College Profile</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>

                      <Link
                        href={`/compare?colleges=${currentCollege.slug}`}
                        className="font-nav inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-md transition-colors hover:border-[#C6A45C] hover:bg-white/15"
                      >
                        <span>+ Compare</span>
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Cinematic Controls & Clickable Gold Progress Indicators */}
          <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-2xl border border-beige-100 bg-white px-5 py-3 shadow-xs sm:flex-row sm:px-7">
            <button
              type="button"
              onClick={goPrev}
              disabled={safeIndex === 0}
              className="font-nav inline-flex w-full items-center justify-center gap-2 rounded-full border border-beige-100 bg-ivory-50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-charcoal-900 transition-all hover:border-rose-500 hover:bg-charcoal-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-beige-100 disabled:hover:bg-ivory-50 disabled:hover:text-charcoal-900 sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            {/* 5 Clickable Gold Progress Indicators */}
            <div
              role="tablist"
              aria-label="Select college"
              className="flex items-center gap-2.5"
            >
              {filtered.map((col, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={col.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View ${col.name}`}
                    onClick={() => jumpTo(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C] ${
                      isActive
                        ? "w-10 bg-[#C6A45C]"
                        : "w-2.5 bg-charcoal-900/20 hover:bg-[#C6A45C]/60"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={safeIndex >= filtered.length - 1}
              className="font-nav inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-charcoal-900 sm:w-auto"
            >
              <span>Next</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Complete Dynamic All Institutions Directory */}
      <div className="mt-12 border-t border-beige-100 pt-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-nav inline-flex items-center gap-2 rounded-full border border-[#C6A45C]/40 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-900">
              <span>{allPublished.length} Published Institutions</span>
            </span>
            <h1 className="mt-3 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
              All Partner Universities &amp; Colleges
            </h1>
            <p className="mt-1.5 text-sm text-charcoal-800/75">
              Showing {directoryFiltered.length} of {allPublished.length} verified institutions. Every enquiry is handled exclusively by MYRA Educational Services.
            </p>
          </div>

          {(searchQuery || locationFilter !== "all" || courseFilter !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setLocationFilter("all");
                setCourseFilter("all");
              }}
              className="self-start rounded-full border border-beige-100 bg-white px-4 py-2 text-xs font-semibold text-charcoal-900 hover:bg-charcoal-900 hover:text-white md:self-auto"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-6 grid gap-3 rounded-2xl border border-beige-100 bg-white p-4 shadow-xs sm:grid-cols-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-charcoal-800/50"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search university, city, or course..."
              aria-label="Search institutions"
              className="w-full rounded-xl border border-beige-100 bg-ivory-50 py-2.5 pr-4 pl-10 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            aria-label="Filter by location"
            className="rounded-xl border border-beige-100 bg-ivory-50 px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
          >
            <option value="all">All Locations ({availableLocations.length})</option>
            {availableLocations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={courseFilter === "all" ? "" : courseFilter}
            onChange={(e) => setCourseFilter(e.target.value || "all")}
            placeholder="Filter by course (e.g. B.Tech, MBA, MBBS, BCA)..."
            aria-label="Filter by course"
            className="rounded-xl border border-beige-100 bg-ivory-50 px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
          />
        </div>

        {/* Dynamic Grid of All Published Institutions */}
        {directoryFiltered.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-beige-100 bg-white p-12 text-center">
            <p className="font-serif text-xl font-semibold text-charcoal-900">
              No institutions match your current filter.
            </p>
            <p className="mt-2 text-sm text-charcoal-800/75">
              Try clearing your search or location filter to view all {allPublished.length} partner institutions.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {directoryFiltered.map((col) => {
              const logoSrc = COLLEGE_LOGOS[col.id] || col.logo_url;
              return (
                <article
                  key={col.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-beige-100 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A45C]/60 hover:shadow-lg"
                >
                  <Link
                    href={`/colleges/${col.slug}`}
                    className="relative block h-48 w-full overflow-hidden bg-charcoal-900"
                  >
                    <Image
                      src={col.campus_image_url}
                      alt={`${col.name} Campus`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#050C18]/80 via-[#050C18]/20 to-transparent"
                    />
                    {logoSrc && (
                      <div className="absolute bottom-3 left-3 inline-flex h-11 items-center rounded-xl border border-white/40 bg-white/95 px-3 py-1 shadow-md">
                        <Image
                          src={logoSrc}
                          alt={`${col.name} Official Logo`}
                          width={140}
                          height={36}
                          className="h-7 w-auto max-w-[125px] object-contain"
                        />
                      </div>
                    )}
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#050C18]/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                      <ShieldCheck className="h-3 w-3 text-[#C6A45C]" aria-hidden="true" />
                      {col.verification_status}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-medium text-charcoal-800/70">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C6A45C]" aria-hidden="true" />
                        <span className="line-clamp-1">{col.location}</span>
                      </p>

                      <h2 className="mt-2 font-serif text-xl font-semibold text-charcoal-900">
                        <Link
                          href={`/colleges/${col.slug}`}
                          className="hover:text-rose-600 focus:outline-none focus-visible:underline"
                        >
                          {col.name}
                        </Link>
                      </h2>

                      <p className="mt-1 text-xs font-medium text-charcoal-800/65 line-clamp-1">
                        {col.institution_type}
                      </p>

                      <p className="mt-3 text-xs leading-relaxed text-charcoal-800/80 line-clamp-3">
                        {col.short_description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-beige-100 pt-4">
                      <div className="mb-3 flex items-center justify-between text-xs text-charcoal-800/70">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <GraduationCap className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
                          {col.courses.length} Programmes Listed
                        </span>
                        <Link
                          href={`/compare?colleges=${col.slug}`}
                          className="font-semibold text-charcoal-900 hover:text-rose-600"
                        >
                          + Compare
                        </Link>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          href={`/colleges/${col.slug}`}
                          className="font-nav inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-charcoal-900 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-white transition hover:bg-rose-600"
                        >
                          <span>View University Profile</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          href={`/contact?college=${encodeURIComponent(col.id)}`}
                          title={`Enquire about ${col.name} through MYRA`}
                          aria-label={`Enquire about ${col.name} through MYRA`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-beige-100 bg-ivory-50 text-charcoal-900 transition hover:border-rose-500 hover:bg-rose-500 hover:text-white"
                        >
                          <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
