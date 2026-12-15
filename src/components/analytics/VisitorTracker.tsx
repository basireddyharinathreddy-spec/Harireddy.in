"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { Suspense, useEffect } from "react";

const GA4_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim() || "";

function getOrCreateSessionId(): string {
  try {
    const existing = sessionStorage.getItem("myra_visitor_session");
    if (existing) return existing;
    const created = `sess-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem("myra_visitor_session", created);
    return created;
  } catch {
    return `sess-${Date.now()}`;
  }
}

function getTrafficSource(): string {
  try {
    if (!document.referrer) return "Direct";
    const url = new URL(document.referrer);
    if (url.hostname === window.location.hostname) return "Internal";
    return url.hostname;
  } catch {
    return "Direct";
  }
}

function TrackerInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/staff-portal")) return;

    const sessionId = getOrCreateSessionId();
    const deviceType = window.innerWidth < 768 ? "mobile" : "desktop";
    const collegeMatch = pathname.match(/^\/colleges\/([^/]+)/);
    const collegeSlug = collegeMatch ? collegeMatch[1] : undefined;
    const courseName = searchParams.get("course") || undefined;
    const trafficSource = getTrafficSource();

    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId,
        path: pathname,
        collegeSlug,
        courseName,
        deviceType,
        trafficSource,
      }),
      keepalive: true,
    }).catch(() => {});

    if (GA4_ID && typeof window !== "undefined") {
      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void })
        .gtag;
      if (typeof gtag === "function") {
        gtag("config", GA4_ID, { page_path: pathname });
      }
    }
  }, [pathname, searchParams]);

  return null;
}

export function VisitorTracker() {
  return (
    <>
      {GA4_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="afterInteractive"
          />
          <Script id="myra-ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA4_ID}');`}
          </Script>
        </>
      )}
      <Suspense fallback={null}>
        <TrackerInner />
      </Suspense>
    </>
  );
}
