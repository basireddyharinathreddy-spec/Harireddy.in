import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "MYRA Admin Portal",
  description: "Private administration portal for MYRA Educational Services.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory-50 text-charcoal-900">
      {children}
    </div>
  );
}
