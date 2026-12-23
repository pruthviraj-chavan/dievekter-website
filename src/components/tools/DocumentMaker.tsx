"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { Plus, Trash2 } from "lucide-react";
import { amountInWords } from "@/lib/tools/amountInWords";
import { calculateGst, formatPaise, toPaise } from "@/lib/tools/gst";
import { GST_STATES, validateGstin } from "@/lib/tools/gstin";
import { buildUpiLink, isValidUpiId } from "@/lib/tools/links";
import { PrintSheet } from "./PrintSheet";
import { formatDate, localIsoDate } from "./dates";
import { Field, inputClass, secondaryButtonClass } from "./ui";

export type DocumentKind = "invoice" | "quotation" | "challan" | "purchase-order";

/** Everything that differs between the four documents, apart from the extra fields of two of them. */
const DOCUMENTS: Record<
  DocumentKind,
  {
    heading: string;
    shortName: string;
    number: string;
    secondDate?: string;
    notes: string;
    own: { title: string; gstinHint: string };
    other: { title: string; onPaper: string; placeholder: string; gstinHint: string };
    itemRate: string;
    signature: string;
  }
> = {
  invoice: {
    heading: "Invoice",
    shortName: "Invoice",
    number: "INV-001",
    secondDate: "Due date",
    notes: "Thank you for your business.",
    own: {
      title: "Your business",
      gstinHint: "Leave empty if you are not registered. No GST is then added.",
    },
    other: {
      title: "Customer",
      onPaper: "Bill to",
      placeholder: "Customer name",
      gstinHint: "Only for a business customer.",
    },
    itemRate: "Rate",
    signature: "Authorised signatory",
  },
  quotation: {
    heading: "Quotation",
    shortName: "Quotation",
    number: "QTN-001",
    secondDate: "Valid until",
    notes: "Prices are valid until the date shown above.",
    own: {
      title: "Your business",
      gstinHint: "Leave empty if you are not registered. No GST is then added.",
    },
    other: {
      title: "Customer",
      onPaper: "Prepared for",
      placeholder: "Customer name",
      gstinHint: "Only for a business customer.",
    },
    itemRate: "Rate",
    signature: "Authorised signatory",
  },
  challan: {
    heading: "Delivery Challan",
    shortName: "Challan",
    number: "DC-001",
    notes: "Goods sent for the reason stated above. This is not a tax invoice.",
    own: { title: "Sender (consignor)", gstinHint: "Leave empty if you are not registered." },
    other: {
      title: "Receiver (consignee)",
      onPaper: "Consignee",
      placeholder: "Receiver name",
      gstinHint: "Only if the receiver is registered.",
    },
    itemRate: "Value of one",
    signature: "Signature of consignor",
  },
  "purchase-order": {
    heading: "Purchase Order",
    shortName: "PO",
    number: "PO-001",
    secondDate: "Deliver by",
    notes: "Please write this order number on your invoice and delivery challan.",
    own: {
      title: "Your business (buyer)",
      gstinHint: "Add it so that the supplier can put it on the invoice.",
    },
    other: {
      title: "Supplier",
      onPaper: "Supplier",
      placeholder: "Supplier name",
      gstinHint: "GST is added to the order only when the supplier is registered.",
    },
    itemRate: "Rate",
    signature: "Authorised signatory",
  },
};

/** GST is shown on a challan only when the goods are on their way to a buyer (rule 55). */
const CHALLAN_REASONS = [
  { label: "Job work", isSale: false },
  { label: "Sent on approval (sale or return)", isSale: false },
  { label: "Moved to own branch or godown", isSale: false },
  { label: "Exhibition or demonstration", isSale: false },
  { label: "Repair or return", isSale: false },
  { label: "Sale, tax invoice to follow", isSale: true },
  { label: "Other, not a sale", isSale: false },
];

const CHALLAN_COPIES = ["Original for consignee", "Duplicate for transporter", "Triplicate for consignor"];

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

