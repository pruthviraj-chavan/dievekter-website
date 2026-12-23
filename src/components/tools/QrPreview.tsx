"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download } from "lucide-react";
import { downloadUrl, primaryButtonClass } from "./ui";

const SIZE = 1000;

/** Draws the QR code with an optional caption on one PNG, ready to print. */
async function renderPoster(value: string, title: string, lines: string[]): Promise<string> {
  const qr = document.createElement("canvas");
  await QRCode.toCanvas(qr, value, { width: SIZE, margin: 2, errorCorrectionLevel: "M" });

  const caption = lines.filter(Boolean);
  const canvas = document.createElement("canvas");
  canvas.width = SIZE + 120;
  canvas.height = SIZE + 120 + (title ? 110 : 0) + caption.length * 60;
  const ctx = canvas.getContext("2d");
  if (!ctx) return qr.toDataURL("image/png");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#141210";
  ctx.textAlign = "center";
  let y = 60;
  if (title) {
    ctx.font = "bold 60px sans-serif";
    ctx.fillText(title, canvas.width / 2, y + 50, canvas.width - 80);
    y += 110;
  }
  ctx.drawImage(qr, 60, y);
  y += SIZE + 40;
  ctx.font = "40px sans-serif";
  caption.forEach((line, i) => ctx.fillText(line, canvas.width / 2, y + i * 60, canvas.width - 80));
  return canvas.toDataURL("image/png");
}

export function QrPreview({
  value,
  title = "",
  lines = [],
  filename,
  emptyText,
}: {
  value: string;
  title?: string;
  lines?: string[];
  filename: string;
  emptyText: string;
}) {
  const [image, setImage] = useState("");
  const caption = lines.join("\n");

  useEffect(() => {
    let active = true;
    if (!value) {
      setImage("");
      return;
    }
    renderPoster(value, title, caption.split("\n"))
      .then((url) => active && setImage(url))
      .catch(() => active && setImage(""));
    return () => {
      active = false;
    };
  }, [value, title, caption]);

  return (
    <div className="flex flex-col items-center gap-4">
      {value && image ? (
        // eslint-disable-next-line @next/next/no-img-element -- generated in the browser
        <img
          src={image}
          alt={`QR code${title ? ` for ${title}` : ""}`}
          className="w-full max-w-[280px] rounded-xl border border-stone-200 bg-white"
        />
      ) : (
        <div className="flex aspect-square w-full max-w-[280px] items-center justify-center rounded-xl border-2 border-dashed border-stone-300 p-6 text-center text-sm text-stone-500">
          {emptyText}
        </div>
      )}
      <button
        type="button"
        disabled={!value || !image}
        onClick={() => downloadUrl(image, filename)}
        className={primaryButtonClass}
      >
        <Download className="h-4 w-4" /> Download PNG
      </button>
    </div>
  );
}
