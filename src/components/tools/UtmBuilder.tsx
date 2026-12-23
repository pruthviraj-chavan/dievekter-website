"use client";

import { useState } from "react";
import { buildUtmUrl } from "@/lib/tools/links";
import { CopyButton, Field, ResultPanel, inputClass } from "./ui";

const FIELDS = [
  { key: "utm_source", label: "Source", hint: "Where the visitor comes from", placeholder: "instagram" },
  { key: "utm_medium", label: "Medium", hint: "The type of channel", placeholder: "social" },
  { key: "utm_campaign", label: "Campaign", hint: "Your name for this campaign", placeholder: "diwali-offer" },
  { key: "utm_term", label: "Term, optional", hint: "The paid search keyword", placeholder: "billing-software" },
  { key: "utm_content", label: "Content, optional", hint: "Tells two links or ads apart", placeholder: "story-link" },
] as const;

const PRESETS = [
  { label: "WhatsApp", source: "whatsapp", medium: "social" },
  { label: "Instagram", source: "instagram", medium: "social" },
  { label: "Google Ads", source: "google", medium: "cpc" },
  { label: "Email", source: "newsletter", medium: "email" },
  { label: "Printed QR code", source: "qr", medium: "offline" },
];

export function UtmBuilder() {
  const [url, setUrl] = useState("");
  const [params, setParams] = useState<Record<string, string>>({});
  const [lowercase, setLowercase] = useState(true);

  const cleaned = Object.fromEntries(
    FIELDS.map(({ key }) => {
      const value = (params[key] || "").trim();
      return [key, lowercase ? value.toLowerCase().replace(/\s+/g, "-") : value];
    }),
  );
  const complete = Boolean(cleaned.utm_source && cleaned.utm_medium && cleaned.utm_campaign);
  const result = buildUtmUrl(url, cleaned);

  return (
    <div className="space-y-6">
      <Field label="Page address" error={url && !result ? "Enter a web address such as example.com/offer." : undefined}>
        <input
          className={inputClass}
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com/offer"
        />
      </Field>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-[#141210]">Fill for:</span>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setParams({ ...params, utm_source: p.source, utm_medium: p.medium })}
            className="rounded-full border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:border-[#FF5422]"
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FIELDS.map(({ key, label, hint, placeholder }) => (
          <Field key={key} label={label} hint={hint}>
            <input
              className={inputClass}
              value={params[key] || ""}
              onChange={(e) => setParams({ ...params, [key]: e.target.value })}
              placeholder={placeholder}
              autoCapitalize="none"
            />
          </Field>
        ))}
      </div>
      <label className="flex items-center gap-2.5 text-sm text-stone-700">
        <input
          type="checkbox"
          checked={lowercase}
          onChange={(e) => setLowercase(e.target.checked)}
          className="h-4 w-4 accent-[#C83B12]"
        />
        Use small letters and hyphens (recommended)
      </label>
      <ResultPanel>
        <p className="mb-1.5 text-sm font-semibold text-[#141210]">Your tracking link</p>
        <p aria-live="polite" className="mb-4 break-all font-mono text-sm text-stone-700">
          {result && complete ? result : "Enter the page address, source, medium and campaign."}
        </p>
        <CopyButton text={result && complete ? result : ""} label="Copy link" />
      </ResultPanel>
    </div>
  );
}
