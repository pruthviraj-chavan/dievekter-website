"use client";

import { useMemo, useState } from "react";
import { decodeJwt } from "@/lib/tools/developer";
import { CopyButton, Field, ResultPanel, inputClass } from "./ui";

const TIME_CLAIMS = { iat: "Issued", nbf: "Valid from", exp: "Expires" } as const;

export function JwtDecoder() {
  const [token, setToken] = useState("");

  const { decoded, error } = useMemo(() => {
    if (!token.trim()) return { decoded: null, error: "" };
    try {
      return { decoded: decodeJwt(token), error: "" };
    } catch (e) {
      return { decoded: null, error: e instanceof Error ? e.message : "This token cannot be read." };
    }
  }, [token]);

  const exp = decoded?.payload?.exp;
  const expired = typeof exp === "number" ? exp * 1000 < Date.now() : null;

  return (
    <div className="space-y-5">
      <Field label="Your token" error={error || undefined} hint="It is decoded in your browser and is not sent anywhere.">
        <textarea
          className={`${inputClass} min-h-32 break-all font-mono text-sm`}
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="eyJhbGciOi…"
          spellCheck={false}
          autoComplete="off"
          aria-invalid={Boolean(error)}
        />
      </Field>
      {decoded && (
        <div className="space-y-5">
          {(["iat", "nbf", "exp"] as const).some((c) => typeof decoded.payload?.[c] === "number") && (
            <ResultPanel>
              {expired !== null && (
                <p className={`mb-2 font-bold ${expired ? "text-red-800" : "text-green-800"}`}>
                  {expired ? "This token has expired" : "This token has not expired"}
                </p>
              )}
              <ul className="space-y-1 text-sm text-stone-700">
                {(Object.keys(TIME_CLAIMS) as (keyof typeof TIME_CLAIMS)[]).map((claim) => {
                  const value = decoded.payload?.[claim];
                  return typeof value === "number" ? (
                    <li key={claim}>
                      <strong>{TIME_CLAIMS[claim]}:</strong> {new Date(value * 1000).toLocaleString()} (your time)
                    </li>
                  ) : null;
                })}
              </ul>
            </ResultPanel>
          )}
          <div className="grid gap-5 lg:grid-cols-2">
            {(["header", "payload"] as const).map((part) => {
              const json = JSON.stringify(decoded[part], null, 2);
              return (
                <div key={part} className="min-w-0">
                  <div className="mb-2 flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-[#141210]">
                      {part === "header" ? "Header" : "Payload"}
                    </h2>
                    <CopyButton text={json} />
                  </div>
                  <pre
                    tabIndex={0}
                    aria-label={`Decoded ${part}`}
                    className="max-h-96 overflow-auto rounded-xl border border-stone-200 bg-stone-50 p-4 font-mono text-sm text-[#141210]"
                  >
                    {json}
                  </pre>
                </div>
              );
            })}
          </div>
          <p className="text-sm text-stone-600">
            <strong>The signature is not checked.</strong> Anyone can write a token with this content,
            so your server must verify the signature before it trusts the token.
          </p>
        </div>
      )}
    </div>
  );
}
