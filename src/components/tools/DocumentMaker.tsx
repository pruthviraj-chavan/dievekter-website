"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import QRCode from "qrcode";
import { Plus, Printer, Trash2 } from "lucide-react";
import { amountInWords } from "@/lib/tools/amountInWords";
import { calculateGst, formatPaise, toPaise } from "@/lib/tools/gst";
import { GST_STATES, validateGstin } from "@/lib/tools/gstin";
import { buildUpiLink, isValidUpiId } from "@/lib/tools/links";
import { Field, inputClass, primaryButtonClass, secondaryButtonClass } from "./ui";

type DocumentKind = "invoice" | "quotation";

interface Party {
  name: string;
  address: string;
  gstin: string;
  state: string;
  phone: string;
}

interface Item {
  id: number;
  description: string;
  hsn: string;
  quantity: string;
  unit: string;
  rate: string;
  gst: string;
}

const STORAGE_KEY = "dv-invoice-business";
const EMPTY_PARTY: Party = { name: "", address: "", gstin: "", state: "", phone: "" };
const newItem = (id: number): Item => ({
  id,
  description: "",
  hsn: "",
  quantity: "1",
  unit: "",
  rate: "",
  gst: "18",
});

function formatDate(iso: string): string {
  if (!iso) return "";
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function localIsoDate(daysAhead = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function DocumentMaker({ kind }: { kind: DocumentKind }) {
  const isInvoice = kind === "invoice";
  const [seller, setSeller] = useState<Party>(EMPTY_PARTY);
  const [buyer, setBuyer] = useState<Party>(EMPTY_PARTY);
  const [number, setNumber] = useState(isInvoice ? "INV-001" : "QTN-001");
  const [date, setDate] = useState("");
  const [secondDate, setSecondDate] = useState("");
  const [items, setItems] = useState<Item[]>([newItem(1)]);
  const [notes, setNotes] = useState(
    isInvoice ? "Thank you for your business." : "Prices are valid until the date shown above.",
  );
  const [upiId, setUpiId] = useState("");
  const [upiQr, setUpiQr] = useState("");
  const [remember, setRemember] = useState(false);
  const [printRoot, setPrintRoot] = useState<HTMLElement | null>(null);

  // Dates and saved details depend on the visitor's device, so they load after the page does
  useEffect(() => {
    setDate(localIsoDate());
    setSecondDate(localIsoDate(15));
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved?.seller) {
        setSeller({ ...EMPTY_PARTY, ...saved.seller });
        setUpiId(saved.upiId || "");
        setRemember(true);
      }
    } catch {
      // Storage is blocked or unreadable; start with an empty form
    }
    const root = document.createElement("div");
    root.id = "dv-print-root";
    document.body.appendChild(root);
    setPrintRoot(root);
    return () => root.remove();
  }, []);

  const saveDetails = (keep: boolean, nextSeller = seller, nextUpi = upiId) => {
    try {
      if (keep) localStorage.setItem(STORAGE_KEY, JSON.stringify({ seller: nextSeller, upiId: nextUpi }));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage is blocked; the form still works
    }
  };

  const updateSeller = (patch: Partial<Party>) => {
    const next = withStateFromGstin({ ...seller, ...patch });
    setSeller(next);
    if (remember) saveDetails(true, next);
  };

  const gstinError = (party: Party) => {
    if (party.gstin.trim().length < 15) return undefined;
    const check = validateGstin(party.gstin);
    return check.valid ? undefined : check.error;
  };

  const registered = Boolean(seller.gstin.trim());
  const interState = registered && Boolean(seller.state && buyer.state) && seller.state !== buyer.state;

  const totals = useMemo(() => {
    const lines = items.map((item) => {
      const amount = Math.round((Number(item.quantity) || 0) * toPaise(item.rate));
      const rate = registered ? Math.min(100, Math.max(0, Number(item.gst) || 0)) : 0;
      return { item, rate, ...calculateGst(Math.max(0, amount), rate, "add", interState ? "inter" : "intra") };
    });
    const sum = (key: "taxable" | "cgst" | "sgst" | "igst" | "total") =>
      lines.reduce((acc, line) => acc + line[key], 0);
    const exact = sum("total");
    const payable = Math.round(exact / 100) * 100;
    return {
      lines,
      taxable: sum("taxable"),
      cgst: sum("cgst"),
      sgst: sum("sgst"),
      igst: sum("igst"),
      roundOff: payable - exact,
      payable,
    };
  }, [items, registered, interState]);

  useEffect(() => {
    let active = true;
    if (!isValidUpiId(upiId) || !seller.name.trim() || !totals.payable) {
      setUpiQr("");
      return;
    }
    QRCode.toDataURL(
      buildUpiLink({ upiId, name: seller.name, amount: String(totals.payable / 100), note: number }),
      { width: 300, margin: 1 },
    )
      .then((url) => active && setUpiQr(url))
      .catch(() => active && setUpiQr(""));
    return () => {
      active = false;
    };
  }, [upiId, seller.name, totals.payable, number]);

  const updateItem = (id: number, patch: Partial<Item>) =>
    setItems(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));

  const numberError = !isInvoice
    ? undefined
    : number.trim().length > 16
      ? "GST rules allow at most 16 characters."
      : /[^A-Za-z0-9/-]/.test(number.trim())
        ? "Use only letters, numbers, - and /."
        : undefined;

  const ready = Boolean(seller.name.trim() && buyer.name.trim() && totals.payable > 0 && !numberError);

  const print = () => {
    const original = document.title;
    document.title = `${number.trim() || kind} ${buyer.name.trim()}`.trim();
    window.print();
    document.title = original;
  };

  const heading = isInvoice ? (registered ? "Tax Invoice" : "Invoice") : "Quotation";

  const sheet = (
    <div className="bg-white p-6 text-[13px] leading-relaxed text-black sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-black pb-4">
        <div className="min-w-0 max-w-md">
          <p className="break-words text-xl font-bold">{seller.name || "Your business name"}</p>
          <p className="whitespace-pre-line break-words">{seller.address}</p>
          {seller.phone && <p>Phone: {seller.phone}</p>}
          {registered && <p className="font-semibold">GSTIN: {seller.gstin.toUpperCase()}</p>}
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold">{heading}</p>
          <p>
            {isInvoice ? "Invoice" : "Quotation"} no: <strong>{number}</strong>
          </p>
          <p>Date: {formatDate(date)}</p>
          {secondDate && (
            <p>
              {isInvoice ? "Due" : "Valid until"}: {formatDate(secondDate)}
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-4 py-4">
        <div className="min-w-0 max-w-md">
          <p className="text-xs font-bold">{isInvoice ? "Bill to" : "Prepared for"}</p>
          <p className="break-words font-bold">{buyer.name || "Customer name"}</p>
          <p className="whitespace-pre-line break-words">{buyer.address}</p>
          {buyer.phone && <p>Phone: {buyer.phone}</p>}
          {buyer.gstin && <p>GSTIN: {buyer.gstin.toUpperCase()}</p>}
        </div>
        {registered && buyer.state && (
          <div className="text-right">
            <p>
              Place of supply: {GST_STATES[buyer.state]} ({buyer.state})
            </p>
            {isInvoice && <p>Reverse charge: No</p>}
          </div>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-y border-black">
              {["#", "Description", "HSN/SAC", "Qty", "Rate", "Taxable value"].map((h, i) => (
                <th key={h} className={`px-1.5 py-2 font-bold ${i > 2 ? "text-right" : ""}`}>
                  {h === "Taxable value" && !registered ? "Amount" : h}
                </th>
              ))}
              {registered && (
                <>
                  <th className="px-1.5 py-2 text-right font-bold">GST</th>
                  <th className="px-1.5 py-2 text-right font-bold">Total</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {totals.lines.map((line, i) => (
              <tr key={line.item.id} className="break-inside-avoid border-b border-stone-300 align-top">
                <td className="px-1.5 py-2">{i + 1}</td>
                <td className="break-words px-1.5 py-2">{line.item.description || "Item"}</td>
                <td className="px-1.5 py-2">{line.item.hsn}</td>
                <td className="whitespace-nowrap px-1.5 py-2 text-right">
                  {line.item.quantity} {line.item.unit}
                </td>
                <td className="whitespace-nowrap px-1.5 py-2 text-right">{formatPaise(toPaise(line.item.rate))}</td>
                <td className="whitespace-nowrap px-1.5 py-2 text-right">{formatPaise(line.taxable)}</td>
                {registered && (
                  <>
                    <td className="whitespace-nowrap px-1.5 py-2 text-right">
                      {formatPaise(line.tax)}
                      <br />
                      <span className="text-[11px]">
                        {interState ? `IGST ${line.rate}%` : `CGST ${line.rate / 2}% + SGST ${line.rate / 2}%`}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-1.5 py-2 text-right">{formatPaise(line.total)}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex break-inside-avoid flex-wrap justify-between gap-6 pt-4">
        <div className="min-w-0 max-w-xs flex-1">
          <p className="text-xs font-bold">Amount in words</p>
          <p className="mb-3">{totals.payable ? amountInWords(totals.payable, "en") : "—"}</p>
          {upiQr && (
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element -- generated in the browser */}
              <img src={upiQr} alt="UPI payment QR code" className="h-24 w-24" />
              <p className="min-w-0 break-all">
                <strong>Scan to pay by UPI</strong>
                <br />
                {upiId}
              </p>
            </div>
          )}
        </div>
        <dl className="w-full max-w-[260px] space-y-1 tabular-nums">
          {[
            [registered ? "Taxable value" : "Subtotal", totals.taxable],
            ...(registered
              ? interState
                ? [["IGST", totals.igst]]
                : [
                    ["CGST", totals.cgst],
                    ["SGST", totals.sgst],
                  ]
              : []),
            ...(totals.roundOff ? [["Round off", totals.roundOff]] : []),
          ].map(([label, value]) => (
            <div key={label as string} className="flex justify-between gap-4">
              <dt>{label}</dt>
              <dd>{formatPaise(value as number)}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-4 border-t-2 border-black pt-1 text-base font-bold">
            <dt>Total</dt>
            <dd>{formatPaise(totals.payable)}</dd>
          </div>
        </dl>
      </div>
      <div className="flex break-inside-avoid flex-wrap items-end justify-between gap-6 pt-6">
        <p className="min-w-0 max-w-xs whitespace-pre-line break-words">{notes}</p>
        <div className="text-center">
          <p className="mb-12">For {seller.name || "your business"}</p>
          <p className="border-t border-black pt-1">Authorised signatory</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="grid gap-8 md:grid-cols-2">
        <fieldset className="min-w-0 space-y-4">
          <legend className="mb-3 text-lg font-bold text-[#141210]">Your business</legend>
          <PartyFields
            party={seller}
            onChange={updateSeller}
            gstinError={gstinError(seller)}
            gstinHint="Leave empty if you are not registered. No GST is then added."
          />
          <Field
            label="UPI ID, optional"
            hint="Adds a QR code with the exact amount."
            error={upiId && !isValidUpiId(upiId) ? "A UPI ID looks like yourname@bank." : undefined}
          >
            <input
              className={inputClass}
              value={upiId}
              onChange={(e) => {
                setUpiId(e.target.value);
                if (remember) saveDetails(true, seller, e.target.value);
              }}
              autoCapitalize="none"
              spellCheck={false}
            />
          </Field>
          <label className="flex items-start gap-2.5 text-sm text-stone-700">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => {
                setRemember(e.target.checked);
                saveDetails(e.target.checked);
              }}
              className="mt-0.5 h-4 w-4 accent-[#C83B12]"
            />
            Remember my business details in this browser
          </label>
        </fieldset>
        <fieldset className="min-w-0 space-y-4">
          <legend className="mb-3 text-lg font-bold text-[#141210]">Customer</legend>
          <PartyFields
            party={buyer}
            onChange={(patch) => setBuyer(withStateFromGstin({ ...buyer, ...patch }))}
            gstinError={gstinError(buyer)}
            gstinHint="Only for a business customer."
          />
        </fieldset>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label={isInvoice ? "Invoice number" : "Quotation number"} error={numberError}>
          <input className={inputClass} value={number} onChange={(e) => setNumber(e.target.value)} />
        </Field>
        <Field label="Date">
          <input type="date" className={inputClass} value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>
        <Field label={isInvoice ? "Due date" : "Valid until"}>
          <input
            type="date"
            className={inputClass}
            value={secondDate}
            onChange={(e) => setSecondDate(e.target.value)}
          />
        </Field>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-[#141210]">Items</h2>
        {items.map((item, index) => (
          <div
            key={item.id}
            role="group"
            aria-label={`Item ${index + 1}`}
            className="grid grid-cols-2 items-start gap-3 rounded-2xl border border-stone-200 p-4 sm:grid-cols-12"
          >
            <Field label="Description" className="col-span-2 sm:col-span-12 lg:col-span-4">
              <input
                className={inputClass}
                value={item.description}
                onChange={(e) => updateItem(item.id, { description: e.target.value })}
              />
            </Field>
            <Field label="HSN/SAC" className="sm:col-span-3 lg:col-span-2">
              <input
                className={inputClass}
                inputMode="numeric"
                value={item.hsn}
                onChange={(e) => updateItem(item.id, { hsn: e.target.value })}
                maxLength={8}
              />
            </Field>
            <Field label="Quantity" className="sm:col-span-2 lg:col-span-1">
              <input
                className={inputClass}
                inputMode="decimal"
                value={item.quantity}
                onChange={(e) => updateItem(item.id, { quantity: e.target.value })}
              />
            </Field>
            <Field label="Unit" className="sm:col-span-2 lg:col-span-1">
              <input
                className={inputClass}
                value={item.unit}
                placeholder="pcs"
                onChange={(e) => updateItem(item.id, { unit: e.target.value })}
                maxLength={8}
              />
            </Field>
            <Field label="Rate (₹)" className="sm:col-span-2 lg:col-span-2">
              <input
                className={inputClass}
                inputMode="decimal"
                value={item.rate}
                onChange={(e) => updateItem(item.id, { rate: e.target.value })}
              />
            </Field>
            <Field label="GST %" className="sm:col-span-2 lg:col-span-1">
              <input
                className={`${inputClass} disabled:bg-stone-100`}
                inputMode="decimal"
                value={registered ? item.gst : "0"}
                disabled={!registered}
                onChange={(e) => updateItem(item.id, { gst: e.target.value })}
              />
            </Field>
            <button
              type="button"
              aria-label={`Remove item ${index + 1}`}
              disabled={items.length === 1}
              onClick={() => setItems(items.filter((i) => i.id !== item.id))}
              className="mt-7 inline-flex h-11 w-11 items-center justify-center justify-self-end rounded-full text-stone-500 hover:bg-red-50 hover:text-red-700 disabled:opacity-30 sm:col-span-1"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setItems([...items, newItem(Math.max(...items.map((i) => i.id)) + 1)])}
          className={secondaryButtonClass}
        >
          <Plus className="h-4 w-4" /> Add item
        </button>
      </div>

      <Field label="Notes or terms">
        <textarea className={`${inputClass} min-h-20`} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </Field>

      <div>
        <h2 className="mb-3 text-lg font-bold text-[#141210]">Preview</h2>
        <div className="overflow-hidden rounded-2xl border border-stone-300 shadow-sm">{sheet}</div>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button type="button" disabled={!ready} onClick={print} className={primaryButtonClass}>
            <Printer className="h-4 w-4" /> Print or save as PDF
          </button>
          <p className="text-sm text-stone-600">
            {ready
              ? "In the print window, choose “Save as PDF” to get a file."
              : "Add your business name, the customer and at least one priced item."}
          </p>
        </div>
      </div>
      {printRoot && createPortal(sheet, printRoot)}
      <style>{`#dv-print-root{display:none}@media print{body>*{display:none!important}body>#dv-print-root{display:block!important}@page{size:A4;margin:10mm}}`}</style>
    </div>
  );
}

/** A complete GSTIN already says which state it belongs to. */
function withStateFromGstin(party: Party): Party {
  const check = validateGstin(party.gstin);
  return check.valid && check.stateCode ? { ...party, state: check.stateCode } : party;
}

function PartyFields({
  party,
  onChange,
  gstinError,
  gstinHint,
}: {
  party: Party;
  onChange: (patch: Partial<Party>) => void;
  gstinError?: string;
  gstinHint: string;
}) {
  return (
    <>
      <Field label="Name">
        <input className={inputClass} value={party.name} onChange={(e) => onChange({ name: e.target.value })} />
      </Field>
      <Field label="Address">
        <textarea
          className={`${inputClass} min-h-20`}
          value={party.address}
          onChange={(e) => onChange({ address: e.target.value })}
        />
      </Field>
      <Field label="GSTIN, optional" hint={gstinHint} error={gstinError}>
        <input
          className={`${inputClass} font-mono uppercase`}
          value={party.gstin}
          onChange={(e) => onChange({ gstin: e.target.value.trim() })}
          maxLength={15}
          autoCapitalize="characters"
          spellCheck={false}
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="State">
          <select className={inputClass} value={party.state} onChange={(e) => onChange({ state: e.target.value })}>
            <option value="">Select</option>
            {Object.entries(GST_STATES)
              .sort((a, b) => a[1].localeCompare(b[1]))
              .map(([code, name]) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
          </select>
        </Field>
        <Field label="Phone, optional">
          <input
            className={inputClass}
            type="tel"
            value={party.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
          />
        </Field>
      </div>
    </>
  );
}
