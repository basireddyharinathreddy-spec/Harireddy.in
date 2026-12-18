import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { siteConfig } from "@/data/siteConfig";

const PARTNER_INSTITUTIONS = [
  { name: "Sandip University", href: "/colleges/sandip-university-nashik" },
  { name: "JOY University", href: "/colleges/joy-university" },
  { name: "Sanskriti University", href: "/colleges/sanskriti-university" },
  {
    name: "Sanjay Ghodawat University",
    href: "/colleges/sanjay-ghodawat-university",
  },
];

export function Footer() {
  const { contact, socialLinks, brand } = siteConfig;
  const activeSocials = socialLinks.filter((s) => s.isConfigured);

  return (
    <footer className="border-t border-[#C6A45C]/25 bg-[#050C18] text-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Top brand bar */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-center">
          <div>
            <BrandMark size="footer" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#AEB7C4]">
              MYRA Educational Services — Empowering families and students with
              transparent college discovery, verified academic information, and
              trusted admission guidance.
            </p>
          </div>
          <Link
            href="/contact"
            className="font-nav inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[#C6A45C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#081426] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E1C78E]"
          >
            <span>Connect with MYRA</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* 1. Navigation */}
          <div>
            <h3 className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-[#E1C78E]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/colleges"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Explore Colleges
                </Link>
              </li>
              <li>
                <Link
                  href="/techverse"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  MYRA TechVerse
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Find Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/compare"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Compare Colleges
                </Link>
              </li>
              <li>
                <Link
                  href="/admissions"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Admissions Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/techverse#programs"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Technology Programs
                </Link>
              </li>
              <li>
                <Link
                  href="/techverse#free-training"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Free Student Training
                </Link>
              </li>
              <li>
                <Link
                  href="/techverse#professional-courses"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Professional Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Contact MYRA
                </Link>
              </li>
            </ul>
          </div>

          {/* 2. College Discovery */}
          <div>
            <h3 className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-[#E1C78E]">
              Explore Institutions
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {PARTNER_INSTITUTIONS.map((inst) => (
                <li key={inst.href}>
                  <Link
                    href={inst.href}
                    className="text-[#AEB7C4] transition-colors hover:text-white"
                  >
                    {inst.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. About MYRA */}
          <div>
            <h3 className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-[#E1C78E]">
              About MYRA
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Company Introduction
                </Link>
              </li>
              <li>
                <Link
                  href="/our-approach"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Our Approach
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Counselling Services
                </Link>
              </li>
              <li>
                <Link
                  href="/student-support"
                  className="text-[#AEB7C4] transition-colors hover:text-white"
                >
                  Student Support &amp; FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Contact Information */}
          <div className="sm:col-span-2 lg:col-span-2">
            <h3 className="font-nav text-xs font-semibold uppercase tracking-[0.16em] text-[#E1C78E]">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A45C]" />
                {contact.emailHref ? (
                  <a
                    href={contact.emailHref}
                    className="break-all text-[#E5E7EB]/90 transition-colors hover:text-[#E1C78E]"
                  >
                    {contact.email}
                  </a>
                ) : (
                  <span className="text-[#AEB7C4]">{contact.email}</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A45C]" />
                {contact.phoneHref ? (
                  <a
                    href={contact.phoneHref}
                    className="text-[#E5E7EB]/90 transition-colors hover:text-[#E1C78E]"
                  >
                    {contact.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-[#AEB7C4]">{contact.phoneDisplay}</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A45C]" />
                {contact.googleMapsDirectUrl ? (
                  <a
                    href={contact.googleMapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#AEB7C4] transition-colors hover:text-[#F4E3B8]"
                  >
                    {contact.officeAddress}
                  </a>
                ) : (
                  <span className="text-[#AEB7C4]">{contact.officeAddress}</span>
                )}
              </li>
            </ul>

            {activeSocials.length > 0 && (
              <div id="follow-us" className="mt-6">
                <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E1C78E]">
                  Connect
                </p>
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {activeSocials.map((social) => (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-[#C6A45C] hover:text-[#E1C78E]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#AEB7C4] sm:flex-row">
          <p>
            Copyright © {brand.copyrightYear} {brand.name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#E1C78E]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[#E1C78E]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
