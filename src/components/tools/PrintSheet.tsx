"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Printer } from "lucide-react";
import { primaryButtonClass } from "./ui";

/** Shows a document on the page and prints only that document, without the website around it. */
export function PrintSheet({
  children,
  copies,
  fileName,
  ready,
  notReadyText,
}: {
  children: ReactNode;
  /** One page is printed for each entry. Defaults to the document as shown. */
  copies?: ReactNode[];
  fileName: string;
  ready: boolean;
  notReadyText: string;
}) {
  const [root, setRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const element = document.createElement("div");
    element.id = "dv-print-root";
    document.body.appendChild(element);
    setRoot(element);
    return () => element.remove();
  }, []);

  const print = () => {
    const original = document.title;
    document.title = fileName;
    window.print();
    document.title = original;
  };

  return (
    <div>
      <h2 className="mb-3 text-lg font-bold text-[#141210]">Preview</h2>
      <div className="overflow-hidden rounded-2xl border border-stone-300 shadow-sm">{children}</div>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="button" disabled={!ready} onClick={print} className={primaryButtonClass}>
          <Printer className="h-4 w-4" /> Print or save as PDF
        </button>
        <p className="min-w-0 flex-1 basis-56 text-sm text-stone-600">
          {ready ? "In the print window, choose “Save as PDF” to get a file." : notReadyText}
        </p>
      </div>
      {root &&
        createPortal(
          (copies ?? [children]).map((copy, i) => (
            <div key={i} className={i > 0 ? "break-before-page" : undefined}>
              {copy}
            </div>
          )),
          root,
        )}
      <style>{`#dv-print-root{display:none}@media print{body>*{display:none!important}body>#dv-print-root{display:block!important}@page{size:A4;margin:10mm}}`}</style>
    </div>
  );
}
