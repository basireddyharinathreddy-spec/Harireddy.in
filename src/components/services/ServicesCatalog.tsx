"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Info, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IconResolver } from "@/components/ui/IconResolver";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import type { ServiceItem } from "@/data/siteConfig";

interface ServicesCatalogProps {
  services: readonly ServiceItem[];
}

export function ServicesCatalog({ services }: ServicesCatalogProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedService(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedService ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedService]);

  return (
    <>
      <StaggerContainer className="grid gap-10 lg:grid-cols-2">
        {services.map((service) => (
          <StaggerItem key={service.id}>
            <article
              id={service.slug}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-royal-600/30 hover:shadow-xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-900">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-navy-900 shadow-md">
                    <IconResolver name={service.icon} className="h-5 w-5" />
                  </div>
                  {service.isPlaceholder && (
                    <span className="rounded-full border border-white/25 bg-navy-950/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-400 backdrop-blur-md">
                      Customizable Service Slot
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-navy-900 sm:text-[1.75rem]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.shortDescription}
                  </p>

                  <div className="mt-6">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-royal-700">
                      Key Benefits
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {service.benefits.map((benefit, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-surface-50 px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-600"
                  >
                    <span>Learn More</span>
                  </button>

                  <Link
                    href={`/contact?subject=${encodeURIComponent(service.title)}`}
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-royal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-royal-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-600"
                  >
                    <span>Enquire About This Service</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-surface-100 hover:text-navy-900"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                  <IconResolver name={selectedService.icon} className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-royal-700">
                  Service Overview
                </span>
              </div>

              <h3
                id="service-modal-title"
                className="mt-5 font-serif text-3xl font-semibold text-navy-900"
              >
                {selectedService.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {selectedService.fullDescription}
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-surface-50 p-5">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-900">
                  Included Benefits
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedService.benefits.map((b, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-royal-600/5 p-3.5 text-xs text-slate-600">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-royal-700" />
                <span>{selectedService.deliverablesNote}</span>
              </div>

              <div className="mt-7 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-surface-100"
                >
                  Close
                </button>
                <Link
                  href={`/contact?subject=${encodeURIComponent(selectedService.title)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-royal-700"
                >
                  <span>Contact Us About This</span>
                  <ArrowRight className="h-4 w-4 text-gold-400" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
