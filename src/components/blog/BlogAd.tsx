"use client";

import { useEffect } from "react";
import { ADSENSE_CLIENT_ID } from "@/config/ads";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/** Takes up no space unless Google fills it, e.g. with an ad blocker or before site approval. */
export function BlogAd({ slotId }: { slotId: string }) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // adsbygoogle throws when it cannot place an ad; that must not break the article
    }
  }, []);

  return (
    <div className="group/ad">
      <p className="mt-8 mb-2 hidden text-center text-[11px] text-stone-500 group-has-[ins[data-ad-status=filled]]/ad:block">
        Advertisements
      </p>
      <ins
        className="adsbygoogle block data-[ad-status=unfilled]:!hidden"
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
