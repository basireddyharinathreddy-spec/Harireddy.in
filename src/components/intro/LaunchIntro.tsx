"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const SESSION_KEY = "myra_launch_intro_done";

export function LaunchIntro() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (
        shouldReduceMotion ||
        sessionStorage.getItem(SESSION_KEY) === "1"
      ) {
        delete document.documentElement.dataset.myraIntro;
        return;
      }

      setVisible(true);
      const timer = setTimeout(() => {
        sessionStorage.setItem(SESSION_KEY, "1");
        delete document.documentElement.dataset.myraIntro;
        setVisible(false);
      }, 3000);

      return () => clearTimeout(timer);
    } catch {
      delete document.documentElement.dataset.myraIntro;
    }
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="myra-launch-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#050C18] via-[#081426] to-[#17263D] px-6 text-center text-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(198,164,92,0.14),transparent_65%)]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <Image
              src="/images/myra-logo.png"
              alt="MYRA Educational Services"
              width={401}
              height={296}
              priority
              className="h-24 w-auto object-contain select-none sm:h-28 lg:h-32"
            />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="font-nav mt-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#E1C78E] sm:text-sm"
            >
              Educational Services
            </motion.p>
          </motion.div>

          <div className="relative mt-8 h-0.5 w-36 overflow-hidden rounded-full bg-white/15">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.8, ease: "linear" }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-[#C6A45C]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
