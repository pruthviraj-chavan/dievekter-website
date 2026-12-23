"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { uuidV7 } from "@/lib/tools/developer";
import { Choice, CopyButton, Field, inputClass, primaryButtonClass } from "./ui";

export function UuidGenerator() {
  const [version, setVersion] = useState<"4" | "7">("4");
  const [count, setCount] = useState("5");
  const [style, setStyle] = useState<"plain" | "upper" | "compact">("plain");
  const [ids, setIds] = useState<string[]>([]);

  const generate = useCallback(() => {
    const total = Math.min(1000, Math.max(1, Math.floor(Number(count)) || 1));
    const now = Date.now();
    // One millisecond apart, so that a version 7 batch sorts in the order it was made
    setIds(Array.from({ length: total }, (_, i) => (version === "7" ? uuidV7(now + i) : crypto.randomUUID())));
  }, [count, version]);

  useEffect(generate, [generate]);

  const text = ids
    .map((id) => (style === "upper" ? id.toUpperCase() : style === "compact" ? id.replace(/-/g, "") : id))
    .join("\n");

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-3">
        <Choice
          label="Version"
          value={version}
          onChange={setVersion}
          options={[
            { value: "4", label: "v4 random" },
            { value: "7", label: "v7 sortable" },
          ]}
        />
        <Choice
          label="Style"
          value={style}
          onChange={setStyle}
          options={[
            { value: "plain", label: "abc-123" },
            { value: "upper", label: "ABC-123" },
            { value: "compact", label: "No hyphens" },
          ]}
        />
        <Field label="How many (up to 1,000)">
          <input className={inputClass} inputMode="numeric" value={count} onChange={(e) => setCount(e.target.value)} />
        </Field>
      </div>
      <pre
        tabIndex={0}
        aria-label="Generated UUIDs"
        className="max-h-96 min-h-40 overflow-auto rounded-xl border border-stone-200 bg-stone-50 p-4 font-mono text-sm leading-7 text-[#141210]"
      >
        {text}
      </pre>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={generate} className={primaryButtonClass}>
          <RefreshCw className="h-4 w-4" /> Generate again
        </button>
        <CopyButton text={text} label={ids.length === 1 ? "Copy" : "Copy all"} />
      </div>
    </div>
  );
}
