import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  createLead,
  readLeads,
  updateLeadStatus,
  type LeadStatus,
} from "@/lib/leads";
import { getStaffSession } from "@/lib/staffAuth";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const VALID_STATUSES: LeadStatus[] = [
  "New",
  "Contacted",
  "Interested",
  "Follow-up",
  "Converted",
];

function clean(value: unknown, max = 300): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function GET() {
  const session = await getStaffSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const leads = await readLeads();
  return NextResponse.json({ ok: true, leads });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = clean(body.name, 120);
    const phone = clean(body.phone, 40);
    const email = clean(body.email, 160);
    const interestedCollege =
      clean(body.interestedCollege, 160) || "General / Undecided";
    const course = clean(body.course, 160) || "General Guidance";
    const preferredContactRaw = clean(body.preferredContact, 30);
    const preferredContact =
      preferredContactRaw === "Phone Call" || preferredContactRaw === "Email"
        ? preferredContactRaw
        : "WhatsApp";
    const message = clean(body.message, 2000);
    const consentGiven = body.consentGiven === true;
    const source = clean(body.source, 80) || "Smart Lead Popup";

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) fieldErrors.name = "Please enter your full name.";
    if (phone.length < 6) fieldErrors.phone = "Please enter a valid phone number.";
    if (!EMAIL_REGEX.test(email))
      fieldErrors.email = "Please enter a valid email address.";
    if (!consentGiven)
      fieldErrors.consentGiven = "Please provide consent before submitting.";

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { ok: false, error: "Please check the highlighted fields.", fieldErrors },
        { status: 400 }
      );
    }

    const { lead, duplicate } = await createLead({
      name,
      phone,
      email,
      interestedCollege,
      course,
      preferredContact,
      message,
      consentGiven,
      source,
    });

    if (!duplicate) {
      const smtpHost = process.env.SMTP_HOST?.trim();
      const smtpUser = process.env.SMTP_USER?.trim();
      const smtpPass = process.env.SMTP_PASS?.trim();
      const recipient =
        process.env.CONTACT_RECIPIENT_EMAIL?.trim() ||
        "myrasolutions01@gmail.com";

      if (smtpHost && smtpUser && smtpPass && recipient) {
        try {
          const port = Number(process.env.SMTP_PORT || "587");
          const transporter = nodemailer.createTransport({
            host: smtpHost,
            port,
            secure: process.env.SMTP_SECURE === "true" || port === 465,
            auth: { user: smtpUser, pass: smtpPass },
          });
          await transporter.sendMail({
            from: process.env.SMTP_FROM?.trim() || smtpUser,
            to: recipient,
            replyTo: email,
            subject: `[MYRA New Lead ${lead.referenceId}] ${interestedCollege}`,
            text: [
              `Reference ID: ${lead.referenceId}`,
              `Name: ${name}`,
              `Phone: ${phone}`,
              `Email: ${email}`,
              `Interested College: ${interestedCollege}`,
              `Course: ${course}`,
              `Preferred Contact: ${preferredContact}`,
              `Source: ${source}`,
              "",
              message || "(No additional message)",
            ].join("\n"),
          });
        } catch (err) {
          console.error("Lead email notification failed:", err);
        }
      }
    }

    return NextResponse.json({
      ok: true,
      duplicate,
      referenceId: lead.referenceId,
      message:
        "Thank you! Your counselling request has been received by MYRA Educational Services.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to submit lead right now." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const session = await getStaffSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { id?: string; status?: LeadStatus };
    if (!body.id || !body.status || !VALID_STATUSES.includes(body.status)) {
      return NextResponse.json(
        { ok: false, error: "Invalid lead ID or status." },
        { status: 400 }
      );
    }

    const updated = await updateLeadStatus(body.id, body.status);
    if (!updated) {
      return NextResponse.json(
        { ok: false, error: "Lead not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, lead: updated });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to update lead." },
      { status: 500 }
    );
  }
}
