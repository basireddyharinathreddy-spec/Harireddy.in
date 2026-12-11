"use client";

import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { siteConfig } from "@/data/siteConfig";

interface ContactFormProps {
  initialSubject?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  website: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({ initialSubject = "" }: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    subject: initialSubject || siteConfig.contactPage.subjectOptions[0],
    message: "",
    website: "",
  });

  useEffect(() => {
    if (initialSubject) {
      setForm((prev) => ({ ...prev, subject: initialSubject }));
    }
  }, [initialSubject]);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  function validateClient(): FieldErrors {
    const next: FieldErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.phone.trim().length < 6) {
      next.phone = "Please enter a valid phone number.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please enter a subject.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please enter a message of at least 10 characters.";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setServerError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
        referenceId?: string;
        whatsappDelivered?: boolean;
        message?: string;
      };

      if (!response.ok || !data.ok || !data.whatsappDelivered) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(
          data.error ||
            "Unable to deliver your enquiry via WhatsApp right now."
        );
        return;
      }

      setSubmittedInfo({
        referenceId: data.referenceId || "MYRA-SUBMITTED",
        message:
          data.message ||
          "Thank you for contacting MYRA Educational Services. Your enquiry has been sent directly to our counselling team on WhatsApp.",
      });
      setForm({
        fullName: "",
        email: "",
        phone: "",
        subject: siteConfig.contactPage.subjectOptions[0],
        message: "",
        website: "",
      });
    } catch {
      setServerError(
        "Network error while sending your message. Please verify your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedInfo) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-8 text-navy-900 sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-serif text-2xl font-semibold text-navy-900">
          Enquiry Sent to MYRA
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
          {submittedInfo.message}
        </p>
        <p className="mt-4 inline-block rounded-lg border border-emerald-200 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-navy-900">
          Reference ID: {submittedInfo.referenceId}
        </p>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setSubmittedInfo(null)}
            className="rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-royal-700"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
    >
      <h2 className="font-serif text-2xl font-semibold text-navy-900 sm:text-3xl">
        Send Us a Message
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        Complete the form below and our team will respond to your educational
        enquiry.
      </p>

      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            aria-invalid={Boolean(errors.fullName)}
            className={`${inputBase} ${
              errors.fullName
                ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                : "border-slate-200 focus:border-royal-600 focus:ring-royal-600/20"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            className={`${inputBase} ${
              errors.email
                ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                : "border-slate-200 focus:border-royal-600 focus:ring-royal-600/20"
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
          >
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+1 (555) 000-0000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBase} ${
              errors.phone
                ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                : "border-slate-200 focus:border-royal-600 focus:ring-royal-600/20"
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
          )}
        </div>

        {/* Subject */}
        <div>
          <label
            htmlFor="subject"
            className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
          >
            Subject <span className="text-red-600">*</span>
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            list="myra-subject-suggestions"
            required
            placeholder="Select or enter enquiry subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            aria-invalid={Boolean(errors.subject)}
            className={`${inputBase} ${
              errors.subject
                ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                : "border-slate-200 focus:border-royal-600 focus:ring-royal-600/20"
            }`}
          />
          <datalist id="myra-subject-suggestions">
            {siteConfig.contactPage.subjectOptions.map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
          {errors.subject && (
            <p className="mt-1.5 text-xs text-red-600">{errors.subject}</p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="mt-5">
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
        >
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your academic goals, questions, or how MYRA Educational Services can support you..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          className={`${inputBase} resize-y ${
            errors.message
              ? "border-red-400 focus:border-red-500 focus:ring-red-200"
              : "border-slate-200 focus:border-royal-600 focus:ring-royal-600/20"
          }`}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          Your information is kept confidential and used only to respond to your
          enquiry.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2.5 rounded-full bg-navy-900 px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <Send className="h-4 w-4 text-gold-400" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
