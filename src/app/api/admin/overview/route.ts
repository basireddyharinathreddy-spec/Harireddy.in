import { NextResponse } from "next/server";
import { getAdminSession, readAdminStore } from "@/lib/adminAuth";
import { readDatabase } from "@/lib/db";
import { TECH_PROGRAMS } from "@/data/techverse";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [db, adminStore] = await Promise.all([readDatabase(), readAdminStore()]);

  const enquiries = db.enquiries || [];
  const totalEnquiries = enquiries.length;
  const newEnquiries = enquiries.filter((e) => e.status === "NEW").length;
  const contactedEnquiries = enquiries.filter((e) => e.status === "CONTACTED").length;
  const followUpEnquiries = enquiries.filter(
    (e) => e.status === "FOLLOW-UP REQUIRED" || e.status === "COUNSELLING"
  ).length;
  const convertedEnquiries = enquiries.filter((e) => e.status === "COMPLETED").length;

  return NextResponse.json({
    stats: {
      totalEnquiries,
      newEnquiries,
      contactedEnquiries,
      followUpEnquiries,
      convertedEnquiries,
      totalColleges: (db.colleges || []).length,
      totalCourses: (db.courses || []).length,
      totalTechVersePrograms: TECH_PROGRAMS.length,
    },
    recentLogs: adminStore.logs.slice(0, 10),
  });
}
