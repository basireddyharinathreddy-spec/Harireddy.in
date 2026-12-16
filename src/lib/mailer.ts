import nodemailer from "nodemailer";

export interface SendMyraEmailInput {
  subject: string;
  text: string;
  replyTo?: string;
}

export interface SendMyraEmailResult {
  ok: boolean;
  configured: boolean;
  provider?: "resend" | "smtp";
  error?: string;
}

const DEFAULT_RECIPIENT = "myrasolutions01@gmail.com";

export async function sendMyraNotificationEmail(
  input: SendMyraEmailInput
): Promise<SendMyraEmailResult> {
  const recipient =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() || DEFAULT_RECIPIENT;

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const fromAddress =
      process.env.RESEND_FROM?.trim() ||
      "MYRA Educational Services <onboarding@resend.dev>";

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: input.replyTo || undefined,
          subject: input.subject,
          text: input.text,
        }),
      });

      if (!response.ok) {
        const errBody = await response.text().catch(() => "");
        console.error(
          `Resend email delivery failed (${response.status}):`,
          errBody.slice(0, 300)
        );
        return {
          ok: false,
          configured: true,
          provider: "resend",
          error: `Email delivery failed via Resend (status ${response.status}).`,
        };
      }

      return { ok: true, configured: true, provider: "resend" };
    } catch (err) {
      console.error("Resend email delivery error:", err);
      return {
        ok: false,
        configured: true,
        provider: "resend",
        error: "Network error while sending email via Resend.",
      };
    }
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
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
        replyTo: input.replyTo,
        subject: input.subject,
        text: input.text,
      });

      return { ok: true, configured: true, provider: "smtp" };
    } catch (err) {
      console.error("SMTP email delivery error:", err);
      return {
        ok: false,
        configured: true,
        provider: "smtp",
        error: "Email delivery failed via SMTP.",
      };
    }
  }

  console.error(
    "Email delivery skipped: neither RESEND_API_KEY nor SMTP_HOST/SMTP_USER/SMTP_PASS is configured."
  );
  return {
    ok: false,
    configured: false,
    error:
      "Email service is not configured on the server (set RESEND_API_KEY or SMTP credentials in Vercel Environment Variables).",
  };
}
