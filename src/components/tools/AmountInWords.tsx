"use client";

import { useState } from "react";
import { MAX_WORDS_PAISE, amountInWords, type WordsLanguage } from "@/lib/tools/amountInWords";
import { formatPaise, toPaise } from "@/lib/tools/gst";
import { CopyButton, Field, ResultPanel, inputClass } from "./ui";

const LANGUAGES: { code: WordsLanguage; label: string }[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी (Hindi)" },
  { code: "mr", label: "मराठी (Marathi)" },
];

export function AmountInWords() {
  const [amount, setAmount] = useState("125750.50");
  const paise = toPaise(amount);
  const tooLarge = paise > MAX_WORDS_PAISE;

  return (
    <div className="space-y-6">
      <Field
        label="Amount in rupees"
        error={tooLarge ? "Enter an amount below ₹10,000 crore." : undefined}
        hint={paise ? formatPaise(paise) : "Type a number, with or without commas."}
      >
        <input
          className={`${inputClass} text-xl font-semibold`}
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </Field>
      <div className="space-y-4" aria-live="polite">
        {LANGUAGES.map(({ code, label }) => {
          const words = paise && !tooLarge ? amountInWords(paise, code) : "";
          return (
            <ResultPanel key={code}>
              <p className="mb-1 text-xs font-bold text-[#C83B12]">{label}</p>
              <p lang={code} className="mb-3 text-lg font-semibold leading-relaxed text-[#141210]">
                {words || "—"}
              </p>
              <CopyButton text={words} />
            </ResultPanel>
          );
        })}
      </div>
    </div>
  );
}
