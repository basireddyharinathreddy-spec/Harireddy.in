"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CollegeGalleryItem, CollegeVideoItem } from "@/types/platform";

interface UniversityMediaGalleryProps {
  universityName: string;
  photos: CollegeGalleryItem[];
  videos: CollegeVideoItem[];
  theme?: "myra" | "neutral";
}

const PHOTO_CATEGORY_ORDER = [
  "Main Campus & Aerial Views",
  "Buildings & Architecture",
  "Engineering & CS Labs",
  "Pharmacy Laboratories",
  "Smart Classrooms",
  "Library & Study Areas",
  "Boys & Girls Hostels",
  "Sports Grounds & Gym",
  "Cafeteria & Dining",
  "Student Activities & Events",
  "Cultural & Annual Events",
  "Graduation & Academic Events",
];

const VIDEO_CATEGORY_ORDER = [
  "Complete Campus Tour",
  "Campus Facilities",
  "Student Life",
  "Academic Infrastructure",
  "Events and Activities",
];

export function UniversityMediaGallery({
  universityName,
  photos,
  videos,
  theme = "myra",
}: UniversityMediaGalleryProps) {
  const isNeutral = theme === "neutral";
  const [activeMediaTab, setActiveMediaTab] = useState<"photos" | "videos">(
    "photos"
  );
  const [selectedPhotoCategory, setSelectedPhotoCategory] = useState("ALL");
  const [selectedVideoCategory, setSelectedVideoCategory] = useState("ALL");

  // Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Active YouTube video modal state
  const [activeVideo, setActiveVideo] = useState<CollegeVideoItem | null>(null);

  const photoCategories = useMemo(() => {
    const present = new Set(
      photos.map((p) => p.category || "Campus Highlights")
    );
    const ordered = PHOTO_CATEGORY_ORDER.filter((c) => present.has(c));
    for (const c of present) {
      if (!ordered.includes(c)) ordered.push(c);
    }
    return ["ALL", ...ordered];
  }, [photos]);

  const filteredPhotos = useMemo(() => {
    if (selectedPhotoCategory === "ALL") return photos;
    return photos.filter(
      (p) => (p.category || "Campus Highlights") === selectedPhotoCategory
    );
  }, [photos, selectedPhotoCategory]);

  const videoCategories = useMemo(() => {
    const present = new Set(videos.map((v) => v.category));
    const ordered = VIDEO_CATEGORY_ORDER.filter((c) => present.has(c));
    for (const c of present) {
      if (!ordered.includes(c)) ordered.push(c);
    }
    return ["ALL", ...ordered];
  }, [videos]);

  const filteredVideos = useMemo(() => {
    if (selectedVideoCategory === "ALL") return videos;
    return videos.filter((v) => v.category === selectedVideoCategory);
  }, [videos, selectedVideoCategory]);

  const goNextPhoto = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const goPrevPhoto = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null && !activeVideo) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setActiveVideo(null);
      } else if (lightboxIndex !== null && e.key === "ArrowRight") {
        goNextPhoto();
      } else if (lightboxIndex !== null && e.key === "ArrowLeft") {
        goPrevPhoto();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, activeVideo, goNextPhoto, goPrevPhoto]);

  const activeLightboxPhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  return (
    <section
      id="media-gallery"
      className={
        isNeutral
          ? "border-b border-neutral-200 bg-neutral-50 py-16 lg:py-24"
          : "border-b border-beige-100 bg-ivory-50 py-16 lg:py-24"
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-nav inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Official Campus Visual Showcase</span>
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
              Explore {universityName}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal-800/80">
              Authentic campus photography, academic laboratories, residential
              hostels, and official university video tours curated for parents
              and students.
            </p>
          </div>

          {/* Primary Media Switcher: Photos vs Videos */}
          <div className="inline-flex self-start rounded-full border border-beige-100 bg-white p-1.5 shadow-xs">
            <button
              type="button"
              onClick={() => setActiveMediaTab("photos")}
              className={`font-nav inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                activeMediaTab === "photos"
                  ? "bg-charcoal-900 text-white shadow-sm"
                  : "text-charcoal-800 hover:text-rose-600"
              }`}
            >
              <Camera className="h-3.5 w-3.5" />
              <span>Photo Gallery ({photos.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveMediaTab("videos")}
              className={`font-nav inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                activeMediaTab === "videos"
                  ? "bg-rose-500 text-white shadow-sm"
                  : "text-charcoal-800 hover:text-rose-600"
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              <span>Video Tours ({videos.length})</span>
            </button>
          </div>
        </div>

        {/* PHOTO GALLERY TAB */}
        {activeMediaTab === "photos" && (
          <div className="mt-10">
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-3">
              {photoCategories.map((cat) => {
                const count =
                  cat === "ALL"
                    ? photos.length
                    : photos.filter(
                        (p) => (p.category || "Campus Highlights") === cat
                      ).length;
                const active = selectedPhotoCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedPhotoCategory(cat);
                      setLightboxIndex(null);
                    }}
                    className={`font-nav shrink-0 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-wider transition-all ${
                      active
                        ? "border-rose-500 bg-rose-500 text-white shadow-xs"
                        : "border-beige-100 bg-white text-charcoal-800 hover:border-rose-500/40 hover:text-rose-600"
                    }`}
                  >
                    {cat === "ALL" ? `All Photos (${count})` : `${cat} (${count})`}
                  </button>
                );
              })}
            </div>

            {/* Mobile-Friendly Horizontal Swipe Strip (visible on small screens) */}
            <div className="mt-4 sm:hidden">
              <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-charcoal-800/60">
                Swipe left or right to browse · Tap any photo for full screen
              </p>
              <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
                {filteredPhotos.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative w-[82vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-beige-100 bg-white text-left shadow-xs"
                  >
                    <div className="relative overflow-hidden bg-charcoal-900/5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image_url}
                        alt={item.caption}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/hero-campus.jpg";
                        }}
                        className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3.5">
                      {item.category && (
                        <span className="font-nav text-[10px] font-semibold uppercase tracking-wider text-rose-600">
                          {item.category}
                        </span>
                      )}
                      <p className="mt-1 line-clamp-2 text-xs font-medium text-charcoal-900">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop & Tablet Masonry Photo Gallery (preserves original image proportions) */}
            <div className="mt-6 hidden columns-2 gap-5 space-y-5 sm:block lg:columns-3">
              <AnimatePresence mode="popLayout">
                {filteredPhotos.map((item, idx) => (
                  <motion.figure
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-beige-100 bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-500/40 hover:shadow-lg"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="relative block w-full overflow-hidden text-left focus:outline-none"
                      aria-label={`View full screen: ${item.caption}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image_url}
                        alt={item.caption}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/hero-campus.jpg";
                        }}
                        className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-900/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <span className="pointer-events-none absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-charcoal-900/70 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </button>
                    <figcaption className="px-4 py-3.5">
                      {item.category && (
                        <p className="font-nav text-[10px] font-semibold uppercase tracking-wider text-rose-600">
                          {item.category}
                        </p>
                      )}
                      <p className="mt-1 text-xs font-medium leading-relaxed text-charcoal-900">
                        {item.caption}
                      </p>
                    </figcaption>
                  </motion.figure>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* VIDEO GALLERY TAB */}
        {activeMediaTab === "videos" && (
          <div className="mt-10">
            {/* Video Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-3">
              {videoCategories.map((cat) => {
                const count =
                  cat === "ALL"
                    ? videos.length
                    : videos.filter((v) => v.category === cat).length;
                const active = selectedVideoCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedVideoCategory(cat)}
                    className={`font-nav shrink-0 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-wider transition-all ${
                      active
                        ? "border-rose-500 bg-rose-500 text-white shadow-xs"
                        : "border-beige-100 bg-white text-charcoal-800 hover:border-rose-500/40 hover:text-rose-600"
                    }`}
                  >
                    {cat === "ALL" ? `All Videos (${count})` : `${cat} (${count})`}
                  </button>
                );
              })}
            </div>

            {/* Video Grid */}
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredVideos.map((video) => (
                  <motion.div
                    key={video.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="group overflow-hidden rounded-2xl border border-beige-100 bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-500/40 hover:shadow-lg"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      className="relative block aspect-video w-full overflow-hidden bg-charcoal-900 text-left focus:outline-none"
                      aria-label={`Play video: ${video.title}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://i.ytimg.com/vi/${video.youtube_id}/hqdefault.jpg`}
                        alt={video.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/20 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-rose-500/95 text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                          <Play className="ml-0.5 h-6 w-6 fill-current" />
                        </span>
                      </div>
                      <span className="font-nav absolute bottom-3 left-3 rounded-full border border-white/20 bg-charcoal-900/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-rose-100 backdrop-blur-sm">
                        {video.category}
                      </span>
                    </button>
                    <div className="p-5">
                      <h3 className="font-serif text-lg font-semibold leading-snug text-charcoal-900">
                        {video.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-charcoal-800/75">
                        {video.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      {/* FULL-SCREEN IMAGE VIEWER (LIGHTBOX WITH SWIPE & KEYBOARD NAV) */}
      <AnimatePresence>
        {activeLightboxPhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal-900/95 p-4 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const diff = touchStartX.current - endX;
              if (diff > 45) goNextPhoto();
              if (diff < -45) goPrevPhoto();
              touchStartX.current = null;
            }}
          >
            {/* Top Bar */}
            <div
              className="mb-3 flex w-full max-w-5xl items-center justify-between text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="font-nav rounded-full border border-rose-500/40 bg-rose-500/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-100">
                  {activeLightboxPhoto.category || "Campus Photo"}
                </span>
                <span className="font-nav text-xs text-white/70">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image viewer"
                className="rounded-full border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-rose-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Main Image Container */}
            <div
              className="relative flex max-h-[78vh] w-full max-w-5xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={goPrevPhoto}
                aria-label="Previous photo"
                className="absolute left-2 z-10 rounded-full border border-white/20 bg-charcoal-900/75 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-rose-500 sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeLightboxPhoto.image_url}
                alt={activeLightboxPhoto.caption}
                className="max-h-[76vh] w-auto max-w-full rounded-2xl border border-white/15 object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={goNextPhoto}
                aria-label="Next photo"
                className="absolute right-2 z-10 rounded-full border border-white/20 bg-charcoal-900/75 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-rose-500 sm:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption */}
            <p
              className="mt-4 max-w-3xl text-center text-sm font-medium text-white/90"
              onClick={(e) => e.stopPropagation()}
            >
              {activeLightboxPhoto.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* YOUTUBE VIDEO PLAYER MODAL */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-900/90 p-4 backdrop-blur-md"
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-charcoal-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 text-white">
                <div>
                  <span className="font-nav text-[10px] font-semibold uppercase tracking-wider text-rose-400">
                    {activeVideo.category}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-white">
                    {activeVideo.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video player"
                  className="rounded-full border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-rose-500"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtube_id}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <div className="px-6 py-4 text-xs leading-relaxed text-white/75">
                {activeVideo.description}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
