"use client";

import type { ComponentType } from "react";
import dynamic from "next/dynamic";

const DocumentMaker = dynamic(() => import("./DocumentMaker").then((m) => m.DocumentMaker));

/** Loaded one by one, so that a page only downloads the code of its own tool. */
const COMPONENTS: Record<string, ComponentType> = {
  "gst-calculator": dynamic(() => import("./GstCalculator").then((m) => m.GstCalculator)),
  "gst-invoice-generator": () => <DocumentMaker kind="invoice" />,
  "quotation-maker": () => <DocumentMaker kind="quotation" />,
  "upi-qr-code-generator": dynamic(() => import("./UpiQrGenerator").then((m) => m.UpiQrGenerator)),
  "whatsapp-link-generator": dynamic(() =>
    import("./WhatsAppLinkGenerator").then((m) => m.WhatsAppLinkGenerator),
  ),
  "whatsapp-api-cost-calculator": dynamic(() =>
    import("./WhatsAppCostCalculator").then((m) => m.WhatsAppCostCalculator),
  ),
  "amount-in-words": dynamic(() => import("./AmountInWords").then((m) => m.AmountInWords)),
  "gst-number-validator": dynamic(() => import("./GstinValidator").then((m) => m.GstinValidator)),
  "payment-gateway-charges-calculator": dynamic(() =>
    import("./GatewayFeeCalculator").then((m) => m.GatewayFeeCalculator),
  ),
  "profit-margin-calculator": dynamic(() =>
    import("./ProfitMarginCalculator").then((m) => m.ProfitMarginCalculator),
  ),
  "barcode-generator": dynamic(() => import("./BarcodeGenerator").then((m) => m.BarcodeGenerator)),
  "utm-link-builder": dynamic(() => import("./UtmBuilder").then((m) => m.UtmBuilder)),
  "json-formatter": dynamic(() => import("./JsonFormatter").then((m) => m.JsonFormatter)),
  "jwt-decoder": dynamic(() => import("./JwtDecoder").then((m) => m.JwtDecoder)),
  "uuid-generator": dynamic(() => import("./UuidGenerator").then((m) => m.UuidGenerator)),
  "sql-formatter": dynamic(() => import("./SqlFormatter").then((m) => m.SqlFormatter)),
  "cidr-calculator": dynamic(() => import("./CidrCalculator").then((m) => m.CidrCalculator)),
};

export function ToolRunner({ slug }: { slug: string }) {
  const Tool = COMPONENTS[slug];
  return Tool ? <Tool /> : null;
}
