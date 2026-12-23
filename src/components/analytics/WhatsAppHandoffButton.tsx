"use client";

import type { ReactNode } from "react";
import { trackContactAction, type AnalyticsVertical } from "@/lib/analytics/gtag";
import { notifyWhatsAppClick } from "@/lib/analytics/whatsappNotify";

/**
 * Opens WhatsApp with the details the visitor sent in a form. It is a button, not a link,
 * because analytics scripts record the full address of every link that is clicked.
 */
export function WhatsAppHandoffButton({
  url,
  sourcePage,
  vertical,
  className,
  children,
}: {
  url: string;
  sourcePage: string;
  vertical?: AnalyticsVertical;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={(event) => {
        notifyWhatsAppClick({
          sourcePage,
          ctaLabel: event.currentTarget.textContent?.trim(),
          href: url,
        });
        trackContactAction("whatsapp", sourcePage, vertical);
        window.open(url, "_blank", "noopener,noreferrer");
      }}
      className={className}
    >
      {children}
    </button>
  );
}