export function DocumentMaker({ kind }: { kind: DocumentKind }) {
  const text = DOCUMENTS[kind];
  const isInvoice = kind === "invoice";
  const isChallan = kind === "challan";
  const isOrder = kind === "purchase-order";
  const [seller, setSeller] = useState<Party>(EMPTY_PARTY);
  const [buyer, setBuyer] = useState<Party>(EMPTY_PARTY);
  const [number, setNumber] = useState(text.number);
  const [date, setDate] = useState("");
  const [secondDate, setSecondDate] = useState("");
  const [items, setItems] = useState<Item[]>([newItem(1)]);
  const [notes, setNotes] = useState(text.notes);
  const [reason, setReason] = useState(CHALLAN_REASONS[0].label);
  const [vehicle, setVehicle] = useState("");
  const [ewayBill, setEwayBill] = useState("");
  const [deliverTo, setDeliverTo] = useState("");
  const [paymentTerms, setPaymentTerms] = useState("");
  const [upiId, setUpiId] = useState("");
  const [upiQr, setUpiQr] = useState("");
  const [remember, setRemember] = useState(false);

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

  // The party that sells the goods is the one that charges GST
  const registered = isOrder
    ? Boolean(buyer.gstin.trim())
    : isChallan
      ? Boolean(seller.gstin.trim()) && CHALLAN_REASONS.some((r) => r.label === reason && r.isSale)
      : Boolean(seller.gstin.trim());
  const statesDiffer = Boolean(seller.state && buyer.state) && seller.state !== buyer.state;
  const interState = registered && statesDiffer;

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
    if (isChallan || isOrder || !isValidUpiId(upiId) || !seller.name.trim() || !totals.payable) {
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
  }, [isChallan, isOrder, upiId, seller.name, totals.payable, number]);

  const updateItem = (id: number, patch: Partial<Item>) =>
    setItems(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));

  const numberError = !(isInvoice || isChallan)
    ? undefined
    : number.trim().length > 16
      ? "GST rules allow at most 16 characters."
      : /[^A-Za-z0-9/-]/.test(number.trim())
        ? "Use only letters, numbers, - and /."
        : undefined;

  // A shop that is not registered may send goods with a challan that shows no prices
  const showPrices = !isChallan || totals.payable > 0;
  const ready = Boolean(
    seller.name.trim() &&
      buyer.name.trim() &&
      !numberError &&
      (totals.payable > 0 || (isChallan && items.some((item) => item.description.trim()))),
  );

  const heading = isInvoice && registered ? "Tax Invoice" : text.heading;
  const details: [string, string][] = [
    ...(secondDate && text.secondDate
      ? [[text.secondDate === "Due date" ? "Due" : text.secondDate, formatDate(secondDate)] as [string, string]]
      : []),
    ...(isChallan
      ? ([
          ["Vehicle no", vehicle.trim().toUpperCase()],
          ["E-way bill no", ewayBill.trim()],
        ] as [string, string][])
      : []),
  ].filter(([, value]) => value) as [string, string][];

  const sheet = (mark?: string) => (
    <div className="bg-white p-6 text-[13px] leading-relaxed text-black sm:p-8">
      {mark && <p className="mb-2 text-right text-xs font-bold uppercase">{mark}</p>}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-black pb-4">
        <div className="min-w-0 max-w-md">
          <p className="break-words text-xl font-bold">{seller.name || "Your business name"}</p>
          <p className="whitespace-pre-line break-words">{seller.address}</p>
          {seller.phone && <p>Phone: {seller.phone}</p>}
          {seller.gstin && <p className="font-semibold">GSTIN: {seller.gstin.toUpperCase()}</p>}
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold">{heading}</p>
          <p>
            {text.shortName} no: <strong>{number}</strong>
          </p>
          <p>Date: {formatDate(date)}</p>
          {details.map(([label, value]) => (
            <p key={label}>
              {label}: {value}
            </p>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap justify-between gap-4 py-4">
        <div className="min-w-0 max-w-md">
          <p className="text-xs font-bold">{text.other.onPaper}</p>
          <p className="break-words font-bold">{buyer.name || text.other.placeholder}</p>
          <p className="whitespace-pre-line break-words">{buyer.address}</p>
          {buyer.phone && <p>Phone: {buyer.phone}</p>}
          {buyer.gstin && <p>GSTIN: {buyer.gstin.toUpperCase()}</p>}
        </div>
        {isOrder ? (
          <div className="min-w-0 max-w-xs">
            <p className="text-xs font-bold">Deliver to</p>
            <p className="whitespace-pre-line break-words">{deliverTo.trim() || seller.address}</p>
            {paymentTerms.trim() && <p className="mt-1.5">Payment: {paymentTerms}</p>}
          </div>
        ) : (
          <div className="text-right">
            {isChallan && (
              <p>
                Reason: <strong>{reason}</strong>
              </p>
            )}
            {(registered || (isChallan && statesDiffer)) && buyer.state && (
              <p>
                Place of supply: {GST_STATES[buyer.state]} ({buyer.state})
              </p>
            )}
            {isInvoice && registered && <p>Reverse charge: No</p>}
          </div>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-y border-black">
              {[
                "#",
                "Description",
                isChallan ? "HSN" : "HSN/SAC",
                "Qty",
                ...(showPrices
                  ? [text.itemRate, registered || isChallan ? "Taxable value" : "Amount"]
                  : []),
              ].map((h, i) => (
                <th key={h} className={`px-1.5 py-2 font-bold ${i > 2 ? "text-right" : ""}`}>
                  {h}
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
                {showPrices && (
                  <>
                    <td className="whitespace-nowrap px-1.5 py-2 text-right">
                      {formatPaise(toPaise(line.item.rate))}
                    </td>
                    <td className="whitespace-nowrap px-1.5 py-2 text-right">{formatPaise(line.taxable)}</td>
                  </>
                )}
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
      <div
        className={`break-inside-avoid flex-wrap justify-between gap-6 pt-4 ${showPrices ? "flex" : "hidden"}`}
      >
        <div className="min-w-0 max-w-xs flex-1">
          <p className="text-xs font-bold">{isChallan ? "Value in words" : "Amount in words"}</p>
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
            [registered || isChallan ? "Taxable value" : "Subtotal", totals.taxable],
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
            <dt>{isChallan ? "Total value" : "Total"}</dt>
            <dd>{formatPaise(totals.payable)}</dd>
          </div>
        </dl>
      </div>
      <div className="flex break-inside-avoid flex-wrap items-end justify-between gap-6 pt-6">
        <div className="min-w-0 max-w-xs">
          <p className="whitespace-pre-line break-words">{notes}</p>
          {isChallan && (
            <p className="mt-12 border-t border-black pt-1">Received by: name, date and signature</p>
          )}
        </div>
        <div className="text-center">
          <p className="mb-12">For {seller.name || "your business"}</p>
          <p className="border-t border-black pt-1">{text.signature}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="grid gap-8 md:grid-cols-2">
        <fieldset className="min-w-0 space-y-4">
          <legend className="mb-3 text-lg font-bold text-[#141210]">{text.own.title}</legend>
          <PartyFields
            party={seller}
            onChange={updateSeller}
            gstinError={gstinError(seller)}
            gstinHint={text.own.gstinHint}
          />
          {!isChallan && !isOrder && (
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
          )}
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
          <legend className="mb-3 text-lg font-bold text-[#141210]">{text.other.title}</legend>
          <PartyFields
            party={buyer}
            onChange={(patch) => setBuyer(withStateFromGstin({ ...buyer, ...patch }))}
            gstinError={gstinError(buyer)}
            gstinHint={text.other.gstinHint}
          />
          {isOrder && (
            <Field label="Deliver to, optional" hint="Leave empty to use your business address.">
              <textarea
                className={`${inputClass} min-h-20`}
                value={deliverTo}
                onChange={(e) => setDeliverTo(e.target.value)}
              />
            </Field>
          )}
        </fieldset>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label={`${isOrder ? "Order" : text.shortName} number`} error={numberError}>
          <input className={inputClass} value={number} onChange={(e) => setNumber(e.target.value)} />
        </Field>
        <Field label="Date">
          <input type="date" className={inputClass} value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>
        {text.secondDate && (
          <Field label={text.secondDate}>
            <input
              type="date"
              className={inputClass}
              value={secondDate}
              onChange={(e) => setSecondDate(e.target.value)}
            />
          </Field>
        )}
        {isOrder && (
          <Field label="Payment terms, optional" className="sm:col-span-3">
            <input
              className={inputClass}
              value={paymentTerms}
              onChange={(e) => setPaymentTerms(e.target.value)}
              placeholder="50% advance, 50% within 15 days of delivery"
              maxLength={120}
            />
          </Field>
        )}
        {isChallan && (
          <>
            <Field label="Why are the goods moving?">
              <select className={inputClass} value={reason} onChange={(e) => setReason(e.target.value)}>
                {CHALLAN_REASONS.map((r) => (
                  <option key={r.label}>{r.label}</option>
                ))}
              </select>
            </Field>
            <Field label="Vehicle number, optional">
              <input
                className={`${inputClass} uppercase`}
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                placeholder="MH 09 AB 1234"
                maxLength={15}
              />
            </Field>
            <Field label="E-way bill number, optional">
              <input
                className={inputClass}
                inputMode="numeric"
                value={ewayBill}
                onChange={(e) => setEwayBill(e.target.value)}
                maxLength={15}
              />
            </Field>
          </>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-[#141210]">Items</h2>
          {isChallan && (
            <p className="mt-1 text-sm text-stone-600">
              GST rules ask for the value of the goods. If you are not registered, you can leave it
              empty and the challan shows quantities only.
            </p>
          )}
        </div>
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
            <Field label={isChallan ? "HSN" : "HSN/SAC"} className="sm:col-span-3 lg:col-span-2">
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
            <Field label={`${text.itemRate} (₹)`} className="sm:col-span-2 lg:col-span-2">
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

      <PrintSheet
        copies={isChallan ? CHALLAN_COPIES.map((mark) => sheet(mark)) : undefined}
        fileName={`${number.trim() || kind} ${buyer.name.trim()}`.trim()}
        ready={ready}
        notReadyText={
          isChallan
            ? "Add the sender, the receiver and at least one item."
            : isOrder
              ? "Add your business name, the supplier and at least one priced item."
              : "Add your business name, the customer and at least one priced item."
        }
      >
        {sheet(isChallan ? CHALLAN_COPIES[0] : undefined)}
      </PrintSheet>
      {isChallan && (
        <p className="text-sm text-stone-600">
          Three pages are printed: one for the receiver, one for the transporter and one for you.
        </p>
      )}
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
