import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for MYRA Educational Services detailing how enquiry information is handled and protected.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-royal-700">
          Legal &amp; Compliance
        </span>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-navy-900">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Last updated: {siteConfig.brand.copyrightYear} •{" "}
          {siteConfig.brand.name} (Customizable Policy Template)
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-600 sm:text-base">
          <div>
            <h2 className="text-lg font-semibold text-navy-900">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an enquiry through our Contact Us form, we collect
              the contact details you voluntarily provide—such as your full
              name, email address, phone number, subject, and message—solely to
              respond to your request for educational guidance.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-navy-900">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              Information submitted to {siteConfig.brand.name} is used strictly
              to communicate with you regarding your enquiry, schedule requested
              consultations, and provide student support services. We do not
              sell or rent personal data to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-navy-900">
              3. Data Security &amp; Retention
            </h2>
            <p className="mt-2">
              We take reasonable administrative and technical measures to
              safeguard personal enquiries against unauthorized access or
              disclosure.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-navy-900">
              4. Contact Regarding Privacy
            </h2>
            <p className="mt-2">
              If you wish to update or delete enquiry details you previously
              shared, please contact us via{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-royal-700 underline"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or through our{" "}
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
