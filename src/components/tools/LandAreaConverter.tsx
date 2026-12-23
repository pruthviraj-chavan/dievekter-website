"use client";

import { useState } from "react";
import {
  LAND_UNITS,
  SQM_PER_SQFT,
  acreAndGuntha,
  formatNumber,
  fromSqm,
  landUnit,
  parseNumber,
  toSqm,
  type LandUnitId,
} from "@/lib/tools/land";
import { formatPaise, toPaise } from "@/lib/tools/gst";
import { Choice, CopyButton, Field, ResultPanel, ResultRow, inputClass } from "./ui";

type Mode = "area" | "plot";

export function LandAreaConverter() {
  const [mode, setMode] = useState<Mode>("area");
  const [value, setValue] = useState("1");
  const [unit, setUnit] = useState<LandUnitId>("guntha");
  const [length, setLength] = useState("40");
  const [width, setWidth] = useState("30");
  const [side, setSide] = useState<"ft" | "m">("ft");
  const [price, setPrice] = useState("");

  const sqm =
    mode === "area"
      ? toSqm(parseNumber(value), unit)
      : parseNumber(length) * parseNumber(width) * (side === "ft" ? SQM_PER_SQFT : 1);
  const rows = LAND_UNITS.filter((u) => mode === "plot" || u.id !== unit);
  const pricePaise = toPaise(price);
  const given =
    mode === "area"
      ? `${value || 0} ${landUnit(unit).name.toLowerCase()}`
      : `${length || 0} × ${width || 0} ${side}`;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <Choice
          label="What do you know?"
          value={mode}
          onChange={setMode}
          options={[
            { value: "area", label: "The area" },
            { value: "plot", label: "Length and width" },
          ]}
        />
        {mode === "area" ? (
          <div className="grid grid-cols-2 gap-3">
            <Field label="Area">
              <input
                className={inputClass}
                inputMode="decimal"
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
            </Field>
            <Field label="Unit">
              <select
                className={inputClass}
                value={unit}
                onChange={(e) => setUnit(e.target.value as LandUnitId)}
              >
                {LAND_UNITS.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} · {u.marathi}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        ) : (
          <>
            <Choice
              label="Measured in"
              value={side}
              onChange={setSide}
              options={[
                { value: "ft", label: "Feet" },
                { value: "m", label: "Metres" },
              ]}
            />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Length">
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                />
              </Field>
              <Field label="Width">
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                />
              </Field>
            </div>
          </>
        )}
        <Field label="Total price (₹), optional" hint="Shows the rate for each square foot, guntha and acre.">
          <input
            className={inputClass}
            inputMode="decimal"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="1500000"
          />
        </Field>
      </div>
      <ResultPanel>
        <dl aria-live="polite">
          {rows.map((u) => (
            <ResultRow
              key={u.id}
              label={`${u.name} · ${u.marathi}`}
              value={formatNumber(fromSqm(sqm, u.id))}
            />
          ))}
          <ResultRow strong label="In acre and guntha" value={acreAndGuntha(sqm)} />
          {pricePaise > 0 &&
            sqm > 0 &&
            (["sqft", "guntha", "acre"] as const).map((id) => (
              <ResultRow
                key={id}
                label={`Price per ${id === "sqft" ? "square foot" : id}`}
                value={formatPaise(Math.round(pricePaise / fromSqm(sqm, id)))}
              />
            ))}
        </dl>
        <CopyButton
          text={[
            `${given} =`,
            ...rows.map((u) => `${formatNumber(fromSqm(sqm, u.id))} ${u.name.toLowerCase()}`),
          ].join("\n")}
          label="Copy result"
          className="mt-4"
        />
      </ResultPanel>
    </div>
  );
}
