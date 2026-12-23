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
