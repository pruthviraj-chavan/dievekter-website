"use client";

import { useState } from "react";
import { formatPaise } from "@/lib/tools/gst";
import { Field, ResultPanel, ResultRow, inputClass } from "./ui";

/** Meta's INR list rates for messages to India, read on 23 December 2026. */
const RATES = { marketing: 0.8631, utility: 0.115, authentication: 0.115, service: 0.115 };
const FREE_SERVICE_MESSAGES = 1000;

type Kind = keyof typeof RATES;

const FIELDS: { kind: Kind; label: string; hint: string }[] = [
  { kind: "marketing", label: "Marketing messages", hint: "Offers, launches, reminders to buy" },
  { kind: "utility", label: "Utility messages", hint: "Order, delivery and payment updates" },
  { kind: "authentication", label: "Login codes (OTP)", hint: "One-time passwords" },
  { kind: "service", label: "Replies to customers", hint: "Per phone number; the first 1,000 are free" },
];

const toCount = (value: string) => Math.max(0, Math.floor(Number(value.replace(/,/g, "")) || 0));
const toPaise = (rupees: number) => Math.round(rupees * 100);

export function WhatsAppCostCalculator() {
  const [counts, setCounts] = useState<Record<Kind, string>>({
    marketing: "2000",
    utility: "3000",
    authentication: "0",
    service: "2500",
  });
  const [provider, setProvider] = useState("");

  const lines = FIELDS.map(({ kind, label }) => {
    const count = toCount(counts[kind]);
    const charged = kind === "service" ? Math.max(0, count - FREE_SERVICE_MESSAGES) : count;
    return { kind, label, charged, cost: toPaise(charged * RATES[kind]) };
  });
  const meta = lines.reduce((sum, line) => sum + line.cost, 0);
  const providerFee = Math.max(0, toPaise(Number(provider) || 0));

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        {FIELDS.map(({ kind, label, hint }) => (
          <Field key={kind} label={`${label} per month`} hint={hint}>
            <input
              className={inputClass}
              inputMode="numeric"
              value={counts[kind]}
              onChange={(e) => setCounts({ ...counts, [kind]: e.target.value })}
            />
          </Field>
        ))}
        <Field label="Provider's monthly fee (₹), optional" hint="Ask your provider if it also adds a fee per message.">
          <input
            className={inputClass}
            inputMode="decimal"
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
            placeholder="0"
          />
        </Field>
      </div>
      <ResultPanel>
        <dl aria-live="polite">
          {lines.map((line) => (
            <ResultRow
              key={line.kind}
              label={`${line.label}: ${line.charged.toLocaleString("en-IN")} × ₹${RATES[line.kind].toFixed(4)}`}
              value={formatPaise(line.cost)}
            />
          ))}
          <ResultRow label="Charged by Meta" value={formatPaise(meta)} />
          {providerFee > 0 && <ResultRow label="Provider's fee" value={formatPaise(providerFee)} />}
          <ResultRow strong label="Per month" value={formatPaise(meta + providerFee)} />
          <ResultRow label="Per year" value={formatPaise((meta + providerFee) * 12)} />
        </dl>
        <p className="mt-3 text-xs text-stone-600">Before tax, for messages to people in India.</p>
      </ResultPanel>
    </div>
  );
}
