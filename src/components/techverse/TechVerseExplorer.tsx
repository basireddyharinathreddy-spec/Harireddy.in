"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, Search, SlidersHorizontal } from "lucide-react";
import type { TechProgramCategory } from "@/data/techverse";

interface TechVerseExplorerProps {
  programs: TechProgramCategory[];
}

export function TechVerseExplorer({ programs }: TechVerseExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedAccess, setSelectedAccess] = useState("All");
  const [sortBy, setSortBy] = useState<"track" | "modules" | "title">("track");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(programs.map((p) => p.category)))],
    [programs]
  );

  const filteredPrograms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = programs.filter((program) => {
      const matchesSearch =
        !q ||
        program.title.toLowerCase().includes(q) ||
        program.shortDescription.toLowerCase().includes(q) ||
        program.tools.some((t) => t.toLowerCase().includes(q)) ||
        program.modules.some((m) => m.title.toLowerCase().includes(q));

      const matchesCategory =
        selectedCategory === "All" || program.category === selectedCategory;

      const matchesLevel =
        selectedLevel === "All" ||
        program.level.toLowerCase().includes(selectedLevel.toLowerCase());

      const matchesAccess =
        selectedAccess === "All" ||
        (selectedAccess === "Free" && program.isFreeFilterable) ||
        (selectedAccess === "Paid" && program.isPaidFilterable);

      return matchesSearch && matchesCategory && matchesLevel && matchesAccess;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "modules") {
        return b.modules.length - a.modules.length;
      }
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }
      return a.trackNumber.localeCompare(b.trackNumber);
    });
  }, [programs, searchQuery, selectedCategory, selectedLevel, selectedAccess, sortBy]);

  return (
    <div>
      {/* Search & Filter Controls */}
      <div className="rounded-3xl border border-beige-100 bg-ivory-50 p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-charcoal-800/50" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tracks, tools, or modules..."
              aria-label="Search technology courses"
              className="w-full rounded-xl border border-beige-100 bg-white py-2.5 pr-4 pl-10 text-sm text-charcoal-900 placeholder:text-charcoal-800/50 focus:border-rose-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by technology category"
              className="w-full rounded-xl border border-beige-100 bg-white px-3 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              aria-label="Filter by skill level"
              className="w-full rounded-xl border border-beige-100 bg-white px-3 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:outline-none"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={selectedAccess}
              onChange={(e) => setSelectedAccess(e.target.value)}
              aria-label="Filter by Free or Paid access"
              className="w-full rounded-xl border border-beige-100 bg-white px-3 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:outline-none"
            >
              <option value="All">Free &amp; Paid</option>
              <option value="Free">Free Eligible (MYRA)</option>
              <option value="Paid">Paid Programs</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "track" | "modules" | "title")}
              aria-label="Sort technology tracks"
              className="w-full rounded-xl border border-beige-100 bg-white px-3 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:outline-none"
            >
              <option value="track">Sort: Track Order</option>
              <option value="title">Sort: A – Z</option>
              <option value="modules">Sort: Most Modules</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal-800/70">
          <span className="inline-flex items-center gap-1.5">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Showing {filteredPrograms.length} of {programs.length} technology tracks
          </span>
          {(searchQuery || selectedCategory !== "All" || selectedLevel !== "All" || selectedAccess !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedLevel("All");
                setSelectedAccess("All");
                setSortBy("track");
              }}
              className="font-semibold text-rose-600 hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Course Cards Grid */}
      {filteredPrograms.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-beige-100 bg-ivory-50 p-10 text-center">
          <p className="font-serif text-xl font-semibold text-charcoal-900">
            No matching technology tracks found
          </p>
          <p className="mt-2 text-sm text-charcoal-800/75">
            Try adjusting your search keywords or clearing the active filters.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((program) => (
            <article
              key={program.slug}
              className="flex h-full flex-col overflow-hidden rounded-3xl border border-beige-100 bg-ivory-50 transition-all duration-300 hover:-translate-y-1 hover:border-rose-500/40 hover:bg-white hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-beige-100">
                <Image
                  src={program.image}
                  alt={program.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-charcoal-900/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  Track {program.trackNumber}
                </span>
                <span
                  className={`absolute top-3 right-3 rounded-full px-3 py-1 text-[11px] font-semibold ${
                    program.isFreeFilterable
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : "bg-white/95 text-charcoal-900 border border-beige-100"
                  }`}
                >
                  {program.isFreeFilterable ? "Foundation Free / Paid" : "Paid Program"}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                    <span>{program.level}</span>
                    <span className="inline-flex items-center gap-1 text-charcoal-800/70">
                      <BookOpen className="h-3.5 w-3.5" />
                      {program.modules.length} Modules
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl font-semibold text-charcoal-900">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-800/75">
                    {program.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {program.tools.slice(0, 5).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-beige-100 bg-white px-2.5 py-0.5 text-[11px] font-medium text-charcoal-800"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-beige-100 pt-4">
                  <div className="mb-3 flex items-center gap-1.5 text-xs text-charcoal-800/75">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{program.projects.length} Real-World Projects</span>
                  </div>
                  <Link
                    href={`/techverse/${program.slug}`}
                    className="font-nav group inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal-900 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-rose-600"
                  >
                    <span>View Full Syllabus</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
