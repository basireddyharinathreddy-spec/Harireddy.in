const INR_FORMATTER = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/**
 * Extracts all fee amounts from a raw database fee string (e.g. "₹5,00,000 – ₹6,40,000 (4 Years)")
 * and returns ONLY the highest fee formatted in Indian currency (e.g. "₹6,40,000").
 * If no valid numeric fee is available, returns "Fee Details Awaited".
 */
export function formatHighestFee(
  rawFee?: string | null,
  fallbackLabel = "Fee Details Awaited"
): string {
  if (!rawFee) return fallbackLabel;

  const trimmed = rawFee.trim();
  if (
    !trimmed ||
    /awaiting/i.test(trimmed) ||
    /subject to/i.test(trimmed) ||
    /as per/i.test(trimmed) ||
    /contact/i.test(trimmed)
  ) {
    return fallbackLabel;
  }

  // Strip parenthetical year/duration notes like "(4 Years)" or "(2026–27)"
  const cleaned = trimmed.replace(/\([^)]*\)/g, " ");

  const amounts: number[] = [];

  // Match explicit Rupee-prefixed numbers (supports "₹1,60,000" and "₹2.75L")
  const rupeeRegex = /₹\s*([\d,]+(?:\.\d+)?)\s*(L|Lakh|Lakhs)?/gi;
  let match: RegExpExecArray | null;
  while ((match = rupeeRegex.exec(cleaned)) !== null) {
    const num = Number(match[1].replace(/,/g, ""));
    if (!Number.isFinite(num) || num <= 0) continue;
    const isLakh = Boolean(match[2]);
    amounts.push(isLakh ? Math.round(num * 100000) : Math.round(num));
  }

  // Fallback: match plain 4+ digit numbers if no ₹ symbol was included
  if (amounts.length === 0) {
    const plainRegex = /\b([\d,]{4,})\b/g;
    while ((match = plainRegex.exec(cleaned)) !== null) {
      const num = Number(match[1].replace(/,/g, ""));
      if (!Number.isFinite(num) || num < 1000) continue;
      if (num >= 2020 && num <= 2035) continue; // ignore academic years
      amounts.push(Math.round(num));
    }
  }

  if (amounts.length === 0) {
    return "Fee Details Awaited";
  }

  const maxAmount = Math.max(...amounts);
  return INR_FORMATTER.format(maxAmount);
}
