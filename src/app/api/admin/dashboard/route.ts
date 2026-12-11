import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  addGalleryImage,
  getAllCollegesAdmin,
  markAllNotificationsRead,
  readDatabase,
  updateEnquiryRecord,
  upsertCollege,
  upsertCourseWithFee,
} from "@/lib/db";
import type { EnquiryStatus } from "@/types/platform";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [colleges, db] = await Promise.all([
    getAllCollegesAdmin(),
    readDatabase(),
  ]);

  return NextResponse.json({
    ok: true,
    colleges,
    enquiries: db.enquiries,
    notifications: db.notifications ?? [],
  });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const action = body.action;

    if (action === "update_college" || action === "create_college") {
      const collegePayload = body.college as {
        id?: string;
        slug: string;
        name: string;
        [key: string]: unknown;
      };
      const facilitiesPayload = body.facilities as
        | Record<string, unknown>
        | undefined;
      const admissionPayload = body.admission as
        | Record<string, unknown>
        | undefined;

      if (!collegePayload?.slug || !collegePayload?.name) {
        return NextResponse.json(
          { ok: false, error: "College slug and name are required." },
          { status: 400 }
        );
      }

      const updated = await upsertCollege(
        collegePayload,
        facilitiesPayload,
        admissionPayload
      );
      return NextResponse.json({ ok: true, college: updated });
    }

    if (action === "upsert_course") {
      const coursePayload = body.course as {
        id?: string;
        college_id: string;
        title: string;
        [key: string]: unknown;
      };
      const feePayload = body.fee as Record<string, unknown> | undefined;

      if (!coursePayload?.college_id || !coursePayload?.title) {
        return NextResponse.json(
          { ok: false, error: "College ID and course title are required." },
          { status: 400 }
        );
      }

      const course = await upsertCourseWithFee(coursePayload, feePayload);
      return NextResponse.json({ ok: true, course });
    }

    if (action === "add_gallery") {
      const collegeId = String(body.college_id || "");
      const imageUrl = String(body.image_url || "");
      const caption = String(body.caption || "");
      if (!collegeId || !imageUrl) {
        return NextResponse.json(
          { ok: false, error: "College ID and image URL are required." },
          { status: 400 }
        );
      }
      const item = await addGalleryImage(collegeId, imageUrl, caption);
      return NextResponse.json({ ok: true, item });
    }

    if (action === "update_enquiry_status" || action === "update_enquiry") {
      const id = String(body.id || "");
      const status = body.status
        ? (String(body.status) as EnquiryStatus)
        : undefined;
      const valid: EnquiryStatus[] = [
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
      if (!id || (status && !valid.includes(status))) {
        return NextResponse.json(
          { ok: false, error: "Valid enquiry ID and status required." },
          { status: 400 }
        );
      }
      const updated = await updateEnquiryRecord(
        id,
        {
          status,
          assigned_staff:
            typeof body.assigned_staff === "string"
              ? body.assigned_staff
              : undefined,
          follow_up_date:
            typeof body.follow_up_date === "string"
              ? body.follow_up_date
              : undefined,
          internal_notes:
            typeof body.internal_notes === "string"
              ? body.internal_notes
              : undefined,
          note_entry:
            typeof body.note_entry === "string" ? body.note_entry : undefined,
        },
        session.email
      );
      if (!updated) {
        return NextResponse.json(
          { ok: false, error: "Enquiry not found." },
          { status: 404 }
        );
      }
      return NextResponse.json({ ok: true, enquiry: updated });
    }

    if (action === "mark_notifications_read") {
      await markAllNotificationsRead();
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json(
      { ok: false, error: "Unsupported admin action." },
      { status: 400 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to save changes." },
      { status: 500 }
    );
  }
}
