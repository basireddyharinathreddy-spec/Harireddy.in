import { mkdir, appendFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { sendMyraWhatsAppEnquiry } from "@/lib/whatsappCloud";

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function generateReferenceId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `MYRA-${datePart}-${randomPart}`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent reject for automated honeypot fills
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        referenceId: generateReferenceId(),
        deliveryMode: "filtered",
      });
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 40);
    const subject = sanitizeText(body.subject, 180);
    const message = sanitizeText(body.message, 4000);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }
    if (phone.length < 6) {
      fieldErrors.phone = "Please enter a valid phone number.";
    }
    if (subject.length < 3) {
      fieldErrors.subject = "Please enter or select a subject.";
    }
    if (message.length < 10) {
      fieldErrors.message =
        "Please share a brief message (at least 10 characters).";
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

    const referenceId = generateReferenceId();
    const submittedAt = new Date().toISOString();

    const record = {
      referenceId,
      submittedAt,
      fullName,
      email,
      phone,
      subject,
      message,
    };

    // Persist inquiry locally in .data/inquiries.jsonl for reliable auditability
    try {
      const dataDir = path.join(process.cwd(), ".data");
      await mkdir(dataDir, { recursive: true });
      await appendFile(
        path.join(dataDir, "inquiries.jsonl"),
        `${JSON.stringify(record)}\n`,
        "utf8"
      );
    } catch {
      // Non-fatal in read-only serverless runtimes; SMTP delivery still runs if configured
    }

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const recipient =
      process.env.CONTACT_RECIPIENT_EMAIL?.trim() ||
      process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim();

    if (smtpHost && smtpUser && smtpPass && recipient) {
      const port = Number(process.env.SMTP_PORT || "587");
      const secure = process.env.SMTP_SECURE === "true" || port === 465;

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const fromAddress =
        process.env.SMTP_FROM?.trim() ||
        `"MYRA Educational Services" <${smtpUser}>`;

      await transporter.sendMail({
        from: fromAddress,
        to: recipient,
        replyTo: email,
        subject: `[MYRA Enquiry ${referenceId}] ${subject}`,
        text: [
          `Reference ID: ${referenceId}`,
          `Submitted At: ${submittedAt}`,
          `Full Name: ${fullName}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          `Subject: ${subject}`,
          "",
          "Message:",
          message,
        ].join("\n"),
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; color: #0a1628;">
            <h2 style="margin-bottom: 4px;">New Enquiry — MYRA Educational Services</h2>
            <p style="color: #475569; font-size: 13px; margin-top: 0;">Reference: <strong>${escapeHtml(referenceId)}</strong></p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
            <p><strong>Full Name:</strong> ${escapeHtml(fullName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; background: #f8fafc; padding: 14px; border-radius: 8px;">${escapeHtml(message)}</p>
          </div>
        `,
      });
    }

    const waResult = await sendMyraWhatsAppEnquiry({
      studentName: fullName,
      phone,
      email,
      college: "General Enquiry",
      course: subject || "General Guidance",
      message,
    });

    if (!waResult.ok) {
      return NextResponse.json(
        {
          ok: false,
          referenceId,
          whatsappDelivered: false,
          whatsappConfigured: waResult.configured,
          error:
            waResult.error ||
            "WhatsApp Business Cloud API could not deliver this enquiry.",
        },
        { status: waResult.configured ? 502 : 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      whatsappDelivered: true,
      whatsappConfigured: true,
      whatsappMessageId: waResult.messageId,
      deliveryMode: smtpHost && smtpUser && smtpPass ? "smtp+whatsapp" : "whatsapp",
      message:
        "Thank you for contacting MYRA Educational Services. Your enquiry has been sent directly to our counselling team on WhatsApp.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not process your request right now. Please try again or reach us directly via email.",
      },
      { status: 500 }
    );
  }
}
