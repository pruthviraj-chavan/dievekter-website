const UPI_ID = /^[a-z0-9._-]{2,256}@[a-z][a-z0-9]{1,63}$/i;

export function isValidUpiId(value: string): boolean {
  return UPI_ID.test(value.trim());
}

export function buildUpiLink({
  upiId,
  name,
  amount,
  note,
}: {
  upiId: string;
  name: string;
  amount?: string;
  note?: string;
}): string {
  const params = [`pa=${upiId.trim()}`, `pn=${encodeURIComponent(name.trim())}`];
  const value = Number(amount);
  if (amount && Number.isFinite(value) && value > 0) params.push(`am=${value.toFixed(2)}`);
  params.push("cu=INR");
  if (note?.trim()) params.push(`tn=${encodeURIComponent(note.trim())}`);
  return `upi://pay?${params.join("&")}`;
}

/** Returns digits in international format, or null. Ten-digit Indian mobiles get 91 added. */
export function normalizeWhatsAppNumber(input: string): string | null {
  const digits = input.replace(/\D/g, "").replace(/^0+/, "");
  if (/^[6-9]\d{9}$/.test(digits)) return `91${digits}`;
  return /^\d{8,15}$/.test(digits) && digits.length !== 10 ? digits : null;
}

export function buildWhatsAppLink(number: string, message: string): string {
  const text = message.trim();
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function buildUtmUrl(baseUrl: string, params: Record<string, string>): string | null {
  const raw = baseUrl.trim();
  if (!raw) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (!url.hostname.includes(".")) return null;
    for (const [key, value] of Object.entries(params)) {
      if (value.trim()) url.searchParams.set(key, value.trim());
      else url.searchParams.delete(key);
    }
    return url.toString();
  } catch {
    return null;
  }
}

/**
 * Turns a Google review link or a Place ID into the link that opens the review box.
 * Returns null for anything else, so that nobody prints a code that leads to the wrong place.
 */
export function buildGoogleReviewLink(input: string): string | null {
  const raw = input.trim();
  if (/^ChIJ[A-Za-z0-9_-]{15,}$/.test(raw)) {
    return `https://search.google.com/local/writereview?placeid=${raw}`;
  }
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    const isGoogle =
      ["g.page", "maps.app.goo.gl", "goo.gl", "share.google"].includes(host) ||
      /^([a-z]+\.)?google\.(com|co\.[a-z]{2}|[a-z]{2})$/.test(host);
    if (!isGoogle || url.pathname.length < 2) return null;
    url.protocol = "https:";
    return url.toString();
  } catch {
    return null;
  }
}
