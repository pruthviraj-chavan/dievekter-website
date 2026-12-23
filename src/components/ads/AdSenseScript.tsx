import { ADSENSE_CLIENT_ID } from "@/config/ads";

/**
 * Loads AdSense. The page also needs the relaxed Content Security Policy from next.config.ts.
 * Ads are requested as non-personalized, matching the denied ad consent defaults in the root
 * layout and the Privacy Policy.
 */
export function AdSenseScript() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: "(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=1;",
        }}
      />
      <script
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`}
        crossOrigin="anonymous"
      />
    </>
  );
}
