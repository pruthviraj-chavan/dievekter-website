/**
 * Re-indents valid JSON without rewriting its values. JSON.stringify(JSON.parse(x)) silently
 * changes integers above 2^53 and drops duplicate keys; this keeps the text exactly as given.
 */
export function reindentJson(text: string, indent: string): string {
  let out = "";
  let depth = 0;
  let inString = false;
  const newline = () => (indent ? `\n${indent.repeat(depth)}` : "");

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inString) {
      out += ch;
      if (ch === "\\") {
        i += 1;
        out += text[i];
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (/\s/.test(ch)) continue;
    if (ch === '"') {
      inString = true;
      out += ch;
    } else if (ch === "{" || ch === "[") {
      const close = ch === "{" ? "}" : "]";
      let j = i + 1;
      while (/\s/.test(text[j] ?? "")) j += 1;
      if (text[j] === close) {
        out += ch + close;
        i = j;
      } else {
        depth += 1;
        out += ch + newline();
      }
    } else if (ch === "}" || ch === "]") {
      depth -= 1;
      out += newline() + ch;
    } else if (ch === ",") {
      out += ch + newline();
    } else if (ch === ":") {
      out += indent ? ": " : ":";
    } else {
      out += ch;
    }
  }
  return out;
}

export function decodeJwt(token: string): {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
} {
  const parts = token.trim().replace(/^Bearer\s+/i, "").split(".");
  if (parts.length === 5) {
    throw new Error("This is an encrypted token (JWE). It cannot be read without its key.");
  }
  if (parts.length !== 3) {
    throw new Error(`A signed JWT has 3 parts separated by dots. This text has ${parts.length}.`);
  }
  const decode = (part: string, name: string) => {
    try {
      const binary = atob(part.replace(/-/g, "+").replace(/_/g, "/"));
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch {
      throw new Error(`The ${name} is not valid Base64URL-encoded JSON.`);
    }
  };
  return { header: decode(parts[0], "header"), payload: decode(parts[1], "payload") };
}

export function uuidV7(now = Date.now()): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  let ms = now;
  for (let i = 5; i >= 0; i -= 1) {
    bytes[i] = ms % 256;
    ms = Math.floor(ms / 256);
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x70;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export interface CidrInfo {
  network: string;
  broadcast: string;
  first: string;
  last: string;
  mask: string;
  wildcard: string;
  total: number;
  usable: number;
  scope: string;
}

export function parseCidr(input: string): CidrInfo {
  const match = input.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
  if (!match) throw new Error("Enter an IPv4 range such as 10.0.0.0/16.");
  const octets = match.slice(1, 5).map(Number);
  const prefix = Number(match[5]);
  if (octets.some((o) => o > 255)) throw new Error("Each part of the address must be 0 to 255.");
  if (prefix > 32) throw new Error("The prefix length must be 0 to 32.");

  const ip = octets.reduce((acc, o) => acc * 256 + o, 0);
  const total = 2 ** (32 - prefix);
  const network = Math.floor(ip / total) * total;
  const broadcast = network + total - 1;
  const toIp = (n: number) =>
    [24, 16, 8, 0].map((shift) => Math.floor(n / 2 ** shift) % 256).join(".");
  // /31 (RFC 3021) and /32 have no separate network and broadcast address
  const reserved = prefix <= 30 ? 1 : 0;

  const within = (base: number, size: number) => network >= base && broadcast < base + 2 ** (32 - size);
  const addr = (a: number, b = 0) => a * 2 ** 24 + b * 2 ** 16;
  const isPrivate =
    within(addr(10), 8) || within(addr(172, 16), 12) || within(addr(192, 168), 16);
  const scope = isPrivate
    ? "Private (RFC 1918)"
    : within(addr(127), 8)
      ? "Loopback"
      : within(addr(169, 254), 16)
        ? "Link-local"
        : within(addr(100, 64), 10)
          ? "Shared, used for carrier NAT (RFC 6598)"
          : "Not a private range";

  return {
    network: toIp(network),
    broadcast: toIp(broadcast),
    first: toIp(network + reserved),
    last: toIp(broadcast - reserved),
    mask: toIp(2 ** 32 - total),
    wildcard: toIp(total - 1),
    total,
    usable: total - 2 * reserved,
    scope,
  };
}
