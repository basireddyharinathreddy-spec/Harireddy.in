import { NextResponse } from "next/server";
import { appendAdminLog, getAdminSession, hasRole } from "@/lib/adminAuth";
import { readDatabase, updateEnquiryStatus } from "@/lib/db";
import type { EnquiryStatus } from "@/types/platform";

const VALID_STATUSES: EnquiryStatus[] = [
  "NEW",
  "CONTACTED",
  "COUNSELLING",
  "INTERESTED",
  "APPLICATION ASSISTANCE",
  "COMPLETED",
  "NOT INTERESTED",
  "CANCELLED",
  "FOLLOW-UP REQUIRED",
];

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const status = searchParams.get("status") || "All";
  const college = searchParams.get("college") || "All";

  const db = await readDatabase();
  let enquiries = [...(db.enquiries || [])].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  if (q) {
    enquiries = enquiries.filter(
      (e) =>
        e.student_name.toLowerCase().includes(q) ||
        e.mobile_number.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q)
    );
  }
  if (status !== "All") {
    enquiries = enquiries.filter((e) => e.status === status);
  }
  if (college !== "All") {
    enquiries = enquiries.filter((e) => e.interested_college_name === college);
  }

  return NextResponse.json({ enquiries });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!hasRole(session, ["SUPER_ADMIN", "ENQUIRY_MANAGER"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      status?: EnquiryStatus;
      notes?: string;
    };

    if (!body.id || !body.status || !VALID_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "Invalid enquiry update payload." }, { status: 400 });
    }

    const updated = await updateEnquiryStatus(body.id, body.status);
    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    await appendAdminLog(
      session!,
      "ENQUIRY_UPDATE",
      body.id,
      `Status changed to ${body.status}`
    );

    return NextResponse.json({ ok: true, enquiry: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update enquiry." }, { status: 500 });
  }
}
