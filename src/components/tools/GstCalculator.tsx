"use client";

import { useState } from "react";
import { calculateGst, formatPaise, toPaise, type GstMode, type SupplyType } from "@/lib/tools/gst";
import { Choice, CopyButton, Field, ResultPanel, ResultRow, inputClass } from "./ui";

const RATES = ["5", "18", "40", "3"] as const;

export function GstCalculator() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState("18");
  const [mode, setMode] = useState<GstMode>("add");
  const [supply, setSupply] = useState<SupplyType>("intra");

  const ratePercent = Math.min(100, Math.max(0, Number(rate) || 0));
  const result = calculateGst(toPaise(amount), ratePercent, mode, supply);
  const summary = [
    `Taxable value: ${formatPaise(result.taxable)}`,
    ...(supply === "intra"
      ? [
          `CGST ${ratePercent / 2}%: ${formatPaise(result.cgst)}`,
          `SGST ${ratePercent / 2}%: ${formatPaise(result.sgst)}`,
        ]
      : [`IGST ${ratePercent}%: ${formatPaise(result.igst)}`]),
    `Total: ${formatPaise(result.total)}`,
  ].join("\n");

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <Choice
          label="What do you want to do?"
          value={mode}
          onChange={setMode}
          options={[
            { value: "add", label: "Add GST" },
            { value: "remove", label: "Remove GST" },
          ]}
        />
        <Field label={mode === "add" ? "Price before GST (₹)" : "Price including GST (₹)"}>
          <input
            className={inputClass}
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </Field>
        <div>
          <Field label="GST rate (%)" hint="Type any rate, or pick a common one.">
            <input
              className={inputClass}
              inputMode="decimal"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </Field>
          <div className="mt-2 flex flex-wrap gap-2">
            {RATES.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={rate === r}
                onClick={() => setRate(r)}
                className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${
                  rate === r
                    ? "border-[#141210] bg-[#141210] text-white"
                    : "border-stone-300 text-stone-700 hover:border-[#FF5422]"
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>
        <Choice
          label="Where is the buyer?"
          value={supply}
          onChange={setSupply}
          options={[
            { value: "intra", label: "Same state" },
            { value: "inter", label: "Another state" },
          ]}
        />
      </div>
      <ResultPanel>
        <dl aria-live="polite">
          <ResultRow label="Taxable value" value={formatPaise(result.taxable)} />
          {supply === "intra" ? (
            <>
              <ResultRow label={`CGST (${ratePercent / 2}%)`} value={formatPaise(result.cgst)} />
              <ResultRow label={`SGST (${ratePercent / 2}%)`} value={formatPaise(result.sgst)} />
            </>
          ) : (
            <ResultRow label={`IGST (${ratePercent}%)`} value={formatPaise(result.igst)} />
          )}
          <ResultRow label="Total GST" value={formatPaise(result.tax)} />
          <ResultRow strong label="Total price" value={formatPaise(result.total)} />
        </dl>
        <CopyButton text={summary} label="Copy result" className="mt-4" />
      </ResultPanel>
    </div>
  );
}
