"use client";

import { ArrowRight, Scale } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { FullCollegeProfile } from "@/types/platform";

interface CollegeComparatorProps {
  colleges: FullCollegeProfile[];
  initialSlugs?: string[];
}

export function CollegeComparator({
  colleges,
  initialSlugs = [],
}: CollegeComparatorProps) {
  const [slot1, setSlot1] = useState(
    initialSlugs[0] || colleges[0]?.slug || ""
  );
  const [slot2, setSlot2] = useState(
    initialSlugs[1] || colleges[1]?.slug || ""
  );
  const [slot3, setSlot3] = useState(initialSlugs[2] || "");

  const selected = useMemo(
    () =>
      [slot1, slot2, slot3]
        .filter(Boolean)
        .map((slug) => colleges.find((c) => c.slug === slug))
        .filter((c): c is FullCollegeProfile => Boolean(c)),
    [colleges, slot1, slot2, slot3]
  );

  const rows: {
    label: string;
    render: (c: FullCollegeProfile) => string;
  }[] = [
    { label: "Location", render: (c) => c.location },
    { label: "Institution Type", render: (c) => c.institution_type },
    {
      label: "Courses Offered",
      render: (c) =>
        c.courses.length > 0
          ? c.courses.map((cr) => cr.title).join(", ")
          : "Awaiting Verification",
    },
    {
      label: "Eligibility",
      render: (c) =>
        c.courses.length > 0
          ? c.courses.map((cr) => cr.eligibility).join(" • ")
          : "Awaiting Verification",
    },
    {
      label: "Tuition Fees",
      render: (c) =>
        c.courses.length > 0
          ? c.courses
              .map((cr) => cr.fee?.tuition_fee || "Awaiting Verification")
              .join(" • ")
          : "Awaiting Verification",
    },
    {
      label: "Course Duration",
      render: (c) =>
        c.courses.length > 0
          ? c.courses.map((cr) => cr.duration).join(" • ")
          : "Awaiting Verification",
    },
    {
      label: "Campus Facilities",
      render: (c) =>
        c.facilities?.campus_infrastructure || "Awaiting Verification",
    },
    {
      label: "Hostel Availability",
      render: (c) =>
        c.facilities?.hostel_availability || "Awaiting Verification",
    },
    {
      label: "Accreditation Information",
      render: (c) => c.affiliation_accreditation,
    },
    {
      label: "Verified Placement Info",
      render: (c) => c.placement_info,
    },
    {
      label: "Verification Status",
      render: (c) =>
        c.last_verified_date
          ? `${c.verification_status} (${c.last_verified_date})`
          : c.verification_status,
    },
  ];

  const selectClass =
    "mt-1.5 w-full rounded-xl border border-beige-100 bg-ivory-50 px-3.5 py-2.5 text-sm text-charcoal-900 focus:border-rose-500 focus:bg-white focus:outline-none";

  return (
    <div>
      {/* 3 College Selectors */}
      <div className="rounded-3xl border border-beige-100 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 text-rose-600">
          <Scale className="h-4 w-4" />
          <span className="font-nav text-xs font-semibold uppercase tracking-[0.14em]">
            Select Up to 3 Colleges to Compare
          </span>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            { label: "College 1", value: slot1, setter: setSlot1 },
            { label: "College 2", value: slot2, setter: setSlot2 },
            { label: "College 3 (Optional)", value: slot3, setter: setSlot3 },
          ].map((slot) => (
            <div key={slot.label}>
              <label className="font-nav block text-[11px] font-semibold uppercase tracking-wider text-charcoal-800/70">
                {slot.label}
              </label>
              <select
                value={slot.value}
                onChange={(e) => slot.setter(e.target.value)}
                className={selectClass}
              >
                <option value="">— None Selected —</option>
                {colleges.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Matrix */}
      {selected.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-beige-100 bg-white p-12 text-center">
          <p className="font-serif text-2xl font-semibold text-charcoal-900">
            Select at least one college above to begin comparison
          </p>
        </div>
      ) : (
        <div className="mt-10 overflow-x-auto rounded-3xl border border-beige-100 bg-white shadow-xs">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-beige-100 bg-ivory-50">
              <tr>
                <th className="w-56 px-6 py-5 font-nav text-xs font-semibold uppercase tracking-wider text-rose-600">
                  Comparison Criteria
                </th>
                {selected.map((college) => (
                  <th key={college.id} className="px-6 py-5">
                    <div className="font-serif text-xl font-semibold text-charcoal-900">
                      {college.name}
                    </div>
                    <Link
                      href={`/colleges/${college.slug}`}
                      className="font-nav mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-rose-600 hover:underline"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-beige-100">
              {rows.map((row) => (
                <tr key={row.label} className="hover:bg-ivory-50/50">
                  <td className="px-6 py-4 font-semibold text-charcoal-900">
                    {row.label}
                  </td>
                  {selected.map((college) => (
                    <td
                      key={`${row.label}-${college.id}`}
                      className="px-6 py-4 text-charcoal-800/80"
                    >
                      {row.render(college)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
