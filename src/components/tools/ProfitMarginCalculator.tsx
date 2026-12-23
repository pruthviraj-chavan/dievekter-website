"use client";

import { useState } from "react";
import { formatPaise, toPaise } from "@/lib/tools/gst";
import { Choice, Field, ResultPanel, ResultRow, inputClass } from "./ui";

type Mode = "price" | "margin" | "markup";

export function ProfitMarginCalculator() {
  const [mode, setMode] = useState<Mode>("margin");
  const [cost, setCost] = useState("800");
  const [input, setInput] = useState<Record<Mode, string>>({ price: "1000", margin: "20", markup: "25" });
  const [gst, setGst] = useState("18");

  const costPaise = toPaise(cost);
  const percent = Number(input[mode]) || 0;
  const marginTooHigh = mode === "margin" && percent >= 100;
  const selling =
    mode === "price"
      ? toPaise(input.price)
      : mode === "margin"
        ? marginTooHigh
          ? 0
          : Math.round(costPaise / (1 - percent / 100))
        : Math.round(costPaise * (1 + percent / 100));
  const profit = selling - costPaise;
  const gstRate = Math.min(100, Math.max(0, Number(gst) || 0));

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <Choice
          label="Work from"
          value={mode}
          onChange={setMode}
          options={[
            { value: "margin", label: "Target margin" },
            { value: "markup", label: "Markup" },
            { value: "price", label: "Selling price" },
          ]}
        />
        <Field label="Cost price, without GST (₹)">
          <input
            className={inputClass}
            inputMode="decimal"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </Field>
        <Field
          label={
            mode === "price" ? "Selling price, without GST (₹)" : mode === "margin" ? "Margin (%)" : "Markup (%)"
          }
          error={marginTooHigh ? "A margin must be below 100%." : undefined}
        >
          <input
            className={inputClass}
            inputMode="decimal"
            value={input[mode]}
            onChange={(e) => setInput({ ...input, [mode]: e.target.value })}
          />
        </Field>
        <Field label="GST on the sale (%)">
          <input
            className={inputClass}
            inputMode="decimal"
            value={gst}
            onChange={(e) => setGst(e.target.value)}
          />
        </Field>
      </div>
      <ResultPanel>
        <dl aria-live="polite">
          <ResultRow label="Selling price before GST" value={formatPaise(selling)} />
          <ResultRow label={profit < 0 ? "Loss per item" : "Profit per item"} value={formatPaise(Math.abs(profit))} />
          <ResultRow label="Margin" value={selling ? `${((profit / selling) * 100).toFixed(2)}%` : "—"} />
          <ResultRow label="Markup" value={costPaise ? `${((profit / costPaise) * 100).toFixed(2)}%` : "—"} />
          <ResultRow
            strong
            label="Customer pays with GST"
            value={formatPaise(selling + Math.round((selling * gstRate) / 100))}
          />
        </dl>
      </ResultPanel>
    </div>
  );
}
