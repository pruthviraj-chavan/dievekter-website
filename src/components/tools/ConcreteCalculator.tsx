"use client";

import { useState } from "react";
import { formatNumber, parseNumber } from "@/lib/tools/land";
import {
  CONCRETE_GRADES,
  M_PER_FT,
  concreteMaterials,
  toMetres,
  volumeFromCum,
  type ConcreteGradeId,
  type LengthUnit,
} from "@/lib/tools/materials";
import { Choice, CopyButton, Field, ResultPanel, ResultRow, inputClass } from "./ui";

type Shape = "box" | "round";

/** Length or height, width, thickness or diameter */
const EXAMPLES: Record<Shape, Record<LengthUnit, [string, string, string]>> = {
  box: { ft: ["20", "15", "5"], m: ["6", "4.5", "125"] },
  round: { ft: ["10", "", "12"], m: ["3", "", "300"] },
};

export function ConcreteCalculator() {
  const [shape, setShape] = useState<Shape>("box");
  const [unit, setUnit] = useState<LengthUnit>("ft");
  const [length, setLength] = useState(EXAMPLES.box.ft[0]);
  const [width, setWidth] = useState(EXAMPLES.box.ft[1]);
  const [thickness, setThickness] = useState(EXAMPLES.box.ft[2]);
  const [pieces, setPieces] = useState("1");
  const [waste, setWaste] = useState("5");
  const [gradeId, setGradeId] = useState<ConcreteGradeId>("M20");

  // Small sizes are given in inches or millimetres on site, long ones in feet or metres
  const small = (value: string) => parseNumber(value) * (unit === "ft" ? M_PER_FT / 12 : 0.001);
  const smallUnit = unit === "ft" ? "inches" : "mm";
  const longUnit = unit === "ft" ? "feet" : "metres";

  const onePiece =
    shape === "box"
      ? toMetres(parseNumber(length), unit) * toMetres(parseNumber(width), unit) * small(thickness)
      : (Math.PI / 4) * small(thickness) ** 2 * toMetres(parseNumber(length), unit);
  const concrete = volumeFromCum(onePiece * Math.max(1, Math.floor(parseNumber(pieces))));
  const materials = concreteMaterials(
    concrete.cum * (1 + Math.min(50, parseNumber(waste)) / 100),
    gradeId,
  );
  const bags = Math.ceil(materials.bags - 1e-9);
  const grade = CONCRETE_GRADES.find((g) => g.id === gradeId)!;

  // Another shape or unit starts again with sizes that make sense for it
  const start = (nextShape: Shape, nextUnit: LengthUnit) => {
    const [nextLength, nextWidth, nextThickness] = EXAMPLES[nextShape][nextUnit];
    setShape(nextShape);
    setUnit(nextUnit);
    setLength(nextLength);
    setWidth(nextWidth);
    setThickness(nextThickness);
  };

  const field = (label: string, value: string, set: (v: string) => void, hint?: string) => (
    <Field label={label} hint={hint}>
      <input
        className={inputClass}
        inputMode="decimal"
        value={value}
        onChange={(e) => set(e.target.value)}
      />
    </Field>
  );

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <Choice
          label="Shape"
          value={shape}
          onChange={(next) => start(next, unit)}
          options={[
            { value: "box", label: "Slab, beam or footing" },
            { value: "round", label: "Round column" },
          ]}
        />
        <Choice
          label="Measured in"
          value={unit}
          onChange={(next) => start(shape, next)}
          options={[
            { value: "ft", label: "Feet and inches" },
            { value: "m", label: "Metres and mm" },
          ]}
        />
        <div className="grid grid-cols-2 gap-3">
          {field(shape === "box" ? `Length (${longUnit})` : `Height (${longUnit})`, length, setLength)}
          {shape === "box" && field(`Width (${longUnit})`, width, setWidth)}
          {field(
            shape === "box" ? `Thickness (${smallUnit})` : `Diameter (${smallUnit})`,
            thickness,
            setThickness,
          )}
          {field("How many?", pieces, setPieces)}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Concrete grade" hint={`Used for ${grade.use}`}>
            <select
              className={inputClass}
              value={gradeId}
              onChange={(e) => setGradeId(e.target.value as ConcreteGradeId)}
            >
              {CONCRETE_GRADES.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.id} ({g.parts.join(":")})
                </option>
              ))}
            </select>
          </Field>
          {field("Extra for waste (%)", waste, setWaste)}
        </div>
      </div>
      <ResultPanel>
        <dl aria-live="polite">
          <ResultRow
            label="Concrete to fill"
            value={`${formatNumber(concrete.cum)} m³ (${formatNumber(Math.round(concrete.cuft * 10) / 10)} cft)`}
          />
          <ResultRow
            label="Sand"
            value={`${formatNumber(materials.sand.cuft)} cft (${formatNumber(materials.sand.brass)} brass)`}
          />
          <ResultRow
            label="Stone (khadi)"
            value={`${formatNumber(materials.stone.cuft)} cft (${formatNumber(materials.stone.brass)} brass)`}
          />
          <ResultRow
            label="Water, at most"
            value={`${Math.round(materials.waterLitres).toLocaleString("en-IN")} litres`}
          />
          <ResultRow strong label="Cement, 50 kg bags" value={bags.toLocaleString("en-IN")} />
        </dl>
        <CopyButton
          text={[
            `${gradeId} concrete: ${formatNumber(concrete.cum)} m³`,
            `Cement: ${bags} bags`,
            `Sand: ${formatNumber(materials.sand.brass)} brass`,
            `Stone: ${formatNumber(materials.stone.brass)} brass`,
          ].join("\n")}
          label="Copy list"
          className="mt-4"
        />
      </ResultPanel>
    </div>
  );
}
