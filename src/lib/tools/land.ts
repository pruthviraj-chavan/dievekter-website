/** One foot is exactly 0.3048 m, so every unit below is exact and not a rounded conversion factor. */
export const SQM_PER_SQFT = 0.3048 * 0.3048;

export type LandUnitId = "guntha" | "acre" | "hectare" | "are" | "sqft" | "sqm" | "sqyd" | "cent";

export interface LandUnit {
  id: LandUnitId;
  name: string;
  marathi: string;
  sqm: number;
}

export const LAND_UNITS: readonly LandUnit[] = [
  { id: "guntha", name: "Guntha", marathi: "गुंठा", sqm: 1089 * SQM_PER_SQFT },
  { id: "acre", name: "Acre", marathi: "एकर", sqm: 43560 * SQM_PER_SQFT },
  { id: "hectare", name: "Hectare", marathi: "हेक्टर", sqm: 10000 },
  { id: "are", name: "Are (R)", marathi: "आर", sqm: 100 },
  { id: "sqft", name: "Square feet", marathi: "चौरस फूट", sqm: SQM_PER_SQFT },
  { id: "sqm", name: "Square metres", marathi: "चौरस मीटर", sqm: 1 },
  { id: "sqyd", name: "Square yards (gaj)", marathi: "चौरस वार", sqm: 9 * SQM_PER_SQFT },
  { id: "cent", name: "Cent", marathi: "सेंट", sqm: 435.6 * SQM_PER_SQFT },
];

export function landUnit(id: LandUnitId): LandUnit {
  return LAND_UNITS.find((unit) => unit.id === id)!;
}

export function toSqm(value: number, unit: LandUnitId): number {
  return value * landUnit(unit).sqm;
}

export function fromSqm(sqm: number, unit: LandUnitId): number {
  return sqm / landUnit(unit).sqm;
}

/** Hectare, are and square metre, the three numbers printed on a Maharashtra 7/12 extract. */
export function satbaraToSqm(hectare: number, are: number, sqm: number): number {
  return hectare * 10000 + are * 100 + sqm;
}

/** "2 acre 12.5 guntha", the way land is usually spoken about. */
export function acreAndGuntha(sqm: number): string {
  const gunthas = Math.round(fromSqm(sqm, "guntha") * 100) / 100;
  const acres = Math.floor(gunthas / 40);
  const rest = Math.round((gunthas - acres * 40) * 100) / 100;
  return [acres ? `${acres.toLocaleString("en-IN")} acre` : "", rest || !acres ? `${rest} guntha` : ""]
    .filter(Boolean)
    .join(" ");
}

/** Reads what people type: "1,089", " 2.5 ". Anything that is not a positive number becomes 0. */
export function parseNumber(value: string): number {
  const n = Number(value.replace(/,/g, "").trim());
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** Two decimals for large numbers, more for small ones, so 1 guntha is 0.025 acre and not 0.03. */
export function formatNumber(n: number): string {
  if (!n) return "0";
  const decimals = n >= 1000 ? 2 : n >= 1 ? 3 : 5;
  return n.toLocaleString("en-IN", { maximumFractionDigits: decimals });
}
