import { NextResponse } from "next/server";
import { sendMyraWhatsAppEnquiry } from "@/lib/whatsappCloud";

interface WhatsAppEnquiryRequest {
  studentName?: unknown;
  phone?: unknown;
  email?: unknown;
  college?: unknown;
  course?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max = 300): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as WhatsAppEnquiryRequest;

    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, filtered: true });
    }

    const studentName = clean(body.studentName, 120);
    const phone = clean(body.phone, 40);
    const email = clean(body.email, 160);
    const college = clean(body.college, 160) || "General / Undecided";
    const course = clean(body.course, 160) || "General / Undecided";
    const message = clean(body.message, 3000);

    const fieldErrors: Record<string, string> = {};
    if (studentName.length < 2) {
      fieldErrors.studentName = "Please enter the student's full name.";
    }
    if (phone.length < 6) {
      fieldErrors.phone = "Please enter a valid mobile number.";
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }
    if (message.length < 5) {
      fieldErrors.message = "Please enter your enquiry message.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const result = await sendMyraWhatsAppEnquiry({
      studentName,
      phone,
      email,
      college,
      course,
      message,
    });

    if (!result.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: result.configured,
          error:
            result.error ||
            "Unable to deliver WhatsApp enquiry at this moment.",
        },
        { status: result.configured ? 502 : 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      messageId: result.messageId,
      deduplicated: Boolean(result.deduplicated),
    });
  } catch (error) {
    console.error("WhatsApp enquiry route error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "An unexpected error occurred while sending the WhatsApp enquiry.",
      },
      { status: 500 }
    );
  }
}
