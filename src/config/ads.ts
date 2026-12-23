/** Google AdSense. Publisher IDs are public. Keep public/ads.txt in sync with this value. */
export const ADSENSE_CLIENT_ID = "ca-pub-7052211228897101";

/** Ad unit shown on blog articles and free tools. No unit is rendered until this is set. */
export const ADSENSE_BLOG_SLOT_ID = process.env.NEXT_PUBLIC_ADSENSE_BLOG_SLOT_ID?.trim() || "";
