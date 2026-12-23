"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/** 16px text stops iPhones from zooming in when a field is tapped. */
export const inputClass =
  "w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-base text-[#141210] placeholder:text-stone-400 focus:border-[#FF5422] focus:outline-none focus:ring-2 focus:ring-[#FF5422]/25 aria-[invalid=true]:border-red-500";

export const primaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#C83B12] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#a83210] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5422] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-stone-300";

export const secondaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#141210] transition-colors hover:border-[#FF5422] hover:text-[#C83B12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5422] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

export function Field({
  label,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cn("block min-w-0", className)}>
      <span className="mb-1.5 block text-sm font-semibold text-[#141210]">{label}</span>
      {children}
      {error ? (
        <span role="alert" className="mt-1 block text-xs font-medium text-red-700">
          {error}
        </span>
      ) : (
        hint && <span className="mt-1 block text-xs text-stone-500">{hint}</span>
      )}
    </label>
  );
}

export function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: NoInfer<T>; label: string }[];
  value: T;
  onChange: (value: NoInfer<T>) => void;
}) {
  return (
    <div role="group" aria-label={label} className="min-w-0">
      <span className="mb-1.5 block text-sm font-semibold text-[#141210]">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5422] focus-visible:ring-offset-2",
              value === option.value
                ? "border-[#141210] bg-[#141210] text-white"
                : "border-stone-300 bg-white text-stone-700 hover:border-[#FF5422]",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function CopyButton({
  text,
  label = "Copy",
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      disabled={!text}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setCopied(false), 1500);
        } catch {
          // The browser refused clipboard access; the text is still on screen to select
        }
      }}
      className={cn(secondaryButtonClass, "px-4 py-2", className)}
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}

export function ResultRow({
  label,
  value,
  strong,
}: {
  label: string;
  value: ReactNode;
  strong?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-4 py-2.5",
        strong ? "border-t-2 border-[#141210] text-lg font-bold text-[#141210]" : "text-stone-700",
      )}
    >
      <dt className={cn("min-w-0", !strong && "text-sm")}>{label}</dt>
      <dd className="max-w-[65%] shrink-0 break-words text-right font-semibold tabular-nums">{value}</dd>
    </div>
  );
}

export function ResultPanel({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-[#FBE0D4] bg-[#FFF8F5] p-5 sm:p-6">{children}</div>
  );
}

export function downloadUrl(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
