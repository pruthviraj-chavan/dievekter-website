export const M_PER_FT = 0.3048;
export const CUM_PER_CUFT = M_PER_FT ** 3;
/** In Maharashtra one brass of sand, stone or soil is 100 cubic feet. */
export const CUFT_PER_BRASS = 100;

export type LengthUnit = "ft" | "m";

export function toMetres(value: number, unit: LengthUnit): number {
  return unit === "ft" ? value * M_PER_FT : value;
}

export interface Volume {
  cum: number;
  cuft: number;
  brass: number;
}

export function volumeFromCum(cum: number): Volume {
  const cuft = cum / CUM_PER_CUFT;
  return { cum, cuft, brass: cuft / CUFT_PER_BRASS };
}

/**
 * Nominal mixes: cement, sand and stone by volume, as used on site. The water figure is the most
 * that IS 456:2000 (Table 9) allows for each 50 kg bag.
 */
export const CONCRETE_GRADES = [
  { id: "M20", parts: [1, 1.5, 3], waterPerBag: 30, use: "slabs, beams, columns" },
  { id: "M15", parts: [1, 2, 4], waterPerBag: 32, use: "floors, plain concrete" },
  { id: "M10", parts: [1, 3, 6], waterPerBag: 34, use: "levelling under footings" },
  { id: "M7.5", parts: [1, 4, 8], waterPerBag: 45, use: "levelling under footings" },
  { id: "M5", parts: [1, 5, 10], waterPerBag: 60, use: "filling, mass concrete" },
] as const;

export type ConcreteGradeId = (typeof CONCRETE_GRADES)[number]["id"];

/** Loose material shrinks when it is mixed and compacted, so 1 m³ of concrete needs 1.54 m³ of it. */
const DRY_FACTOR = 1.54;
const CEMENT_KG_PER_CUM = 1440;
const BAG_KG = 50;

export interface ConcreteMaterials {
  bags: number;
  sand: Volume;
  stone: Volume;
  waterLitres: number;
}

export function concreteMaterials(concreteCum: number, gradeId: ConcreteGradeId): ConcreteMaterials {
  const grade = CONCRETE_GRADES.find((g) => g.id === gradeId)!;
  const [cement, sand, stone] = grade.parts;
  const onePart = (concreteCum * DRY_FACTOR) / (cement + sand + stone);
  const bags = (onePart * cement * CEMENT_KG_PER_CUM) / BAG_KG;
  return {
    bags,
    sand: volumeFromCum(onePart * sand),
    stone: volumeFromCum(onePart * stone),
    waterLitres: bags * grade.waterPerBag,
  };
}
