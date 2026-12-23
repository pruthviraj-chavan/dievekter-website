"use client";

import { useState } from "react";
import { buildUpiLink, isValidUpiId } from "@/lib/tools/links";
import { formatPaise, toPaise } from "@/lib/tools/gst";
import { QrPreview } from "./QrPreview";
import { CopyButton, Field, ResultPanel, inputClass } from "./ui";

export function UpiQrGenerator() {
  const [upiId, setUpiId] = useState("");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const idOk = isValidUpiId(upiId);
  const paise = toPaise(amount);
  const link =
    idOk && name.trim()
      ? buildUpiLink({ upiId, name, amount: paise ? String(paise / 100) : "", note })
      : "";

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <Field
          label="UPI ID"
          hint="You can find it in your UPI app's profile."
          error={upiId && !idOk ? "A UPI ID looks like yourname@bank." : undefined}
        >
          <input
            className={inputClass}
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            placeholder="yourshop@okhdfcbank"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-invalid={Boolean(upiId) && !idOk}
          />
        </Field>
        <Field label="Name to show the customer">
          <input
            className={inputClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Shree Ganesh Stores"
            maxLength={50}
          />
        </Field>
        <Field label="Amount (₹), optional" hint="Leave empty and the customer types the amount.">
          <input
            className={inputClass}
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="499"
          />
        </Field>
        <Field label="Note, optional">
          <input
            className={inputClass}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Bill 112"
            maxLength={50}
          />
        </Field>
      </div>
      <ResultPanel>
        <QrPreview
          value={link}
          title={name.trim()}
          lines={[paise ? `Pay ${formatPaise(paise)}` : "Scan with any UPI app", upiId.trim()]}
          filename="upi-qr-code.png"
          emptyText="Enter your UPI ID and name to see the QR code."
        />
        <div className="mt-4 text-center">
          <CopyButton text={link} label="Copy payment link" />
        </div>
      </ResultPanel>
    </div>
  );
}
