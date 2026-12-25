import {
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  Bus,
  Calendar,
  ExternalLink,
  Globe,
  Home,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FavouriteButton } from "@/components/colleges/FavouriteButton";
import { JoyUniversityProfileView } from "@/components/colleges/JoyUniversityProfileView";
import { MarwadiUniversityProfileView } from "@/components/colleges/MarwadiUniversityProfileView";
import { PartnerUniversityProfileView } from "@/components/colleges/PartnerUniversityProfileView";
import { KaveryProfileView } from "@/components/colleges/KaveryProfileView";
import { SGUProfileView } from "@/components/colleges/SGUProfileView";
import { SJUProfileView } from "@/components/colleges/SJUProfileView";
import { SanskritiUniversityProfileView } from "@/components/colleges/SanskritiUniversityProfileView";
import { UniversityProfileView } from "@/components/colleges/UniversityProfileView";
import { StudentEnquiryForm } from "@/components/enquiries/StudentEnquiryForm";
import { FaqAccordion } from "@/components/support/FaqAccordion";
import { getPublishedCollegeBySlug, getPublishedColleges } from "@/lib/db";

export const dynamic = "force-dynamic";

interface CollegeProfilePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CollegeProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const college = await getPublishedCollegeBySlug(slug);
  if (!college) {
    return { title: "College Not Found" };
  }
  if (college.slug === "marwadi-university") {
    return {
      title:
        "Marwadi University Rajkot – Courses, Fees, Admissions & Placements | MYRA",
      description:
        "Explore Marwadi University, Rajkot, Gujarat (NAAC A+ Accredited & Centre of Excellence). View verified UG, PG, Diploma & PhD courses, placements, campus facilities, and enquire through MYRA Educational Services.",
      alternates: {
        canonical: "/colleges/marwadi-university",
      },
      openGraph: {
        title:
          "Marwadi University Rajkot – Courses, Fees, Admissions & Placements | MYRA",
        description:
          "Explore Marwadi University, Rajkot, Gujarat (NAAC A+ Accredited). Enquire through MYRA Educational Services.",
        url: "/colleges/marwadi-university",
        type: "website",
      },
    };
  }
  if (college.slug === "st-joseph-university") {
    return {
      title:
        "St. Joseph University Chennai – Courses, Fees, Admissions & Placements | MYRA",
      description:
        "Explore St. Joseph University (SJU), Chennai (DMI Foundations) at Palanchur, NH-48. View verified UG & PG courses, eligibility, campus facilities, and enquire through MYRA Educational Services.",
      alternates: {
        canonical: "/colleges/st-joseph-university",
      },
      openGraph: {
        title:
          "St. Joseph University Chennai – Courses, Fees, Admissions & Placements | MYRA",
        description:
          "Explore St. Joseph University (SJU), Chennai (DMI Foundations) at Palanchur, NH-48. Enquire through MYRA Educational Services.",
        url: "/colleges/st-joseph-university",
        type: "website",
      },
    };
  }
  return {
    title: college.name,
    description: college.short_description,
  };
}

