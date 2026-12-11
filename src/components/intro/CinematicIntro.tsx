"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const INTRO_STORAGE_KEY = "myra_intro_played";
const INTRO_DURATION_MS = 5000;
const EXIT_START_MS = 4350;

const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CinematicIntro() {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<"checking" | "playing" | "exiting" | "done">(
    "checking"
  );

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    delete document.documentElement.dataset.myraIntro;
    setPhase("done");
  }, []);

  const handleSkip = useCallback(() => {
    if (phase === "exiting" || phase === "done") return;
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
    setPhase("exiting");
    window.setTimeout(() => {
      delete document.documentElement.dataset.myraIntro;
      setPhase("done");
    }, 380);
  }, [phase]);

  useEffect(() => {
    const prefersReduced =
      shouldReduceMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let alreadyPlayed = false;
    try {
      alreadyPlayed = sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
    } catch {
      alreadyPlayed = false;
    }

    if (prefersReduced || alreadyPlayed) {
      finishIntro();
      return;
    }

    setPhase("playing");
    document.documentElement.dataset.myraIntro = "active";

    const exitTimer = window.setTimeout(() => {
      setPhase((current) => (current === "playing" ? "exiting" : current));
    }, EXIT_START_MS);

    const completeTimer = window.setTimeout(() => {
      finishIntro();
    }, INTRO_DURATION_MS);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
      delete document.documentElement.dataset.myraIntro;
    };
  }, [finishIntro, shouldReduceMotion]);

  useEffect(() => {
    if (phase !== "playing") return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleSkip();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSkip, phase]);

  if (phase === "checking" || phase === "done") {
    return null;
  }

  const isExiting = phase === "exiting";

  return (
    <AnimatePresence>
      <motion.div
        key="myra-cinematic-intro"
        role="dialog"
        aria-modal="true"
        aria-label="MYRA Educational Services Intro"
        initial={{ opacity: 1, scale: 1 }}
        animate={
          isExiting
            ? { opacity: 0, scale: 1.045 }
            : { opacity: 1, scale: 1 }
        }
        transition={{
          duration: isExiting ? 0.65 : 0.3,
          ease: CINEMATIC_EASE,
        }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0A0B0D] px-6 select-none"
      >
        {/* 0-1s: Deep charcoal-black atmosphere & radial vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 46%, rgba(44, 33, 28, 0.55) 0%, rgba(18, 19, 22, 0.92) 48%, #070809 100%)",
          }}
        />

        {/* Subtle ambient film-like grain / atmospheric depth */}
        <div
          aria-hidden="true"
          className="myra-intro-atmosphere pointer-events-none absolute inset-0 opacity-35"
        />

        {/* 0-1s: Soft rose-gold center illumination */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.35 }}
          animate={{ opacity: [0, 0.85, 0.68], scale: [0.35, 1.05, 1] }}
          transition={{
            duration: 2.2,
            times: [0, 0.55, 1],
            ease: CINEMATIC_EASE,
          }}
          className="pointer-events-none absolute h-[280px] w-[280px] rounded-full sm:h-[420px] sm:w-[420px]"
          style={{
            background:
              "radial-gradient(circle, rgba(210,163,140,0.30) 0%, rgba(185,130,104,0.14) 38%, rgba(147,99,79,0.03) 65%, transparent 78%)",
            filter: "blur(24px)",
          }}
        />

        {/* Secondary warm copper halo pulsing gently behind the logo */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: [0, 0.5, 0.38], scale: [0.7, 1.15, 1.05] }}
          transition={{
            delay: 0.6,
            duration: 3.4,
            ease: CINEMATIC_EASE,
          }}
          className="pointer-events-none absolute h-[340px] w-[340px] rounded-full sm:h-[520px] sm:w-[520px]"
          style={{
            background:
              "radial-gradient(circle, rgba(185,130,104,0.16) 0%, rgba(147,99,79,0.06) 45%, transparent 72%)",
            filter: "blur(40px)",
          }}
        />

        {/* 1-2s: Sophisticated horizontal light trails */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: [0, 0.75, 0], scaleX: [0, 1, 1.25] }}
          transition={{
            delay: 0.9,
            duration: 1.5,
            times: [0, 0.45, 1],
            ease: CINEMATIC_EASE,
          }}
          className="pointer-events-none absolute top-[43%] h-px w-[min(86vw,560px)]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(185,130,104,0.2) 20%, rgba(235,198,178,0.9) 50%, rgba(185,130,104,0.2) 80%, transparent 100%)",
            boxShadow: "0 0 18px rgba(210, 163, 140, 0.55)",
          }}
        />

        {/* Center Brand Stage */}
        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Official MYRA MV Logo Container (exact aspect ratio 401:296) */}
          <div className="relative w-[220px] sm:w-[290px] md:w-[320px] aspect-[401/296]">
            {/* 1-2s: MV Monogram Reveal (top 60% of official logo) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{
                delay: 0.95,
                duration: 1.05,
                ease: CINEMATIC_EASE,
              }}
              className="absolute inset-0 overflow-hidden"
              style={{
                clipPath: "inset(0 0 40% 0)",
              }}
            >
              <Image
                src="/images/myra-logo.png"
                alt="MYRA MV Monogram"
                fill
                priority
                sizes="(max-width: 640px) 220px, 320px"
                className="object-contain drop-shadow-[0_0_22px_rgba(210,163,140,0.4)]"
              />

              {/* Metallic rose-gold reflection sweep across MV monogram */}
              <motion.div
                aria-hidden="true"
                initial={{ x: "-130%", opacity: 0 }}
                animate={{ x: "145%", opacity: [0, 0.9, 0] }}
                transition={{
                  delay: 1.25,
                  duration: 1.15,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(244,218,204,0.38) 50%, transparent 100%)",
                  mixBlendMode: "screen",
                }}
              />
            </motion.div>

            {/* 2-3s: MYRA Wordmark Reveal (bottom 38% of official logo) */}
            <motion.div
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                delay: 1.95,
                duration: 0.95,
                ease: CINEMATIC_EASE,
              }}
              className="absolute inset-0 overflow-hidden"
              style={{
                clipPath: "inset(62% 0 0 0)",
              }}
            >
              <Image
                src="/images/myra-logo.png"
                alt="MYRA Wordmark"
                fill
                priority
                sizes="(max-width: 640px) 220px, 320px"
                className="object-contain"
                style={{
                  filter:
                    "brightness(3.75) sepia(0.32) saturate(1.15) hue-rotate(-12deg) drop-shadow(0 0 16px rgba(210,163,140,0.32))",
                }}
              />

              {/* Subtle metallic reflection sweep across MYRA wordmark */}
              <motion.div
                aria-hidden="true"
                initial={{ x: "-130%", opacity: 0 }}
                animate={{ x: "145%", opacity: [0, 0.75, 0] }}
                transition={{
                  delay: 2.25,
                  duration: 1.05,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(244,218,204,0.34) 50%, transparent 100%)",
                  mixBlendMode: "screen",
                }}
              />
            </motion.div>
          </div>

          {/* Rose-gold hairline divider */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.75 }}
            transition={{
              delay: 2.85,
              duration: 0.75,
              ease: CINEMATIC_EASE,
            }}
            className="mt-4 h-px w-36 origin-center sm:mt-5 sm:w-48"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #C6A45C 30%, #E1C78E 50%, #C6A45C 70%, transparent 100%)",
            }}
          />

          {/* 3-4s: Brand Identity — EDUCATIONAL SERVICES */}
          <div className="relative mt-4 overflow-hidden px-3 py-1 sm:mt-5">
            <motion.p
              initial={{
                opacity: 0,
                y: 8,
                letterSpacing: "0.56em",
              }}
              animate={{
                opacity: 1,
                y: 0,
                letterSpacing: "0.34em",
              }}
              transition={{
                delay: 2.95,
                duration: 0.95,
                ease: CINEMATIC_EASE,
              }}
              className="font-nav pl-[0.34em] text-[11px] font-medium uppercase text-[#E6CFC2] sm:text-xs md:text-sm"
            >
              EDUCATIONAL SERVICES
            </motion.p>

            {/* Warm rose-gold light sweep across subtitle */}
            <motion.div
              aria-hidden="true"
              initial={{ x: "-120%", opacity: 0 }}
              animate={{ x: "140%", opacity: [0, 0.85, 0] }}
              transition={{
                delay: 3.25,
                duration: 0.9,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(235,198,178,0.42) 50%, transparent 100%)",
              }}
            />
          </div>
        </div>

        {/* Skip Intro Button */}
        <motion.button
          type="button"
          onClick={handleSkip}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          aria-label="Skip intro animation"
          className="font-nav fixed bottom-6 right-6 z-20 inline-flex items-center gap-2 rounded-full border border-[#C6A45C]/45 bg-[#081426]/85 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#E5E7EB]/90 backdrop-blur-md transition-all duration-300 hover:border-[#E1C78E] hover:bg-[#17263D] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C] sm:bottom-8 sm:right-8"
        >
          <span>Skip Intro</span>
          <span aria-hidden="true" className="text-[#E1C78E]">
            →
          </span>
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
}
