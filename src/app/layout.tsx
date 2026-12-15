import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import type { Metadata } from "next";
import { VisitorTracker } from "@/components/analytics/VisitorTracker";
import { SmartLeadPopup } from "@/components/enquiries/SmartLeadPopup";
import { LaunchIntro } from "@/components/intro/LaunchIntro";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: siteConfig.seo.defaultTitle,
    template: "%s | MYRA Educational Services",
  },
  description: siteConfig.seo.defaultDescription,
  keywords: [
    "MYRA Educational Services",
    "educational consultancy",
    "educational guidance",
    "academic advisory",
  ],
  openGraph: {
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    type: "website",
    siteName: siteConfig.brand.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r&&sessionStorage.getItem('myra_launch_intro_done')!=='1'){document.documentElement.dataset.myraIntro='pending';}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-charcoal-900 antialiased">
        <div data-myra-intro-root="">
          <LaunchIntro />
        </div>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-charcoal-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <VisitorTracker />
        <SmartLeadPopup />
      </body>
    </html>
  );
}
