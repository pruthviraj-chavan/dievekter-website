"use client";

import { useEffect, useRef, useState } from "react";
import JsBarcode from "jsbarcode";
import { Download } from "lucide-react";
import { Field, ResultPanel, downloadUrl, inputClass, primaryButtonClass, secondaryButtonClass } from "./ui";

const FORMATS = {
  CODE128: { label: "Code 128: letters and numbers", sample: "SKU-10245", error: "Use letters, numbers and common symbols only." },
  EAN13: { label: "EAN-13: retail products", sample: "890123456789", error: "Enter 12 digits, or 13 with the correct check digit." },
  UPC: { label: "UPC-A: retail products in the US", sample: "12345678901", error: "Enter 11 digits, or 12 with the correct check digit." },
  CODE39: { label: "Code 39: capital letters and numbers", sample: "ASSET 0042", error: "Use capital letters, numbers, spaces and - . $ / + % only." },
  ITF14: { label: "ITF-14: shipping cartons", sample: "1890123456789", error: "Enter 13 digits, or 14 with the correct check digit." },
} as const;

type Format = keyof typeof FORMATS;

export function BarcodeGenerator() {
  const [format, setFormat] = useState<Format>("CODE128");
  const [value, setValue] = useState<string>(FORMATS.CODE128.sample);
  const [title, setTitle] = useState("");
  const [valid, setValid] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const draw = (target: HTMLCanvasElement | SVGElement) => {
    let ok = true;
    JsBarcode(target, value.trim(), {
      format,
      width: 3,
      height: 120,
      fontSize: 26,
      margin: 24,
      background: "#ffffff",
      ...(title.trim() && { text: `${title.trim()}  ${value.trim()}` }),
      valid: (isValid: boolean) => {
        ok = isValid;
      },
    });
    return ok;
  };

  useEffect(() => {
    if (!canvasRef.current) return;
    try {
      setValid(Boolean(value.trim()) && draw(canvasRef.current));
    } catch {
      setValid(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- draw only reads these three values
  }, [value, format, title]);

  const downloadSvg = () => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    if (!draw(svg)) return;
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }),
    );
    downloadUrl(url, "barcode.svg");
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-5">
        <Field label="Barcode type">
          <select
            className={inputClass}
            value={format}
            onChange={(e) => {
              const next = e.target.value as Format;
              setFormat(next);
              setValue(FORMATS[next].sample);
            }}
          >
            {Object.entries(FORMATS).map(([key, f]) => (
              <option key={key} value={key}>
                {f.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Code" error={valid ? undefined : FORMATS[format].error}>
          <input
            className={`${inputClass} font-mono`}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            maxLength={48}
            aria-invalid={!valid}
          />
        </Field>
        {(format === "CODE128" || format === "CODE39") && (
          <Field label="Text before the code, optional" hint="Printed under the bars, for example the item name.">
            <input
              className={inputClass}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={30}
              placeholder="Cotton shirt M"
            />
          </Field>
        )}
      </div>
      <ResultPanel>
        <div className="flex min-h-40 items-center justify-center overflow-hidden rounded-xl border border-stone-200 bg-white">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`Barcode for ${value}`}
            className={valid ? "h-auto max-w-full" : "hidden"}
          />
          {!valid && <p className="p-6 text-center text-sm text-stone-500">Fix the code to see the barcode.</p>}
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            disabled={!valid}
            onClick={() => canvasRef.current && downloadUrl(canvasRef.current.toDataURL("image/png"), "barcode.png")}
            className={primaryButtonClass}
          >
            <Download className="h-4 w-4" /> PNG
          </button>
          <button type="button" disabled={!valid} onClick={downloadSvg} className={secondaryButtonClass}>
            <Download className="h-4 w-4" /> SVG for print
          </button>
        </div>
      </ResultPanel>
    </div>
  );
}
