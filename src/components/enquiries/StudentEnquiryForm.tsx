"use client";

import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import type { FullCollegeProfile } from "@/types/platform";

interface StudentEnquiryFormProps {
  colleges: FullCollegeProfile[];
  lockedCollegeId?: string;
  defaultSchool?: string;
  defaultCourseId?: string;
  enquirySource?: string;
  heading?: string;
  description?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ENQUIRY_TYPES = [
  "Counselling Request",
  "Course & Eligibility Guidance",
  "Fee Information",
  "Hostel & Transport Details",
  "Start Admission Assistance",
];

export function StudentEnquiryForm({
  colleges,
  lockedCollegeId,
  defaultSchool = "",
  defaultCourseId = "",
  heading = "Student Enquiry Form",
  description = "Submit your academic preferences and our MYRA counselling team will assist you with verified college and admission details.",
}: StudentEnquiryFormProps) {
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [interestedCollegeId, setInterestedCollegeId] = useState(
    lockedCollegeId || colleges[0]?.id || ""
  );
  const [preferredSchool, setPreferredSchool] = useState(defaultSchool);
  const [interestedCourseId, setInterestedCourseId] = useState(defaultCourseId);
  const [qualification, setQualification] = useState("");
  const [yearOfPassing, setYearOfPassing] = useState("");
  const [enquiryType, setEnquiryType] = useState("Counselling Request");
  const [message, setMessage] = useState("");
  const [consentToContact, setConsentToContact] = useState(true);
  const [website, setWebsite] = useState("");

  useEffect(() => {
    if (defaultSchool) setPreferredSchool(defaultSchool);
  }, [defaultSchool]);

  useEffect(() => {
    if (defaultCourseId) setInterestedCourseId(defaultCourseId);
  }, [defaultCourseId]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const selectedCollege = useMemo(
    () => colleges.find((c) => c.id === interestedCollegeId),
    [colleges, interestedCollegeId]
  );

  const availableSchools = useMemo(
    () => selectedCollege?.university_details?.schools ?? [],
    [selectedCollege]
  );

  const availableCourses = useMemo(() => {
    const courses = selectedCollege?.courses ?? [];
    if (!preferredSchool) return courses;
    const filtered = courses.filter((c) => c.school_name === preferredSchool);
    return filtered.length > 0 ? filtered : courses;
  }, [preferredSchool, selectedCollege]);

  function validate() {
    const next: Record<string, string> = {};
    if (studentName.trim().length < 2)
      next.studentName = "Please enter student full name.";
    if (mobileNumber.trim().length < 6)
      next.mobileNumber = "Please enter a valid mobile number.";
    if (!EMAIL_REGEX.test(email.trim()))
      next.email = "Please enter a valid email address.";
    if (message.trim().length < 5)
      next.message = "Please enter your enquiry message.";
    if (!consentToContact)
      next.consentToContact =
        "Please consent to be contacted by MYRA Educational Services.";
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setServerError(null);

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName,
          parentName,
          mobileNumber,
          whatsappNumber,
          email,
          state,
          city,
          interestedCollegeId,
          preferredSchool,
          interestedCourseId,
          qualification,
          yearOfPassing,
          enquiryType,
          message,
          consentToContact,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
        referenceId?: string;
        whatsappDelivered?: boolean;
        message?: string;
      };

      if (!res.ok || !data.ok || !data.whatsappDelivered) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(
          data.error ||
            "Unable to deliver your enquiry via WhatsApp right now."
        );
        return;
      }

      setSuccess({
        referenceId: data.referenceId || "MYRA-SAVED",
        message:
          data.message ||
          "Thank you for choosing MYRA Educational Services. Your enquiry has been sent directly to our counselling team on WhatsApp.",
      });
      setStudentName("");
      setParentName("");
      setMobileNumber("");
      setWhatsappNumber("");
      setEmail("");
      setState("");
      setCity("");
      setQualification("");
      setYearOfPassing("");
      setMessage("");
    } catch {
      setServerError("Network error while submitting enquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-charcoal-900">
          Enquiry Sent to MYRA
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal-800/85">
          {success.message}
        </p>
        <div className="mt-4 inline-block rounded-xl border border-emerald-200 bg-white px-5 py-2.5 text-xs font-semibold text-charcoal-900">
          Enquiry Reference Number:{" "}
          <span className="text-rose-600">{success.referenceId}</span>
        </div>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setSuccess(null)}
            className="font-nav rounded-full border border-charcoal-900/20 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-wider text-charcoal-900 hover:bg-ivory-50"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-beige-100 bg-white p-6 shadow-xs sm:p-8">
      <h3 className="font-serif text-2xl font-semibold text-charcoal-900 sm:text-3xl">
        {heading}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-charcoal-800/75">
        {description}
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enq-student-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              Student Full Name <span className="text-rose-600">*</span>
            </label>
            <input
              id="enq-student-name"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Student full name"
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
            {errors.studentName && (
              <p className="mt-1 text-xs text-rose-600">{errors.studentName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="enq-parent-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              Parent / Guardian Name (Optional)
            </label>
            <input
              id="enq-parent-name"
              type="text"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder="Parent or guardian name"
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="enq-mobile"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              Mobile Number <span className="text-rose-600">*</span>
            </label>
            <input
              id="enq-mobile"
              type="tel"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
            {errors.mobileNumber && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.mobileNumber}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enq-whatsapp"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              WhatsApp Number (Optional)
            </label>
            <input
              id="enq-whatsapp"
              type="tel"
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="enq-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              Email Address <span className="text-rose-600">*</span>
            </label>
            <input
              id="enq-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enq-state"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              State
            </label>
            <input
              id="enq-state"
              type="text"
              value={state}
              onChange={(e) => setState(e.target.value)}
              placeholder="e.g., Maharashtra"
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="enq-city"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              City
            </label>
            <input
              id="enq-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g., Nashik"
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enq-college"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              Preferred College
            </label>
            <select
              id="enq-college"
              value={interestedCollegeId}
              disabled={Boolean(lockedCollegeId)}
              onChange={(e) => {
                setInterestedCollegeId(e.target.value);
                setPreferredSchool("");
                setInterestedCourseId("");
              }}
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none disabled:opacity-75"
            >
              <option value="">General / Undecided</option>
              {colleges.map((col) => (
                <option key={col.id} value={col.id}>
                  {col.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="enq-school"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              Preferred Academic School
            </label>
            {availableSchools.length > 0 ? (
              <select
                id="enq-school"
                value={preferredSchool}
                onChange={(e) => {
                  setPreferredSchool(e.target.value);
                  setInterestedCourseId("");
                }}
                className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
              >
                <option value="">All Schools / Undecided</option>
                {availableSchools.map((sch) => (
                  <option key={sch.id} value={sch.name}>
                    {sch.name}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id="enq-school"
                type="text"
                value={preferredSchool}
                onChange={(e) => setPreferredSchool(e.target.value)}
                placeholder="e.g., Engineering, Management, Law"
                className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
              />
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enq-course"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              Preferred Course
            </label>
            <select
              id="enq-course"
              value={interestedCourseId}
              onChange={(e) => setInterestedCourseId(e.target.value)}
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            >
              <option value="">General / Undecided</option>
              {availableCourses.map((crs) => (
                <option key={crs.id} value={crs.id}>
                  {crs.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="enq-type"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              Enquiry Type
            </label>
            <select
              id="enq-type"
              value={enquiryType}
              onChange={(e) => setEnquiryType(e.target.value)}
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            >
              {ENQUIRY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enq-qual"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              Current Qualification
            </label>
            <input
              id="enq-qual"
              type="text"
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              placeholder="e.g., 12th Science / Graduate"
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="enq-yop"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
            >
              Year of Passing
            </label>
            <input
              id="enq-yop"
              type="text"
              value={yearOfPassing}
              onChange={(e) => setYearOfPassing(e.target.value)}
              placeholder="e.g., 2026"
              className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="enq-message"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-900"
          >
            Message / Questions <span className="text-rose-600">*</span>
          </label>
          <textarea
            id="enq-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask about eligibility, 2026–27 fees, scholarships, hostel, or counselling..."
            className="w-full rounded-xl border border-beige-100 bg-ivory-50/70 px-4 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
          )}
        </div>

        <label className="flex items-start gap-2.5 text-xs text-charcoal-800/85">
          <input
            type="checkbox"
            checked={consentToContact}
            onChange={(e) => setConsentToContact(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-beige-100 text-rose-600 focus:ring-rose-500"
          />
          <span>
            I consent to be contacted by MYRA Educational Services via phone,
            WhatsApp, or email regarding my educational enquiry and admission
            guidance.
          </span>
        </label>
        {errors.consentToContact && (
          <p className="text-xs text-rose-600">{errors.consentToContact}</p>
        )}

        {serverError && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="font-nav inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-all hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Submit Enquiry</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
