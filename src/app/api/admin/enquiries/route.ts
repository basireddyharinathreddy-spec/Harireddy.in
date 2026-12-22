import { NextResponse } from "next/server";
import { appendAdminLog, getAdminSession, hasRole } from "@/lib/adminAuth";
import { deleteEnquiry, readDatabase, updateEnquiryRecord } from "@/lib/db";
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
  const from = searchParams.get("from") || "";
  const to = searchParams.get("to") || "";

  const db = await readDatabase();
  let enquiries = [...(db.enquiries || [])].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  if (q) {
    enquiries = enquiries.filter(
      (e) =>
        e.student_name.toLowerCase().includes(q) ||
        e.mobile_number.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.reference_id.toLowerCase().includes(q)
    );
  }
  if (status !== "All") {
    enquiries = enquiries.filter((e) => e.status === status);
  }
  if (college !== "All") {
    enquiries = enquiries.filter((e) => e.interested_college_name === college);
  }
  if (from) {
    const fromTime = new Date(from).getTime();
    if (!Number.isNaN(fromTime)) {
      enquiries = enquiries.filter((e) => new Date(e.created_at).getTime() >= fromTime);
    }
  }
  if (to) {
    const toTime = new Date(`${to}T23:59:59.999Z`).getTime();
    if (!Number.isNaN(toTime)) {
      enquiries = enquiries.filter((e) => new Date(e.created_at).getTime() <= toTime);
    }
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
      follow_up_date?: string;
      internal_notes?: string;
    };

    if (!body.id || (body.status && !VALID_STATUSES.includes(body.status))) {
      return NextResponse.json({ error: "Invalid enquiry update payload." }, { status: 400 });
    }

    const updated = await updateEnquiryRecord(
      body.id,
      {
        status: body.status,
        follow_up_date: body.follow_up_date,
        internal_notes: body.internal_notes,
        note_entry: body.notes,
      },
      session!.email
    );
    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    await appendAdminLog(
      session!,
      "ENQUIRY_UPDATE",
      body.id,
      body.status ? `Status changed to ${body.status}` : "Updated enquiry notes/follow-up"
    );

    return NextResponse.json({ ok: true, enquiry: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update enquiry." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!hasRole(session, ["SUPER_ADMIN", "ENQUIRY_MANAGER"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id")?.trim();
    if (!id) {
      return NextResponse.json({ error: "Enquiry ID is required." }, { status: 400 });
    }

    const deleted = await deleteEnquiry(id);
    if (!deleted) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    await appendAdminLog(session!, "ENQUIRY_DELETE", id, "Enquiry manually deleted");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete enquiry." }, { status: 500 });
  }
}
