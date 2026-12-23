"use client";

import { useState } from "react";
import { formatPaise, toPaise } from "@/lib/tools/gst";
import { Choice, Field, ResultPanel, ResultRow, inputClass } from "./ui";

/** Razorpay's published India rates, read on 23 December 2026 from razorpay.com/pricing.md */
const PRESETS = [
  { label: "Razorpay: UPI, cards, netbanking, wallets", fee: "2" },
  { label: "Razorpay: corporate cards", fee: "2.15" },
  { label: "Razorpay: international cards (up to)", fee: "3" },
  { label: "Razorpay: UPI QR code", fee: "0.99" },
];

/** Amounts in paise. The fee and the GST on it are each rounded to a paisa. */
function settle(price: number, rate: number) {
  const platformFee = Math.round(price * rate);
  const gst = Math.round(platformFee * 0.18);
  return { price, platformFee, gst, net: price - platformFee - gst };
}

/** The lowest price that leaves at least the wanted amount. */
function settleFor(wanted: number, rate: number) {
  let result = settle(Math.max(0, Math.floor(wanted / (1 - rate * 1.18)) - 2), rate);
  while (result.net < wanted) result = settle(result.price + 1, rate);
  return result;
}

export function GatewayFeeCalculator() {
  const [amount, setAmount] = useState("1000");
  const [fee, setFee] = useState("2");
  const [direction, setDirection] = useState<"pay" | "receive">("pay");

  const rate = Math.min(50, Math.max(0, Number(fee) || 0)) / 100;
  const entered = toPaise(amount);
  const { price, platformFee, gst, net } =
    direction === "pay" ? settle(entered, rate) : settleFor(entered, rate);
  const effective = price ? ((platformFee + gst) / price) * 100 : 0;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <Choice
          label="What do you know?"
          value={direction}
          onChange={setDirection}
          options={[
            { value: "pay", label: "What the customer pays" },
            { value: "receive", label: "What I want to receive" },
          ]}
        />
        <Field label={direction === "pay" ? "Customer pays (₹)" : "I want to receive (₹)"}>
          <input
            className={inputClass}
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </Field>
        <Field label="Gateway fee (%), before GST" hint="Use the rate in your own agreement if you have one.">
          <input
            className={inputClass}
            inputMode="decimal"
            value={fee}
            onChange={(e) => setFee(e.target.value)}
          />
        </Field>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setFee(preset.fee)}
              className="rounded-full border border-stone-300 px-3 py-1.5 text-left text-xs text-stone-700 hover:border-[#FF5422]"
            >
              {preset.label}: <strong>{preset.fee}%</strong>
            </button>
          ))}
        </div>
      </div>
      <ResultPanel>
        <dl aria-live="polite">
          <ResultRow label="Customer pays" value={formatPaise(price)} />
          <ResultRow label="Gateway fee" value={`− ${formatPaise(platformFee)}`} />
          <ResultRow label="GST on the fee (18%)" value={`− ${formatPaise(gst)}`} />
          <ResultRow label="Real cost" value={`${effective.toFixed(2)}%`} />
          <ResultRow strong label="You receive" value={formatPaise(net)} />
        </dl>
      </ResultPanel>
    </div>
  );
}
