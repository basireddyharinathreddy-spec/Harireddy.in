"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

const STORAGE_KEY = "myra_favourite_colleges";
const SYNC_EVENT = "myra-favourites-updated";

export function readFavouriteSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export function useFavouriteColleges() {
  const [favourites, setFavourites] = useState<string[]>([]);

  useEffect(() => {
    setFavourites(readFavouriteSlugs());
    const sync = () => setFavourites(readFavouriteSlugs());
    window.addEventListener(SYNC_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SYNC_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function toggleFavourite(slug: string) {
    const current = readFavouriteSlugs();
    const next = current.includes(slug)
      ? current.filter((s) => s !== slug)
      : [...current, slug];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setFavourites(next);
    window.dispatchEvent(new Event(SYNC_EVENT));
  }

  return { favourites, toggleFavourite };
}

interface FavouriteButtonProps {
  slug: string;
  collegeName?: string;
  variant?: "icon" | "pill";
}

export function FavouriteButton({
  slug,
  collegeName = "this college",
  variant = "icon",
}: FavouriteButtonProps) {
  const { favourites, toggleFavourite } = useFavouriteColleges();
  const isSaved = favourites.includes(slug);

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={() => toggleFavourite(slug)}
        aria-pressed={isSaved}
        className={`font-nav inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition-all ${
          isSaved
            ? "border-rose-500 bg-rose-500 text-white"
            : "border-rose-500/40 bg-white text-charcoal-900 hover:bg-beige-100"
        }`}
      >
        <Heart className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`} />
        <span>{isSaved ? "Saved" : "Save College"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleFavourite(slug)}
      aria-pressed={isSaved}
      aria-label={
        isSaved
          ? `Remove ${collegeName} from saved colleges`
          : `Save ${collegeName} to favourites`
      }
      title={isSaved ? "Saved to favourites" : "Save to favourites"}
      className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-xs backdrop-blur-sm transition-colors ${
        isSaved
          ? "border-rose-500 bg-rose-500 text-white"
          : "border-white/50 bg-white/90 text-charcoal-900 hover:border-rose-500 hover:text-rose-600"
      }`}
    >
      <Heart className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
    </button>
  );
}
