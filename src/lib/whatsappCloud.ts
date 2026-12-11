export interface WhatsAppCloudEnquiryInput {
  studentName: string;
  phone: string;
  email: string;
  college: string;
  course: string;
  message: string;
}

export interface WhatsAppCloudResult {
  ok: boolean;
  configured: boolean;
  messageId?: string;
  deduplicated?: boolean;
  error?: string;
}

const DEFAULT_RECIPIENT = "919391338388";
const DEFAULT_API_VERSION = "v21.0";
const DEDUPE_TTL_MS = 60_000;

// In-memory idempotency cache to prevent duplicate sends on rapid retries
const recentSubmissions = new Map<string, { timestamp: number; messageId?: string }>();

function pruneRecentSubmissions(now: number) {
  for (const [key, entry] of recentSubmissions.entries()) {
    if (now - entry.timestamp > DEDUPE_TTL_MS) {
      recentSubmissions.delete(key);
    }
  }
}

function buildDedupeKey(input: WhatsAppCloudEnquiryInput): string {
  return [
    input.studentName.trim().toLowerCase(),
    input.phone.trim().toLowerCase(),
    input.email.trim().toLowerCase(),
    input.college.trim().toLowerCase(),
    input.course.trim().toLowerCase(),
    input.message.trim().toLowerCase(),
  ].join("|");
}

export function formatMyraEnquiryMessage(
  input: WhatsAppCloudEnquiryInput
): string {
  return [
    "New Student Enquiry – MYRA",
    "",
    `Student Name: ${input.studentName}`,
    `Phone: ${input.phone}`,
    `Email: ${input.email}`,
    `College: ${input.college}`,
    `Course: ${input.course}`,
    `Message: ${input.message}`,
  ].join("\n");
}

export function isWhatsAppCloudConfigured(): boolean {
  return Boolean(
    process.env.WHATSAPP_PHONE_NUMBER_ID?.trim() &&
      process.env.WHATSAPP_ACCESS_TOKEN?.trim()
  );
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function sendMyraWhatsAppEnquiry(
  input: WhatsAppCloudEnquiryInput
): Promise<WhatsAppCloudResult> {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const recipient = (
    process.env.WHATSAPP_RECIPIENT_NUMBER?.trim() || DEFAULT_RECIPIENT
  ).replace(/\D/g, "");
  const apiVersion =
    process.env.WHATSAPP_API_VERSION?.trim() || DEFAULT_API_VERSION;
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME?.trim();
  const templateLanguage =
    process.env.WHATSAPP_TEMPLATE_LANGUAGE?.trim() || "en";

  if (!phoneNumberId || !accessToken) {
    return {
      ok: false,
      configured: false,
      error:
        "WhatsApp Business Cloud API is not configured (missing WHATSAPP_PHONE_NUMBER_ID or WHATSAPP_ACCESS_TOKEN).",
    };
  }

  const now = Date.now();
  pruneRecentSubmissions(now);
  const dedupeKey = buildDedupeKey(input);
  const existing = recentSubmissions.get(dedupeKey);
  if (existing) {
    return {
      ok: true,
      configured: true,
      messageId: existing.messageId,
      deduplicated: true,
    };
  }

  const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;

  const payload = templateName
    ? {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipient,
        type: "template",
        template: {
          name: templateName,
          language: { code: templateLanguage },
          components: [
            {
              type: "body",
              parameters: [
                { type: "text", text: input.studentName },
                { type: "text", text: input.phone },
                { type: "text", text: input.email },
                { type: "text", text: input.college },
                { type: "text", text: input.course },
                { type: "text", text: input.message },
              ],
            },
          ],
        },
      }
    : {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipient,
        type: "text",
        text: {
          preview_url: false,
          body: formatMyraEnquiryMessage(input),
        },
      };

  const maxAttempts = 3;
  let lastError = "Failed to deliver WhatsApp enquiry.";

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => ({}))) as {
        messages?: Array<{ id?: string }>;
        error?: { message?: string; code?: number };
      };

      if (response.ok && data.messages?.[0]?.id) {
        const messageId = data.messages[0].id;
        recentSubmissions.set(dedupeKey, { timestamp: Date.now(), messageId });
        return {
          ok: true,
          configured: true,
          messageId,
        };
      }

      lastError =
        data.error?.message ||
        `WhatsApp Cloud API responded with status ${response.status}.`;

      // Do not retry 4xx client/auth/template errors (except 429 rate limit)
      if (response.status >= 400 && response.status < 500 && response.status !== 429) {
        return {
          ok: false,
          configured: true,
          error: lastError,
        };
      }
    } catch (err) {
      lastError =
        err instanceof Error
          ? err.message
          : "Network error contacting WhatsApp Cloud API.";
    }

    if (attempt < maxAttempts) {
      await sleep(300 * attempt);
    }
  }

  return {
    ok: false,
    configured: true,
    error: lastError,
  };
}
