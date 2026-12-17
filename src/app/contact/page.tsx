import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal, TextReveal } from "@/components/ui/MotionPrimitives";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with MYRA Educational Services for trusted educational guidance, student support, and academic pathway enquiries.",
};

interface ContactPageProps {
  searchParams: Promise<{ subject?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolvedParams = await searchParams;
  const initialSubject =
    typeof resolvedParams.subject === "string" ? resolvedParams.subject : "";

  const { contact, contactPage } = siteConfig;
  const whatsappUrl = getWhatsAppUrl(
    contact.whatsappNumberDigits,
    contact.whatsappDefaultMessage
  );

  return (
    <>
      {/* Hero */}
      <section className="bg-luxury-ivory border-b border-beige-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="font-nav inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <span>{contactPage.eyebrow}</span>
            </div>
          </Reveal>
          <TextReveal
            as="h1"
            text={contactPage.heading}
            className="mt-5 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-charcoal-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          />
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal-800/80 sm:text-xl">
              {contactPage.subheading}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form & Details Grid */}
      <section className="bg-surface-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Form */}
            <Reveal className="lg:col-span-7">
              <ContactForm initialSubject={initialSubject} />
            </Reveal>

            {/* Contact Details & WhatsApp */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal delay={0.08}>
                <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-8">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-royal-700">
                    Direct Channels
                  </span>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-navy-900">
                    Contact Information
                  </h2>

                  <ul className="mt-6 space-y-5 text-sm">
                    <li className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Business Email
                        </p>
                        <a
                          href={`mailto:${contact.email}`}
                          className="mt-0.5 block break-all font-medium text-navy-900 hover:text-royal-700"
                        >
                          {contact.email}
                        </a>
                        {contact.emailIsPlaceholder && (
                          <span className="mt-1 inline-block text-[11px] text-slate-500">
                            Editable placeholder — set{" "}
                            <code>NEXT_PUBLIC_BUSINESS_EMAIL</code>
                          </span>
                        )}
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                        <Phone className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Phone Number
                        </p>
                        {contact.phoneHref ? (
                          <a
                            href={contact.phoneHref}
                            className="mt-0.5 block font-medium text-navy-900 hover:text-royal-700"
                          >
                            {contact.phoneDisplay}
                          </a>
                        ) : (
                          <p className="mt-0.5 font-medium text-slate-600">
                            {contact.phoneDisplay}
                          </p>
                        )}
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Office Address
                        </p>
                        <p className="mt-0.5 leading-relaxed text-slate-700">
                          {contact.officeAddress}
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                        <Clock className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Consultation Hours
                        </p>
                        <div className="mt-1 space-y-0.5 text-sm font-semibold text-navy-900">
                          <p>Monday – Sunday</p>
                          <p>9:00 AM – 6:00 PM</p>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          Our education counsellors are available throughout the week to guide students and parents with personalised college admissions assistance.
                        </p>
                      </div>
                    </li>
                  </ul>

                  {/* Verified WhatsApp Contact Button */}
                  <div className="mt-7 border-t border-slate-100 pt-6">
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat on WhatsApp with MYRA Educational Services"
                        className="flex w-full items-center justify-center gap-2.5 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-700"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    ) : (
                      <div className="rounded-2xl border border-slate-200 bg-surface-50 p-4">
                        <div className="flex items-center gap-2.5 text-sm font-semibold text-navy-900">
                          <MessageCircle className="h-4 w-4 text-emerald-600" />
                          <span>WhatsApp Direct Contact</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          Set a verified business number in{" "}
                          <code className="rounded bg-white px-1 py-0.5 text-[11px]">
                            NEXT_PUBLIC_WHATSAPP_NUMBER
                          </code>{" "}
                          to activate the live WhatsApp button.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>

              {/* Google Maps Location */}
              <Reveal delay={0.14}>
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-royal-700" />
                      <h3 className="text-sm font-semibold text-navy-900">
                        Google Maps Location
                      </h3>
                    </div>
                    {contact.googleMapsDirectUrl && (
                      <a
                        href={contact.googleMapsDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-royal-700 hover:underline"
                      >
                        <span>Open Map</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  {contact.googleMapsEmbedUrl ? (
                    <iframe
                      title="MYRA Educational Services Office Location"
                      src={contact.googleMapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-64 w-full border-0"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center bg-surface-50 p-6 text-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900/8 text-navy-900">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <p className="mt-3 text-sm font-semibold text-navy-900">
                        MYRA Educational Services
                      </p>
                      <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-600">
                        {contact.officeAddress}
                      </p>
                      {contact.googleMapsDirectUrl && (
                        <a
                          href={contact.googleMapsDirectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-royal-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-royal-800"
                        >
                          <span>Get Directions</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
