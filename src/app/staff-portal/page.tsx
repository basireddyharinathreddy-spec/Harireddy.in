import type { Metadata } from "next";
import { StaffDashboardClient } from "@/components/staff/StaffDashboardClient";

export const metadata: Metadata = {
  title: "Staff Portal — Visitor Analytics & Leads",
  robots: { index: false, follow: false },
};

export default function StaffPortalPage() {
  return <StaffDashboardClient />;
}
