"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { buildWhatsAppLink, normalizeWhatsAppNumber } from "@/lib/tools/links";
import { QrPreview } from "./QrPreview";
import { CopyButton, Field, ResultPanel, inputClass, secondaryButtonClass } from "./ui";

const EXAMPLES = [
  "Hi, I would like to know the price of ",
  "Hello, I want to book an appointment.",
  "नमस्कार, मला अधिक माहिती हवी आहे.",
];

export function WhatsAppLinkGenerator() {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const number = normalizeWhatsAppNumber(phone);
  const link = number ? buildWhatsAppLink(number, message) : "";

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <Field
          label="WhatsApp number"
          hint="Indian 10-digit numbers get +91 added. For other countries, start with the country code."
          error={
            phone.replace(/\D/g, "").length >= 10 && !number
              ? "Check the number, and include the country code if it is not Indian."
              : undefined
          }
        >
          <input
            className={inputClass}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="98765 43210"
          />
        </Field>
        <Field label="Message the customer will send, optional">
          <textarea
            className={`${inputClass} min-h-28`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Hi, I saw your shop online and…"
            maxLength={1000}
          />
        </Field>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((text) => (
            <button
              key={text}
              type="button"
              onClick={() => setMessage(text)}
              className="rounded-full border border-stone-300 px-3 py-1.5 text-left text-xs text-stone-700 hover:border-[#FF5422]"
            >
              {text.trim()}
            </button>
          ))}
        </div>
      </div>
      <ResultPanel>
        <p className="mb-1.5 text-sm font-semibold text-[#141210]">Your link</p>
        <p
          aria-live="polite"
          className="mb-4 min-h-12 break-all rounded-xl border border-stone-200 bg-white p-3 font-mono text-sm text-stone-700"
        >
          {link || "Enter a number to see your link."}
        </p>
        <div className="mb-6 flex flex-wrap gap-2">
          <CopyButton text={link} label="Copy link" />
          {link && (
            // A button, because analytics scripts record the address of every clicked link
            <button
              type="button"
              onClick={() => window.open(link, "_blank", "noopener,noreferrer")}
              className={`${secondaryButtonClass} px-4 py-2`}
            >
              <ExternalLink className="h-4 w-4" /> Test it
            </button>
          )}
        </div>
        <QrPreview
          value={link}
          title="Chat on WhatsApp"
          lines={number ? [`+${number}`] : []}
          filename="whatsapp-qr-code.png"
          emptyText="The QR code appears here."
        />
      </ResultPanel>
    </div>
  );
}
