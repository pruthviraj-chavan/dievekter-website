"use client";

import { useMemo, useState } from "react";
import { format, type SqlLanguage } from "sql-formatter";
import { CopyButton, Field, inputClass, secondaryButtonClass } from "./ui";

const DIALECTS: { value: SqlLanguage; label: string }[] = [
  { value: "sql", label: "Standard SQL" },
  { value: "mysql", label: "MySQL" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "transactsql", label: "SQL Server" },
  { value: "sqlite", label: "SQLite" },
  { value: "plsql", label: "Oracle PL/SQL" },
  { value: "bigquery", label: "BigQuery" },
];

const SAMPLE =
  "select c.name, count(o.id) as orders, sum(o.total) as revenue from customers c left join orders o on o.customer_id = c.id where o.status = 'paid, shipped' and o.created_at >= '2026-04-01' group by c.name having sum(o.total) > 10000 order by revenue desc limit 20;";

export function SqlFormatter() {
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState<SqlLanguage>("sql");
  const [keywordCase, setKeywordCase] = useState<"upper" | "lower" | "preserve">("upper");

  const { output, error } = useMemo(() => {
    if (!input.trim()) return { output: "", error: "" };
    try {
      return { output: format(input, { language, keywordCase, tabWidth: 2 }), error: "" };
    } catch (e) {
      const message = e instanceof Error ? e.message.split("\n")[0] : "";
      return { output: "", error: message || "This SQL could not be read. Try another dialect." };
    }
  }, [input, language, keywordCase]);

  return (
    <div className="space-y-5">
      <div className="grid items-end gap-4 sm:grid-cols-3">
        <Field label="Database">
          <select
            className={inputClass}
            value={language}
            onChange={(e) => setLanguage(e.target.value as SqlLanguage)}
          >
            {DIALECTS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Keywords">
          <select
            className={inputClass}
            value={keywordCase}
            onChange={(e) => setKeywordCase(e.target.value as typeof keywordCase)}
          >
            <option value="upper">UPPERCASE</option>
            <option value="lower">lowercase</option>
            <option value="preserve">Leave as they are</option>
          </select>
        </Field>
        <button type="button" onClick={() => setInput(SAMPLE)} className={secondaryButtonClass}>
          Load an example
        </button>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <label className="block min-w-0">
          <span className="mb-1.5 block text-sm font-semibold text-[#141210]">Your query</span>
          <textarea
            className={`${inputClass} h-80 font-mono text-sm`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="select * from orders where …"
            spellCheck={false}
          />
        </label>
        <div className="min-w-0">
          <p className="mb-1.5 text-sm font-semibold text-[#141210]">Formatted</p>
          {error ? (
            <p role="alert" className="h-80 overflow-auto rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              {error}
            </p>
          ) : (
            <pre
              tabIndex={0}
              aria-label="Formatted SQL"
              className="h-80 overflow-auto rounded-xl border border-stone-200 bg-stone-50 p-4 font-mono text-sm text-[#141210]"
            >
              {output || "The result appears here as you type."}
            </pre>
          )}
        </div>
      </div>
      <CopyButton text={output} label="Copy result" />
    </div>
  );
}
