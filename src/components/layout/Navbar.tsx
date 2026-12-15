"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/ui/BrandMark";

interface NavDropdownItem {
  label: string;
  href: string;
  description?: string;
}

interface NavEntry {
  id: string;
  label: string;
  href: string;
  items?: NavDropdownItem[];
}

const NAV_ENTRIES: NavEntry[] = [
  { id: "home", label: "Home", href: "/" },
  {
    id: "colleges",
    label: "Explore Colleges",
    href: "/colleges",
    items: [
      {
        label: "All Institutions Directory",
        href: "/colleges",
        description: "Search and filter all institutional profiles",
      },
      {
        label: "Sandip University",
        href: "/colleges/sandip-university-nashik",
        description: "Nashik, Maharashtra",
      },
      {
        label: "JOY University",
        href: "/colleges/joy-university",
        description: "Vadakangulam, Tamil Nadu",
      },
      {
        label: "Sanskriti University",
        href: "/colleges/sanskriti-university",
        description: "Mathura, Uttar Pradesh",
      },
      {
        label: "Guru Nanak Institutions",
        href: "/colleges/guru-nanak-institutions",
        description: "Hyderabad, Telangana",
      },
      {
        label: "Sanjay Ghodawat University",
        href: "/colleges/sanjay-ghodawat-university",
        description: "Kolhapur, Maharashtra",
      },
      {
        label: "The Kavery Engineering College",
        href: "/colleges/the-kavery-engineering-college",
        description: "Mecheri, Salem, Tamil Nadu",
      },
    ],
  },
  { id: "courses", label: "Courses", href: "/courses" },
  { id: "compare", label: "Compare Colleges", href: "/compare" },
  {
    id: "about",
    label: "About MYRA",
    href: "/about",
    items: [
      {
        label: "About MYRA",
        href: "/about",
        description: "Our mission, vision, and advisory values",
      },
      {
        label: "Our Approach",
        href: "/our-approach",
        description: "How we guide students and families",
      },
      {
        label: "Services",
        href: "/services",
        description: "Counselling and admission guidance",
      },
      {
        label: "Admissions Hub",
        href: "/admissions",
        description: "Current admission timelines and notices",
      },
      {
        label: "Student Support & FAQs",
        href: "/student-support",
        description: "Answers for students and parents",
      },
    ],
  },
  { id: "contact", label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    function handlePointerDown(e: PointerEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  function isEntryActive(entry: NavEntry) {
    if (entry.href === "/") return pathname === "/";
    if (pathname.startsWith(entry.href)) return true;
    if (entry.items) {
      return entry.items.some((sub) => pathname.startsWith(sub.href));
    }
    return false;
  }

  function handleMouseEnter(id: string) {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(id);
  }

  function handleMouseLeave() {
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#C6A45C]/30 bg-[#050C18]/95 shadow-[0_14px_36px_-14px_rgba(5,12,24,0.75)] backdrop-blur-md"
          : "border-b border-[#C6A45C]/20 bg-[#081426]/98 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Official MYRA Logo + Primary Navigation */}
        <div className="flex items-center gap-5 xl:gap-7">
          <BrandMark size="header" />

          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
          <ul className="flex items-center gap-1">
            {NAV_ENTRIES.map((entry) => {
              const active = isEntryActive(entry);
              const isOpen = openDropdown === entry.id;

              if (!entry.items) {
                return (
                  <li key={entry.id}>
                    <Link
                      href={entry.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative whitespace-nowrap rounded-lg px-3 py-2 text-[12px] font-medium tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E1C78E] xl:px-3.5 xl:text-[13px] ${
                        active
                          ? "text-[#E1C78E]"
                          : "text-[#E5E7EB]/85 hover:text-white"
                      }`}
                    >
                      <span>{entry.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-[#C6A45C]"
                        />
                      )}
                    </Link>
                  </li>
                );
              }

              return (
                <li
                  key={entry.id}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(entry.id)}
                  onMouseLeave={handleMouseLeave}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      setOpenDropdown((prev) =>
                        prev === entry.id ? null : prev
                      );
                    }
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`nav-dropdown-${entry.id}`}
                    onClick={() =>
                      setOpenDropdown((prev) =>
                        prev === entry.id ? null : entry.id
                      )
                    }
                    className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[12px] font-medium tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E1C78E] xl:px-3.5 xl:text-[13px] ${
                      active || isOpen
                        ? "text-[#E1C78E]"
                        : "text-[#E5E7EB]/85 hover:text-white"
                    }`}
                  >
                    <span>{entry.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#E1C78E]" : ""
                      }`}
                    />
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-[#C6A45C]"
                      />
                    )}
                  </button>

                  {/* Dropdown Panel */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={`nav-dropdown-${entry.id}`}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, y: 6 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 4 }
                        }
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className="absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl border border-[#C6A45C]/30 bg-[#050C18]/98 p-2 shadow-[0_24px_48px_-12px_rgba(5,12,24,0.85)] backdrop-blur-xl"
                      >
                        {/* Invisible hover bridge */}
                        <div
                          aria-hidden="true"
                          className="absolute -top-2 left-0 right-0 h-2"
                        />
                        <ul className="space-y-0.5">
                          {entry.items.map((sub) => {
                            const subActive = pathname === sub.href;
                            return (
                              <li key={sub.href}>
                                <Link
                                  href={sub.href}
                                  aria-current={subActive ? "page" : undefined}
                                  onClick={() => setOpenDropdown(null)}
                                  className={`block rounded-xl px-3.5 py-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E1C78E] ${
                                    subActive
                                      ? "bg-[#17263D] text-[#E1C78E]"
                                      : "text-[#E5E7EB]/90 hover:bg-[#17263D]/80 hover:text-white"
                                  }`}
                                >
                                  <span className="block text-[13px] font-semibold">
                                    {sub.label}
                                  </span>
                                  {sub.description && (
                                    <span className="mt-0.5 block font-sans text-[11px] text-[#AEB7C4]">
                                      {sub.description}
                                    </span>
                                  )}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
          </nav>
        </div>

        {/* Right CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="font-nav group inline-flex items-center gap-2 rounded-full bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#081426] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E1C78E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E1C78E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#081426]"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#081426] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C6A45C]/35 bg-[#17263D]/80 text-[#E5E7EB] transition-colors hover:border-[#E1C78E] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-[#C6A45C]/20 bg-[#050C18] lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 sm:px-6"
            >
              {NAV_ENTRIES.map((entry) => {
                const active = isEntryActive(entry);
                const expanded = mobileExpanded === entry.id;

                if (!entry.items) {
                  return (
                    <Link
                      key={entry.id}
                      href={entry.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        active
                          ? "bg-[#17263D] text-[#E1C78E] ring-1 ring-[#C6A45C]/40"
                          : "text-[#E5E7EB]/85 hover:bg-[#17263D]/60 hover:text-white"
                      }`}
                    >
                      <span>{entry.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[#C6A45C]"
                        />
                      )}
                    </Link>
                  );
                }

                return (
                  <div key={entry.id} className="rounded-xl">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`mobile-sub-${entry.id}`}
                      onClick={() =>
                        setMobileExpanded((prev) =>
                          prev === entry.id ? null : entry.id
                        )
                      }
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        active
                          ? "bg-[#17263D] text-[#E1C78E] ring-1 ring-[#C6A45C]/40"
                          : "text-[#E5E7EB]/85 hover:bg-[#17263D]/60 hover:text-white"
                      }`}
                    >
                      <span>{entry.label}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 transition-transform duration-200 ${
                          expanded ? "rotate-180 text-[#E1C78E]" : ""
                        }`}
                      />
                    </button>

                    {expanded && (
                      <ul
                        id={`mobile-sub-${entry.id}`}
                        className="mt-1 space-y-1 border-l border-[#C6A45C]/25 pl-4 ml-4 py-1"
                      >
                        {entry.items.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              aria-current={
                                pathname === sub.href ? "page" : undefined
                              }
                              className={`block rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                                pathname === sub.href
                                  ? "text-[#E1C78E]"
                                  : "text-[#E5E7EB]/80 hover:text-white"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}

              <div className="mt-4 border-t border-[#C6A45C]/20 pt-4">
                <Link
                  href="/contact"
                  className="font-nav flex w-full items-center justify-center gap-2 rounded-full bg-[#C6A45C] px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#081426] transition-colors hover:bg-[#E1C78E]"
                >
                  <span>Talk to Our Counsellors</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
