/** All money here is in paise (integers) so that totals always add up. */

export type GstMode = "add" | "remove";
export type SupplyType = "intra" | "inter";

export interface GstBreakup {
  taxable: number;
  cgst: number;
  sgst: number;
  igst: number;
  tax: number;
  total: number;
}

export function toPaise(value: string | number): number {
  const n = typeof value === "number" ? value : Number(String(value).replace(/,/g, "").trim());
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : 0;
}

export function calculateGst(
  amount: number,
  ratePercent: number,
  mode: GstMode,
  supply: SupplyType,
): GstBreakup {
  const rate = Math.max(0, ratePercent) / 100;
  let taxable = amount;
  let tax: number;

  if (mode === "add") {
    tax = supply === "intra" ? 2 * Math.round((amount * rate) / 2) : Math.round(amount * rate);
  } else {
    const inclusiveTax = amount - amount / (1 + rate);
    tax =
      supply === "intra" ? 2 * Math.round(inclusiveTax / 2) : Math.round(inclusiveTax);
    taxable = amount - tax;
  }

  const half = supply === "intra" ? tax / 2 : 0;
  return {
    taxable,
    cgst: half,
    sgst: half,
    igst: supply === "inter" ? tax : 0,
    tax,
    total: taxable + tax,
  };
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPaise(paise: number): string {
  return inr.format(paise / 100);
}
