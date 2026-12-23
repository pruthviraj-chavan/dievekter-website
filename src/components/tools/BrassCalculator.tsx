"use client";

import { useState } from "react";
import { formatNumber, parseNumber } from "@/lib/tools/land";
import { CUM_PER_CUFT, CUFT_PER_BRASS, toMetres, volumeFromCum, type LengthUnit } from "@/lib/tools/materials";
import { formatPaise, toPaise } from "@/lib/tools/gst";
import { Choice, CopyButton, Field, ResultPanel, ResultRow, inputClass } from "./ui";

type Mode = "measure" | "convert";
type VolumeUnit = "brass" | "cuft" | "cum";

const CUM_PER_UNIT: Record<VolumeUnit, number> = {
  brass: CUFT_PER_BRASS * CUM_PER_CUFT,
  cuft: CUM_PER_CUFT,
  cum: 1,
};

export function BrassCalculator() {
  const [mode, setMode] = useState<Mode>("measure");
  const [unit, setUnit] = useState<LengthUnit>("ft");
  const [length, setLength] = useState("10");
  const [width, setWidth] = useState("5");
  const [height, setHeight] = useState("2");
  const [trips, setTrips] = useState("1");
  const [value, setValue] = useState("1");
  const [volumeUnit, setVolumeUnit] = useState<VolumeUnit>("brass");
  const [density, setDensity] = useState("1600");
  const [rate, setRate] = useState("");

  const cum =
    mode === "measure"
      ? [length, width, height].reduce((acc, side) => acc * toMetres(parseNumber(side), unit), 1) *
        Math.max(1, Math.floor(parseNumber(trips)))
      : parseNumber(value) * CUM_PER_UNIT[volumeUnit];
  const volume = volumeFromCum(cum);
  const tonnes = (cum * parseNumber(density)) / 1000;
  const cost = Math.round(volume.brass * toPaise(rate));

  const field = (label: string, current: string, set: (v: string) => void, hint?: string) => (
    <Field label={label} hint={hint}>
      <input
        className={inputClass}
        inputMode="decimal"
        value={current}
        onChange={(e) => set(e.target.value)}
      />
    </Field>
  );

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <Choice
          label="What do you want to do?"
          value={mode}
          onChange={setMode}
          options={[
            { value: "measure", label: "Measure a truck or heap" },
            { value: "convert", label: "Convert a number" },
          ]}
        />
        {mode === "measure" ? (
          <>
            <Choice
              label="Measured in"
              value={unit}
              onChange={setUnit}
              options={[
                { value: "ft", label: "Feet" },
                { value: "m", label: "Metres" },
              ]}
            />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-2">
              {field("Length", length, setLength)}
              {field("Width", width, setWidth)}
              {field("Height", height, setHeight, "6 inches = 0.5 feet")}
              {field("Trips", trips, setTrips)}
            </div>
          </>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {field("Quantity", value, setValue)}
            <Field label="Unit">
              <select
                className={inputClass}
                value={volumeUnit}
                onChange={(e) => setVolumeUnit(e.target.value as VolumeUnit)}
              >
                <option value="brass">Brass · ब्रास</option>
                <option value="cuft">Cubic feet (cft)</option>
                <option value="cum">Cubic metres (m³)</option>
              </select>
            </Field>
          </div>
        )}
        <div className="grid grid-cols-2 gap-3">
          {field("Rate per brass (₹)", rate, setRate, "Optional")}
          {field("Weight, kg per m³", density, setDensity, "About 1,600 for dry sand")}
        </div>
      </div>
      <ResultPanel>
        <dl aria-live="polite">
          <ResultRow label="Cubic feet (cft)" value={formatNumber(volume.cuft)} />
          <ResultRow label="Cubic metres (m³)" value={formatNumber(volume.cum)} />
          <ResultRow label="Weight, roughly" value={`${formatNumber(Math.round(tonnes * 10) / 10)} tonnes`} />
          {cost > 0 && <ResultRow label="Cost" value={formatPaise(cost)} />}
          <ResultRow strong label="Brass · ब्रास" value={formatNumber(volume.brass)} />
        </dl>
        <CopyButton
          text={`${formatNumber(volume.brass)} brass = ${formatNumber(volume.cuft)} cft = ${formatNumber(volume.cum)} m³${cost > 0 ? `\nCost: ${formatPaise(cost)}` : ""}`}
          label="Copy result"
          className="mt-4"
        />
      </ResultPanel>
    </div>
  );
}
