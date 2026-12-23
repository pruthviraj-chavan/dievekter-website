"use client";

import { Share2 } from "lucide-react";
import { SITE_URL } from "@/config/site";
import { CopyButton, secondaryButtonClass } from "./ui";

/** Lets a visitor pass a tool on. Nothing the visitor typed is part of the link. */
export function ShareTool({ slug, name }: { slug: string; name: string }) {
  const url = (source: string) =>
    `${SITE_URL}/tools/${slug}?utm_source=${source}&utm_medium=share&utm_campaign=tools`;

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2.5">
      <p className="w-full text-sm font-semibold text-stone-700 sm:mr-1 sm:w-auto">
        Useful? Share it:
      </p>
      {/* A button, not a link, so that sharing is not counted as a WhatsApp enquiry */}
      <button
        type="button"
        onClick={() =>
          window.open(
            `https://wa.me/?text=${encodeURIComponent(`${name}, free and without sign-up: ${url("whatsapp")}`)}`,
            "_blank",
            "noopener,noreferrer",
          )
        }
        className={`${secondaryButtonClass} px-4 py-2`}
      >
        <Share2 className="h-4 w-4" /> WhatsApp
      </button>
      <CopyButton text={url("copied_link")} label="Copy link" />
    </div>
  );
}
