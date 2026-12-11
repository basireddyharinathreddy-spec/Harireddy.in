import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing the use of the MYRA Educational Services website and advisory enquiries.",
};

export default function TermsAndConditionsPage() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-royal-700">
          Legal &amp; Compliance
        </span>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-navy-900">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Last updated: {siteConfig.brand.copyrightYear} •{" "}
          {siteConfig.brand.name} (Customizable Policy Template)
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-600 sm:text-base">
          <div>
            <h2 className="text-lg font-semibold text-navy-900">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing and using the {siteConfig.brand.name} website, you
              agree to comply with these Terms &amp; Conditions and all
              applicable laws and regulations.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-navy-900">
              2. Educational Guidance Scope
            </h2>
            <p className="mt-2">
              Content provided on this website is for general informational and
              educational guidance purposes. Specific consultation scope,
              timelines, and deliverables are confirmed directly with students
              or families during formal onboarding.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-navy-900">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              All brand elements, copy, visual layouts, and materials published
              on this website belong to {siteConfig.brand.name} unless otherwise
              noted and may not be reproduced without permission.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-navy-900">
              4. Questions
            </h2>
            <p className="mt-2">
              For questions regarding these terms, please visit our{" "}
              <Link href="/contact" className="font-medium text-royal-700 underline">
                Contact Us
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
