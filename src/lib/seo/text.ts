/** Shorten a long headline for the <title> tag (the site template appends " | dieVekter"). */
export function toSeoTitle(headline: string, max = 50): string {
  const clean = headline.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;

  // Prefer a natural break: the part before the first colon / dash / pipe when it is long enough.
  const head = clean.split(/\s*[:|–—]\s+/)[0];
  if (head.length >= 24 && head.length <= max) return head;

  const base = head.length > max ? head : clean;
  const cut = base.slice(0, max + 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 20 ? lastSpace : max).replace(/[\s,&:;–—-]+$/, "")}…`;
}

/** Keep meta descriptions inside the ~160 character snippet window, cutting at a word boundary. */
export function toSeoDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : max - 1).replace(/[\s,;:–—-]+$/, "")}…`;
}