export default async function CollegeProfilePage({
  params,
}: CollegeProfilePageProps) {
  const { slug } = await params;
  const [college, allColleges] = await Promise.all([
    getPublishedCollegeBySlug(slug),
    getPublishedColleges(),
  ]);

  if (!college) {
    notFound();
  }

  if (
    ["col-04", "col-09", "col-10", "col-11"].includes(college.id) &&
    college.university_details
  ) {
    return (
      <PartnerUniversityProfileView
        college={college}
        allColleges={allColleges}
      />
    );
  }

  if (college.id === "col-08" && college.university_details) {
    return (
      <MarwadiUniversityProfileView
        college={college}
        allColleges={allColleges}
      />
    );
  }

  if (college.id === "col-07" && college.university_details) {
    return <SJUProfileView college={college} allColleges={allColleges} />;
  }

  if (college.id === "col-06") {
    return <KaveryProfileView college={college} allColleges={allColleges} />;
  }

  if (college.id === "col-05" && college.university_details) {
    return <SGUProfileView college={college} allColleges={allColleges} />;
  }

  if (college.id === "col-03" && college.university_details) {
    return (
      <SanskritiUniversityProfileView
        college={college}
        allColleges={allColleges}
      />
    );
  }

  if (college.id === "col-02" && college.university_details) {
    return (
      <JoyUniversityProfileView college={college} allColleges={allColleges} />
    );
  }

  if (college.university_details) {
    return (
      <UniversityProfileView college={college} allColleges={allColleges} />
    );
  }

  return (
    <>
      {/* A. COLLEGE OVERVIEW */}
      <section className="border-b border-[#C6A45C]/25 bg-gradient-to-br from-[#050C18] via-[#081426] to-[#17263D] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/colleges"
            className="font-nav inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#E1C78E] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Explore Colleges</span>
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-nav inline-flex items-center gap-1.5 rounded-full border border-[#C6A45C]/40 bg-[#050C18]/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E1C78E]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C6A45C]" />
                  {college.verification_status}
                </span>
                <span className="font-nav rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-[#E5E7EB]">
                  {college.institution_type}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-white shadow-xs">
                  {college.logo_url ? (
                    <Image
                      src={college.logo_url}
                      alt={`${college.name} logo`}
                      width={64}
                      height={64}
                      className="h-full w-full object-contain p-1.5"
                    />
                  ) : (
                    <span className="font-serif text-lg font-bold text-[#A88743]">
                      {college.slug.replace("college-", "C")}
                    </span>
                  )}
                </div>
                <div>
                  <h1 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                    {college.name}
                  </h1>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#E5E7EB]/80">
                    <MapPin className="h-4 w-4 text-[#C6A45C]" />
                    <span>{college.location}</span>
                  </p>
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#E5E7EB]/80">
                {college.short_description}
              </p>

              {/* Verification Audit Metadata */}
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-xs text-[#AEB7C4]">
                <span>
                  Last Verified:{" "}
                  <strong className="text-white">
                    {college.last_verified_date || "Awaiting Verification"}
                  </strong>
                </span>
                <span>
                  Official Source:{" "}
                  {college.source_url ? (
                    <a
                      href={college.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#E1C78E] underline"
                    >
                      <span>View Source</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <strong className="text-white">
                      Awaiting Verification
                    </strong>
                  )}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#enquiry"
                  className="font-nav rounded-full bg-[#C6A45C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#081426] transition-colors hover:bg-[#E1C78E]"
                >
                  Enquire About This College
                </a>
                <Link
                  href={`/compare?colleges=${college.slug}`}
                  className="font-nav rounded-full border border-[#C6A45C]/45 bg-[#17263D]/70 px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#17263D]"
                >
                  Compare College
                </Link>
                <FavouriteButton
                  slug={college.slug}
                  collegeName={college.name}
                  variant="pill"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-beige-100 bg-beige-100 shadow-xl">
                <Image
                  src={college.campus_image_url}
                  alt={college.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN PROFILE BODY */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {/* B. ABOUT THE COLLEGE */}
          <div id="about" className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
                About the College
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
                Institutional Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-charcoal-800/80">
                {college.about_text}
              </p>
            </div>

            {/* H. AFFILIATION AND ACCREDITATION */}
            <div className="lg:col-span-4">
              <div className="h-full rounded-2xl border border-beige-100 bg-ivory-50 p-6">
                <div className="flex items-center gap-2 text-rose-600">
                  <Award className="h-5 w-5" />
                  <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                    Affiliation &amp; Accreditation
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-800/80">
                  {college.affiliation_accreditation}
                </p>
              </div>
            </div>
          </div>

          {/* C, D, E, F: COURSES OFFERED, ELIGIBILITY, DURATION, FEE STRUCTURE */}
          <div id="courses">
            <span className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
              Academic Programs
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
              Courses Offered, Eligibility, Duration &amp; Fee Structure
            </h2>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-beige-100">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-ivory-50 text-xs font-semibold uppercase tracking-wider text-charcoal-900">
                  <tr>
                    <th className="px-5 py-4">Course &amp; Specialization</th>
                    <th className="px-5 py-4">Degree Level</th>
                    <th className="px-5 py-4">Duration</th>
                    <th className="px-5 py-4">Eligibility</th>
                    <th className="px-5 py-4">Tuition Fee</th>
                    <th className="px-5 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige-100 bg-white">
                  {college.courses.map((course) => (
                    <tr key={course.id}>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-charcoal-900">
                          {course.title}
                        </div>
                        <div className="mt-0.5 text-xs text-charcoal-800/70">
                          {course.specialization}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-charcoal-800/80">
                        {course.degree_level}
                      </td>
                      <td className="px-5 py-4 text-charcoal-800/80">
                        {course.duration}
                      </td>
                      <td className="px-5 py-4 text-charcoal-800/80">
                        {course.eligibility}
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-medium text-charcoal-900">
                          {course.fee?.tuition_fee || "Awaiting Verification"}
                        </div>
                        {course.fee?.fee_period && (
                          <div className="text-xs text-charcoal-800/65">
                            {course.fee.fee_period}
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-ivory-50 px-2.5 py-1 text-[11px] font-medium text-charcoal-900 ring-1 ring-beige-100">
                          {course.verification_status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* G. ADMISSION PROCESS */}
          <div
            id="admissions"
            className="rounded-3xl border border-beige-100 bg-ivory-50 p-7 sm:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
                  Admissions
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
                  Admission Process &amp; Important Dates
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-charcoal-900 ring-1 ring-beige-100">
                <Calendar className="h-3.5 w-3.5 text-rose-500" />
                Last Updated:{" "}
                {college.admission?.last_updated_date || "Awaiting Verification"}
              </span>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 ring-1 ring-beige-100">
                <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                  Admission Procedure
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-800/80">
                  {college.admission?.admission_process ||
                    "Awaiting Verification"}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 ring-1 ring-beige-100">
                <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                  Important Dates
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-800/80">
                  {college.admission?.important_dates ||
                    "Awaiting Verification"}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 ring-1 ring-beige-100">
                <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                  Required Documents
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-800/80">
                  {college.admission?.required_documents ||
                    "Awaiting Verification"}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 ring-1 ring-beige-100">
                <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                  Application Information
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-800/80">
                  {college.admission?.application_info ||
                    "Awaiting Verification"}
                </p>
              </div>
            </div>
          </div>

          {/* I, J, K: CAMPUS INFRASTRUCTURE, HOSTEL & TRANSPORT, PLACEMENT INFO */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-beige-100 bg-white p-6 shadow-2xs">
              <div className="flex items-center gap-2 text-rose-600">
                <Building2 className="h-5 w-5" />
                <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                  Campus Infrastructure
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-800/80">
                {college.facilities?.campus_infrastructure ||
                  "Awaiting Verification"}
              </p>
              <p className="mt-3 text-xs text-charcoal-800/65">
                Library &amp; Labs:{" "}
                {college.facilities?.library_labs || "Awaiting Verification"}
              </p>
            </div>

            <div className="rounded-2xl border border-beige-100 bg-white p-6 shadow-2xs">
              <div className="flex items-center gap-2 text-rose-600">
                <Home className="h-5 w-5" />
                <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                  Hostel &amp; Transport
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-800/80">
                <strong>Hostel:</strong>{" "}
                {college.facilities?.hostel_availability ||
                  "Awaiting Verification"}
              </p>
              <p className="mt-2 flex items-start gap-1.5 text-sm leading-relaxed text-charcoal-800/80">
                <Bus className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                <span>
                  <strong>Transport:</strong>{" "}
                  {college.facilities?.transport_availability ||
                    "Awaiting Verification"}
                </span>
              </p>
            </div>

            <div className="rounded-2xl border border-beige-100 bg-white p-6 shadow-2xs">
              <div className="flex items-center gap-2 text-rose-600">
                <BookOpen className="h-5 w-5" />
                <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                  Placement Information
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-800/80">
                {college.placement_info}
              </p>
            </div>
          </div>

          {/* L. COLLEGE GALLERY */}
          {college.gallery.length > 0 && (
            <div>
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
                Campus Visuals
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
                College Gallery
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {college.gallery.map((item) => (
                  <figure
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-beige-100 bg-ivory-50"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={item.image_url}
                        alt={item.caption || college.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    {item.caption && (
                      <figcaption className="px-4 py-3 text-xs text-charcoal-800/75">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* FREQUENTLY ASKED QUESTIONS */}
          <div className="border-t border-beige-100 pt-14">
            <span className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
              Institution FAQ
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900">
              Frequently Asked Questions
            </h2>
            <div className="mt-6">
              <FaqAccordion
                items={[
                  {
                    id: `${college.id}-faq-1`,
                    question: `How is the information for ${college.name} verified?`,
                    answer: `Current verification status: ${college.verification_status}. Official details are updated directly from verified institutional sources and regulatory disclosures.`,
                  },
                  {
                    id: `${college.id}-faq-2`,
                    question: `Where can I check course eligibility and fees for ${college.name}?`,
                    answer:
                      "Course-wise eligibility, duration, and tuition fees are listed in the Academic Programs table above. Fields marked Awaiting Verification are pending official confirmation.",
                  },
                  {
                    id: `${college.id}-faq-3`,
                    question: `How do I submit an enquiry for ${college.name}?`,
                    answer:
                      "Complete the College Enquiry form below. Your enquiry is recorded with a unique reference ID and linked directly to this institution.",
                  },
                ]}
              />
            </div>
          </div>

          {/* M & N: LOCATION/CONTACT DETAILS + STUDENT ENQUIRY FORM */}
          <div
            id="enquiry"
            className="grid items-start gap-10 border-t border-beige-100 pt-14 lg:grid-cols-12"
          >
            <div className="rounded-3xl border border-beige-100 bg-ivory-50 p-7 lg:col-span-5">
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">
                Location &amp; Contact
              </span>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-charcoal-900">
                Institution Contact Details
              </h2>

              <ul className="mt-6 space-y-4 text-sm text-charcoal-800/85">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <span>{college.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <span>{college.contact_email}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  <span>{college.contact_phone}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                  {college.website_url ? (
                    <a
                      href={college.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-rose-600 underline"
                    >
                      {college.website_url}
                    </a>
                  ) : (
                    <span>Awaiting Verification</span>
                  )}
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <StudentEnquiryForm
                colleges={allColleges}
                lockedCollegeId={college.id}
                heading={`Enquire About ${college.name}`}
                description="Your enquiry will be linked directly to this institution and any selected course."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
