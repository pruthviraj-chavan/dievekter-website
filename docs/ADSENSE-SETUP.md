# Google AdSense Setup

Publisher ID: `ca-pub-7052211228897101` (`src/config/ads.ts` and `public/ads.txt`).

| Piece | Where it applies |
| --- | --- |
| `google-adsense-account` meta tag (`src/app/layout.tsx`) | Every page |
| `/ads.txt` (`public/ads.txt`) | Site root |
| AdSense script and ad unit (`src/components/ads/`) | Blog articles and `/tools/<tool>` pages |
| Relaxed Content Security Policy (`next.config.ts`) | The same pages |

A tool with `ads: false` in `src/data/tools.ts` loads no ad code and keeps the strict policy. Use it wherever visitors paste secrets, as on the JWT decoder.

## Owner steps

1. Deploy to production, then open `https://www.dievekter.com/ads.txt` and confirm it shows the publisher ID.
2. In AdSense, add the site `dievekter.com`. For the verification method choose **Meta tag**, because the code snippet is deliberately not on the homepage. Click **Verify**, then **Request review**.
3. When asked about a consent management platform, choose **Google's CMP**. Visitors in the EEA, UK and Switzerland must be asked for consent, even for non-personalized ads.
4. Leave **Auto ads off**. Auto ads can stay on screen when a visitor moves from an article to a service page.
5. After approval, create a **Display** ad unit and copy its `data-ad-slot` number into `NEXT_PUBLIC_ADSENSE_BLOG_SLOT_ID` in Vercel (Production only), then redeploy.

Never click your own ads.

## Behaviour

- No ad unit is rendered until `NEXT_PUBLIC_ADSENSE_BLOG_SLOT_ID` is set.
- Ads are requested as non-personalized. Switching to personalized ads needs a consent choice first, plus changes to the Privacy Policy and Cookie Preferences text.
- Links to articles and tools use `PageLink`, which does a full page load. A client-side navigation would keep the previous page's policy, so ads could be blocked, or ad code could stay active on a page without ads.
