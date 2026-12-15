import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getAnalyticsSummary } from "@/lib/analytics";
import { getStaffSession } from "@/lib/staffAuth";

export async function GET(request: Request) {
  const session = await getStaffSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const from = searchParams.get("from") || undefined;
  const to = searchParams.get("to") || undefined;

  const summary = await getAnalyticsSummary(from, to);
  return NextResponse.json({ ok: true, summary });
}

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET?.trim();
  const session = await getStaffSession();

  const isCronAuthorized =
    Boolean(cronSecret) && authHeader === `Bearer ${cronSecret}`;

  if (!session && !isCronAuthorized) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const today = new Date().toISOString().slice(0, 10);
  const summary = await getAnalyticsSummary(today, today);

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const recipient =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() ||
    process.env.STAFF_ADMIN_EMAIL?.trim();

  if (!smtpHost || !smtpUser || !smtpPass || !recipient) {
    return NextResponse.json({
      ok: true,
      emailSent: false,
      summary,
      note: "SMTP not configured; summary returned without email.",
    });
  }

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
      subject: `[MYRA Daily Visitor Analytics] ${today}`,
      text: [
        `MYRA Educational Services — Daily Visitor Summary (${today})`,
        "",
        `Total Page Views: ${summary.totalPageViews}`,
        `Unique Sessions: ${summary.uniqueSessions}`,
        `Mobile Views: ${summary.mobileViews}`,
        `Desktop Views: ${summary.desktopViews}`,
        "",
        "Top Colleges Viewed:",
        ...summary.topColleges.map((c) => `- ${c.slug}: ${c.views}`),
        "",
        "Traffic Sources:",
        ...summary.trafficSources.map((s) => `- ${s.source}: ${s.views}`),
      ].join("\n"),
    });

    return NextResponse.json({ ok: true, emailSent: true, summary });
  } catch (err) {
    console.error("Daily analytics email error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to send analytics summary email." },
      { status: 500 }
    );
  }
}
