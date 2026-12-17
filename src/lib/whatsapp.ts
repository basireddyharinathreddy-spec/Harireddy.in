/**
 * Validates a WhatsApp business number (international format, 7–15 digits, not all zeros)
 * and builds a properly encoded `https://wa.me/NUMBER?text=...` URL.
 */
export function normalizeWhatsAppNumber(rawNumber?: string | null): string {
  if (!rawNumber) return "";
  return rawNumber.replace(/\D/g, "");
}

export function isValidWhatsAppNumber(rawNumber?: string | null): boolean {
  const digits = normalizeWhatsAppNumber(rawNumber);
  return digits.length >= 7 && digits.length <= 15 && !/^0+$/.test(digits);
}

export function getWhatsAppUrl(
  rawNumber?: string | null,
  message?: string
): string | null {
  if (!isValidWhatsAppNumber(rawNumber)) {
    return null;
  }
  const digits = normalizeWhatsAppNumber(rawNumber);
  if (!message) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
