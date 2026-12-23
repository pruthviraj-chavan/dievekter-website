"use client";

import { useState } from "react";
import { parseCidr, type CidrInfo } from "@/lib/tools/developer";
import { Field, ResultPanel, ResultRow, inputClass } from "./ui";

export function CidrCalculator() {
  const [input, setInput] = useState("192.168.1.0/24");

  let info: CidrInfo | null = null;
  let error = "";
  try {
    info = parseCidr(input);
  } catch (e) {
    error = e instanceof Error ? e.message : "This range cannot be read.";
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <Field label="IPv4 range (CIDR)" error={input.trim() ? error || undefined : undefined}>
          <input
            className={`${inputClass} font-mono text-lg`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
          />
        </Field>
        <div className="mt-3 flex flex-wrap gap-2">
          {["10.0.0.0/16", "172.16.0.0/20", "192.168.1.0/26", "203.0.113.8/30", "10.0.0.0/31"].map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setInput(sample)}
              className="rounded-full border border-stone-300 px-3 py-1.5 font-mono text-xs text-stone-700 hover:border-[#FF5422]"
            >
              {sample}
            </button>
          ))}
        </div>
      </div>
      <ResultPanel>
        {info ? (
          <dl aria-live="polite">
            <ResultRow label="Network address" value={info.network} />
            <ResultRow label="First usable address" value={info.first} />
            <ResultRow label="Last usable address" value={info.last} />
            <ResultRow label="Broadcast address" value={info.usable === info.total ? "None" : info.broadcast} />
            <ResultRow label="Subnet mask" value={info.mask} />
            <ResultRow label="Wildcard mask" value={info.wildcard} />
            <ResultRow label="Type" value={info.scope} />
            <ResultRow strong label="Usable addresses" value={info.usable.toLocaleString("en-IN")} />
          </dl>
        ) : (
          <p className="text-sm text-stone-600">Enter a range to see its addresses.</p>
        )}
      </ResultPanel>
    </div>
  );
}
