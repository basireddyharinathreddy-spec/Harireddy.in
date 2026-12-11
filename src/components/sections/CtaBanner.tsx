import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { siteConfig } from "@/data/siteConfig";

interface CtaBannerProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function CtaBanner({
  heading = siteConfig.home.cta.heading,
  description = siteConfig.home.cta.description,
  buttonLabel = siteConfig.home.cta.buttonLabel,
  buttonHref = siteConfig.home.cta.buttonHref,
}: CtaBannerProps) {
  return (
    <section className="relative py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="bg-luxury-charcoal relative overflow-hidden rounded-3xl px-6 py-14 shadow-2xl sm:px-12 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-rose-500/25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full border border-rose-500/15"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="font-nav inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-rose-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                  MYRA Educational Services
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
                  {description}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href={buttonHref}
                  className="font-nav group inline-flex items-center gap-3 rounded-full bg-rose-500 px-8 py-4 text-xs font-semibold uppercase tracking-[0.08em] text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-900"
                >
                  <span>{buttonLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
