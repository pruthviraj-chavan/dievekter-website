"use client";

import { useState } from "react";
import {
  acreAndGuntha,
  formatNumber,
  fromSqm,
  parseNumber,
  satbaraToSqm,
} from "@/lib/tools/land";
import { CopyButton, Field, ResultPanel, ResultRow, inputClass } from "./ui";

type Parts = [string, string, string];

const PART_LABELS = [
  { en: "Hectare", mr: "हे." },
  { en: "Are", mr: "आर" },
  { en: "Sq. m", mr: "चौ.मी." },
];

function toArea(parts: Parts): number {
  return satbaraToSqm(parseNumber(parts[0]), parseNumber(parts[1]), parseNumber(parts[2]));
}

function AreaRow({
  title,
  hint,
  parts,
  onChange,
}: {
  title: string;
  hint: string;
  parts: Parts;
  onChange: (parts: Parts) => void;
}) {
  const tooBig = parseNumber(parts[1]) >= 100 || parseNumber(parts[2]) >= 100;
  return (
    <fieldset className="min-w-0">
      <legend className="text-sm font-bold text-[#141210]">{title}</legend>
      <p className="mb-2 mt-0.5 text-xs text-stone-500">{hint}</p>
      <div className="grid grid-cols-3 items-end gap-2">
        {PART_LABELS.map((label, i) => (
          <Field key={label.en} label={`${label.en} · ${label.mr}`}>
            <input
              className={inputClass}
              inputMode="decimal"
              value={parts[i]}
              placeholder="0"
              onChange={(e) => {
                const next: Parts = [...parts];
                next[i] = e.target.value;
                onChange(next);
              }}
            />
          </Field>
        ))}
      </div>
      {tooBig && (
        <p className="mt-1.5 text-xs font-medium text-red-700">
          Are and square metre are normally below 100. Check that each number is in the right box.
        </p>
      )}
    </fieldset>
  );
}

export function SatbaraCalculator() {
  const [main, setMain] = useState<Parts>(["0", "40", "50"]);
  const [kharaba, setKharaba] = useState<Parts>(["", "", ""]);
  const [shares, setShares] = useState("1");

  const mainSqm = toArea(main);
  const kharabaSqm = toArea(kharaba);
  const total = mainSqm + kharabaSqm;
  const shareCount = Math.max(1, Math.floor(parseNumber(shares)) || 1);
  const rows: [string, string][] = [
    ["Guntha · गुंठा", formatNumber(fromSqm(total, "guntha"))],
    ["Acre · एकर", formatNumber(fromSqm(total, "acre"))],
    ["Square feet · चौरस फूट", formatNumber(fromSqm(total, "sqft"))],
    ["Square metres · चौरस मीटर", formatNumber(total)],
    ["Hectare · हेक्टर", formatNumber(fromSqm(total, "hectare"))],
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-6">
        <AreaRow
          title="(अ) लागवड योग्य क्षेत्र · Cultivable area"
          hint="Copy the three numbers as printed. 0.40.50 means 0, 40 and 50."
          parts={main}
          onChange={setMain}
        />
        <AreaRow
          title="(ब) पोटखराब क्षेत्र · Pot kharaba, if any"
          hint="Land inside the plot that cannot be farmed. Leave it empty if there is none."
          parts={kharaba}
          onChange={setKharaba}
        />
        <Field label="Number of equal shares, optional" hint="Type 3 if three people own equal parts.">
          <input
            className={inputClass}
            inputMode="numeric"
            value={shares}
            onChange={(e) => setShares(e.target.value)}
          />
        </Field>
      </div>
      <ResultPanel>
        <dl aria-live="polite">
          {rows.map(([label, value]) => (
            <ResultRow key={label} label={label} value={value} />
          ))}
          {kharabaSqm > 0 && (
            <ResultRow label="Without pot kharaba" value={acreAndGuntha(mainSqm)} />
          )}
          {shareCount > 1 && (
            <ResultRow label={`One share of ${shareCount}`} value={acreAndGuntha(total / shareCount)} />
          )}
          <ResultRow strong label="एकूण क्षेत्र · Total area" value={acreAndGuntha(total)} />
        </dl>
        <CopyButton
          text={[`Total area: ${acreAndGuntha(total)}`, ...rows.map(([l, v]) => `${l}: ${v}`)].join("\n")}
          label="Copy result"
          className="mt-4"
        />
      </ResultPanel>
    </div>
  );
}
