import { SITE_URL } from "@/config/site";

declare global {
  interface Window {
    rampify?: { trackConversion: (options: { label: string }) => void };
  }
}

export const COOKIE_PREFERENCES_KEY = "dv_cookie_preferences_v1";

const RAMPIFY_ORIGIN = "https://www.rampify.dev";
const RAMPIFY_SITE_ID = "77b4bdcf-c071-48b7-808e-29f6ee657ef4";

let loaded = false;

function isAnalyticsAllowed(): boolean {
  try {
    const saved = localStorage.getItem(COOKIE_PREFERENCES_KEY);
    return !saved || JSON.parse(saved).analytics !== false;
  } catch {
    return true;
  }
}

/**
 * Loads the visitor statistics script once, on the live domain only. It stays off for visitors
 * who switched analytics off, and on the JWT decoder, where people paste secret tokens.
 */
export function loadRampify(pathname: string) {
  if (
    loaded ||
    pathname === "/tools/jwt-decoder" ||
    window.location.hostname !== new URL(SITE_URL).hostname ||
    !navigator.sendBeacon ||
    !isAnalyticsAllowed()
  ) {
    return;
  }
  loaded = true;

  // The script has no off switch, so a visitor who opts out later is respected here.
  const sendBeacon = navigator.sendBeacon.bind(navigator);
  navigator.sendBeacon = (url, data) =>
    String(url).startsWith(RAMPIFY_ORIGIN) && !isAnalyticsAllowed() ? false : sendBeacon(url, data);

  const script = document.createElement("script");
  script.src = `${RAMPIFY_ORIGIN}/tracker.js`;
  script.dataset.siteId = RAMPIFY_SITE_ID;
  document.head.append(script);
}

/** Sends only the label. Standard labels: https://www.rampify.dev/docs/conversion-tracking */
export function recordConversion(
  label: "contact" | "contact_whatsapp" | "contact_phone" | "contact_email" | "signup_newsletter",
) {
  window.rampify?.trackConversion({ label });
}
