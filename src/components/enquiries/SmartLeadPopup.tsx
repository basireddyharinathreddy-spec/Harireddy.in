"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Loader2, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";

const DISMISS_KEY = "myra_lead_popup_dismissed_at";
const COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

const COLLEGES_LIST = [
  "Sandip University, Nashik",
  "JOY University",
  "Sanskriti University",
  "Guru Nanak Institutions",
  "Sanjay Ghodawat University",
  "The Kavery Engineering College",
  "General / Undecided",
];

export function SmartLeadPopup() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interestedCollege, setInterestedCollege] = useState(COLLEGES_LIST[0]);
  const [course, setCourse] = useState("");
  const [preferredContact, setPreferredContact] = useState<
    "WhatsApp" | "Phone Call" | "Email"
  >("WhatsApp");
  const [consentGiven, setConsentGiven] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (pathname.startsWith("/staff-portal")) return;
    try {
      const raw = localStorage.getItem(DISMISS_KEY);
      if (raw && Date.now() - Number(raw) < COOLDOWN_MS) {
        return;
      }
      const timer = setTimeout(() => setOpen(true), 18000);
      return () => clearTimeout(timer);
    } catch {
      return;
    }
  }, [pathname]);

  function handleDismiss() {
    setOpen(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {}
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (phone.trim().length < 6) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!consentGiven) {
      setError("Please provide consent before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          interestedCollege,
          course: course.trim() || "General Guidance",
          preferredContact,
          consentGiven,
          source: "Smart Lead Popup",
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit your request.");
        return;
      }
      setSubmittedRef(data.referenceId || "MYRA-LEAD");
      try {
        localStorage.setItem(DISMISS_KEY, String(Date.now()));
      } catch {}
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="false"
          aria-label="Request Admission Counselling"
          className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-md overflow-hidden rounded-3xl border border-[#C6A45C]/40 bg-white shadow-2xl sm:bottom-6 sm:right-6"
        >
          <div className="flex items-center justify-between bg-[#081426] px-5 py-4 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#C6A45C]" aria-hidden="true" />
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.12em] text-[#E1C78E]">
                Free Admission Counselling
              </span>
            </div>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close counselling popup"
              className="rounded-lg p-1 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-5">
            {submittedRef ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#081426]">
                  Request Received
                </h3>
                <p className="mt-1.5 text-xs text-slate-600">
                  Reference: <strong>{submittedRef}</strong>. Our MYRA
                  counsellors will reach out via {preferredContact}.
                </p>
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="font-nav mt-4 rounded-full bg-[#081426] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <p className="text-xs leading-relaxed text-slate-600">
                  Need help choosing the right college or course? Request a
                  callback from MYRA Educational Services.
                </p>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Student Full Name *"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-[#081426] focus:border-[#C6A45C] focus:bg-white focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile Number *"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-[#081426] focus:border-[#C6A45C] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-[#081426] focus:border-[#C6A45C] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <select
                    aria-label="Interested College"
                    value={interestedCollege}
                    onChange={(e) => setInterestedCollege(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-[#081426] focus:border-[#C6A45C] focus:bg-white focus:outline-none"
                  >
                    {COLLEGES_LIST.map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    placeholder="Interested Course"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-[#081426] focus:border-[#C6A45C] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-600">
                  <span>Preferred:</span>
                  {(["WhatsApp", "Phone Call", "Email"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPreferredContact(m)}
                      className={`rounded-full px-2.5 py-1 font-medium transition-colors ${
                        preferredContact === m
                          ? "bg-[#081426] text-[#E1C78E]"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <label className="flex items-start gap-2 text-[11px] text-slate-600">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300"
                  />
                  <span>
                    I consent to MYRA Educational Services contacting me
                    regarding admission guidance in accordance with our{" "}
                    <Link
                      href="/privacy-policy"
                      className="underline hover:text-[#081426]"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {error && <p className="text-[11px] text-red-600">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="font-nav inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#081426] transition-colors hover:bg-[#E1C78E] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Request Counselling</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
