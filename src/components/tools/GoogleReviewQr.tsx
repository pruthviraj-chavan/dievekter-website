"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { buildGoogleReviewLink } from "@/lib/tools/links";
import { QrPreview } from "./QrPreview";
import { Choice, CopyButton, Field, ResultPanel, inputClass, secondaryButtonClass } from "./ui";

type Language = "en" | "mr" | "hi";

const TEXT: Record<Language, { title: string; line: string; message: (name: string) => string }> = {
  en: {
    title: "Review us on Google",
    line: "Scan, choose the stars, write a line",
    message: (name) =>
      `Thank you for visiting ${name}. If you have a minute, please tell others about your experience on Google:`,
  },
  mr: {
    title: "Google वर तुमचे मत नोंदवा",
    line: "स्कॅन करा आणि तुमचा अनुभव लिहा",
    message: (name) =>
      `${name} ला भेट दिल्याबद्दल धन्यवाद. एक मिनिट वेळ असेल तर Google वर तुमचा अनुभव नक्की लिहा:`,
  },
  hi: {
    title: "Google पर अपनी राय दें",
    line: "स्कैन करें और अपना अनुभव लिखें",
    message: (name) =>
      `${name} में आने के लिए धन्यवाद। एक मिनट का समय हो तो Google पर अपना अनुभव ज़रूर लिखें:`,
  },
};

export function GoogleReviewQr() {
  const [input, setInput] = useState("");
  const [name, setName] = useState("");
  const [language, setLanguage] = useState<Language>("en");

  const link = buildGoogleReviewLink(input) ?? "";
  const text = TEXT[language];
  const message = link && name.trim() ? `${text.message(name.trim())} ${link}` : "";

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <Field
          label="Google review link or Place ID"
          hint="In your Google Business Profile: Read reviews, then Get more reviews, then Copy."
          error={
            input.trim().length > 5 && !link
              ? "This is not a Google review link or a Place ID. A link usually starts with g.page or search.google.com."
              : undefined
          }
        >
          <input
            className={inputClass}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="https://g.page/r/…/review"
            autoCapitalize="none"
            spellCheck={false}
          />
        </Field>
        <Field label="Business name">
          <input
            className={inputClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Shree Ganesh Stores"
            maxLength={50}
          />
        </Field>
        <Choice
          label="Language on the poster"
          value={language}
          onChange={setLanguage}
          options={[
            { value: "en", label: "English" },
            { value: "mr", label: "मराठी" },
            { value: "hi", label: "हिन्दी" },
          ]}
        />
        <div>
          <p className="mb-1.5 text-sm font-semibold text-[#141210]">Message for WhatsApp or SMS</p>
          <p className="min-h-20 break-words rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm text-stone-700">
            {message || "Your message appears here once the link and the name are filled in."}
          </p>
          <CopyButton text={message} label="Copy message" className="mt-3" />
        </div>
      </div>
      <ResultPanel>
        <QrPreview
          value={link}
          title={text.title}
          lines={[name.trim(), text.line]}
          filename="google-review-qr-code.png"
          emptyText="Paste your review link to see the QR code."
        />
        {link && (
          <div className="mt-4 text-center">
            {/* A button, because analytics scripts record the address of every clicked link */}
            <button
              type="button"
              onClick={() => window.open(link, "_blank", "noopener,noreferrer")}
              className={`${secondaryButtonClass} px-4 py-2`}
            >
              <ExternalLink className="h-4 w-4" /> Test it before printing
            </button>
          </div>
        )}
      </ResultPanel>
    </div>
  );
}
