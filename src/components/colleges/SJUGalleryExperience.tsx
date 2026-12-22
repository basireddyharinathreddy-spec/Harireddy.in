"use client";

import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { CollegeGalleryItem } from "@/types/platform";

interface SJUGalleryExperienceProps {
  gallery: CollegeGalleryItem[];
}

const CATEGORIES = [
  "All Photos",
  "University Campus & Buildings",
  "Academic Infrastructure",
  "Engineering Laboratories",
  "Computer Science & Technology Labs",
  "AI, Robotics & Innovation Facilities",
  "Library & Research Facilities",
  "Classrooms & Lecture Halls",
  "Auditorium & Seminar Halls",
  "Sports & Recreation",
  "Student Activities",
  "Cultural Events & Celebrations",
  "Campus Environment & Green Spaces",
  "University Events & Workshops",
] as const;

export function SJUGalleryExperience({ gallery }: SJUGalleryExperienceProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Photos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const availableCategories = useMemo(() => {
    return CATEGORIES.filter(
      (cat) =>
        cat === "All Photos" ||
        gallery.some((item) => item.caption.startsWith(cat))
    );
  }, [gallery]);

  const filteredGallery = useMemo(() => {
    if (selectedCategory === "All Photos") return gallery;
    return gallery.filter((item) =>
      item.caption.startsWith(selectedCategory)
    );
  }, [gallery, selectedCategory]);

  const featured = filteredGallery[0];
  const rest = filteredGallery.slice(1);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-nav text-xs font-semibold uppercase tracking-widest text-[#9A7B3B]">
            Campus Visual Tour
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-[#111827]">
            Experience Life at St. Joseph University
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#4B5563]">
            Explore the campus, discover modern learning spaces and experience
            the vibrant environment of university life.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSelectedCategory("All Photos")}
          className="font-nav self-start rounded-full border border-[#111827] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#111827] transition hover:bg-[#111827] hover:text-white"
        >
          View All Photos ({gallery.length})
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {availableCategories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                active
                  ? "bg-[#111827] text-white"
                  : "border border-[#E5E7EB] bg-[#F9FAFB] text-[#374151] hover:border-[#C6A45C]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Featured Cinematic Image */}
      {featured && (
        <div
          onClick={() => setLightboxIndex(0)}
          className="group relative h-72 w-full cursor-pointer overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#111827] sm:h-96"
        >
          <Image
            src={featured.image_url}
            alt={featured.caption}
            fill
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4 text-white">
            <p className="text-sm font-medium sm:text-base">
              {featured.caption}
            </p>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur-xs">
              <Expand className="h-3.5 w-3.5" />
              <span>Expand</span>
            </span>
          </div>
        </div>
      )}

      {/* Masonry-style Responsive Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => setLightboxIndex(idx + 1)}
            className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F3F4F6] ${
              idx % 5 === 0 ? "sm:row-span-2 min-h-[260px]" : "h-56"
            }`}
          >
            <Image
              src={item.image_url}
              alt={item.caption}
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
            <p className="absolute right-3 bottom-3 left-3 text-xs font-medium text-white">
              {item.caption}
            </p>
          </div>
        ))}
      </div>

      {/* Official University Video Gallery */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-[#111827] p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-nav text-xs font-semibold uppercase tracking-widest text-[#E1C78E]">
              University Video Gallery
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold">
              Official SJU Chennai Campus & Event Videos
            </h3>
            <p className="mt-1 text-sm text-[#CBD5E1]">
              Watch official campus tours, university introductions, and student
              event highlights on the St. Joseph University Tamil Nadu channel.
            </p>
          </div>
          <a
            href="https://www.youtube.com/results?search_query=St.+Joseph+University+Chennai+Palanchur"
            target="_blank"
            rel="noopener noreferrer"
            className="font-nav inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#111827] transition hover:bg-[#D8BA78]"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Watch Campus Videos</span>
          </a>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <button
            type="button"
            aria-label="Close gallery viewer"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={() =>
              setLightboxIndex(
                (lightboxIndex - 1 + filteredGallery.length) %
                  filteredGallery.length
              )
            }
            className="absolute left-4 rounded-full bg-white/15 p-3 text-white hover:bg-white/25"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="relative max-h-[82vh] w-full max-w-5xl">
            <div className="relative h-[70vh] w-full">
              <Image
                src={filteredGallery[lightboxIndex].image_url}
                alt={filteredGallery[lightboxIndex].caption}
                fill
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-center text-sm text-white">
              {filteredGallery[lightboxIndex].caption} (
              {lightboxIndex + 1} / {filteredGallery.length})
            </p>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={() =>
              setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)
            }
            className="absolute right-4 rounded-full bg-white/15 p-3 text-white hover:bg-white/25"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
}
