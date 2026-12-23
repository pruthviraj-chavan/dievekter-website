"use client";

import { useMemo, useState } from "react";
import { reindentJson } from "@/lib/tools/developer";
import { Choice, CopyButton, downloadUrl, inputClass, secondaryButtonClass } from "./ui";

const INDENTS = { "2": "  ", "4": "    ", tab: "\t", min: "" } as const;
type Indent = keyof typeof INDENTS;

const SAMPLE = '{"order":{"id":12345678901234567890,"customer":"Asha","items":[{"sku":"A-1","qty":2}],"paid":true}}';

export function JsonFormatter() {
  const [input, setInput] = useState("");
  const [indent, setIndent] = useState<Indent>("2");

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: "" };
    try {
      JSON.parse(input);
      return { output: reindentJson(input, INDENTS[indent]), error: "" };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "This is not valid JSON." };
    }
  }, [input, indent]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Choice
          label="Output"
          value={indent}
          onChange={setIndent}
          options={[
            { value: "2", label: "2 spaces" },
            { value: "4", label: "4 spaces" },
            { value: "tab", label: "Tabs" },
            { value: "min", label: "Minified" },
          ]}
        />
        <button type="button" onClick={() => setInput(SAMPLE)} className={`${secondaryButtonClass} px-4 py-2`}>
          Load an example
        </button>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <label className="block min-w-0">
          <span className="mb-1.5 block text-sm font-semibold text-[#141210]">Your JSON</span>
          <textarea
            className={`${inputClass} h-80 font-mono text-sm`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='{"paste": "your JSON here"}'
            spellCheck={false}
            aria-invalid={Boolean(error)}
          />
        </label>
        <div className="min-w-0">
          <p className="mb-1.5 text-sm font-semibold text-[#141210]">Formatted</p>
          {error ? (
            <p
              role="alert"
              className="h-80 overflow-auto rounded-xl border border-red-200 bg-red-50 p-4 font-mono text-sm text-red-800"
            >
              {error}
            </p>
          ) : (
            <pre
              tabIndex={0}
              aria-label="Formatted JSON"
              className="h-80 overflow-auto rounded-xl border border-stone-200 bg-stone-50 p-4 font-mono text-sm text-[#141210]"
            >
              {output || "The result appears here as you type."}
            </pre>
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <CopyButton text={output} label="Copy result" />
        <button
          type="button"
          disabled={!output}
          onClick={() => {
            const url = URL.createObjectURL(new Blob([output], { type: "application/json" }));
            downloadUrl(url, "formatted.json");
            setTimeout(() => URL.revokeObjectURL(url), 1000);
          }}
          className={`${secondaryButtonClass} px-4 py-2`}
        >
          Download
        </button>
        {output && <span className="text-sm font-semibold text-green-800">Valid JSON</span>}
      </div>
    </div>
  );
}
