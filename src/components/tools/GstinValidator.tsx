"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { validateGstin } from "@/lib/tools/gstin";
import { CopyButton, Field, ResultPanel, ResultRow, inputClass } from "./ui";

export function GstinValidator() {
  const [value, setValue] = useState("");
  const clean = value.replace(/\s+/g, "").toUpperCase();
  const result = clean ? validateGstin(clean) : null;

  return (
    <div className="space-y-6">
      <Field label="GST number (GSTIN)" hint={`${clean.length} of 15 characters`}>
        <input
          className={`${inputClass} font-mono text-lg uppercase tracking-wider`}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="27AAPFU0939F1ZV"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          maxLength={20}
        />
      </Field>
      <div aria-live="polite">
        {result && (
          <ResultPanel>
            {result.valid ? (
              <>
                <p className="mb-2 flex items-center gap-2 font-bold text-green-800">
                  <CheckCircle2 className="h-5 w-5 shrink-0" /> The format and check digit are correct
                </p>
                <dl>
                  <ResultRow label="State" value={`${result.state} (${result.stateCode})`} />
                  <ResultRow label="PAN inside the number" value={result.pan} />
                  <ResultRow label="Type of holder" value={result.holderType} />
                  <ResultRow label="Registration on this PAN in the state" value={result.registrationNumber} />
                </dl>
                <p className="mt-3 text-sm text-stone-600">
                  This does not prove that the registration is active. Look the number up on the{" "}
                  <a
                    href="https://services.gst.gov.in/services/searchtp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#C83B12] underline underline-offset-4"
                  >
                    official GST portal
                  </a>{" "}
                  before you claim input tax credit.
                </p>
                <CopyButton text={clean} label="Copy GSTIN" className="mt-4" />
              </>
            ) : (
              <p className="flex items-start gap-2 font-semibold text-red-800">
                <XCircle className="mt-0.5 h-5 w-5 shrink-0" /> {result.error}
              </p>
            )}
          </ResultPanel>
        )}
      </div>
    </div>
  );
}
