import type { BlogPost } from "@/lib/blog-data";

const TEAM = { name: "dieVekter Team", isTeam: true };

export const WEB_MOBILE_TECH_BLOGS: BlogPost[] = [
  {
    id: 14,
    title: "Custom Website vs Template: Which One Does Your Business Need?",
    slug: "custom-react-websites-vs-templates-technical-seo-indian-businesses",
    category: "website-development",
    excerpt:
      "Website builder, WordPress theme or custom website? Compare cost, speed, Google ranking and ownership, and learn how to change without losing visitors.",
    content: `
For a new business that needs a simple website soon, a template is usually the right choice. A custom website pays off when the website brings you customers every week, or when it must do something that a template cannot. Neither one ranks better on Google just because of how it was built.

## Three ways to get a website

| | Website builder | WordPress with a theme | Custom website |
| --- | --- | --- | --- |
| Examples | Wix, Shopify, Squarespace | WordPress with a ready design | Built with React or Next.js |
| Ready in | Days | 1 to 4 weeks | 4 to 12 weeks |
| Cost at the start | Low | Low to medium | Higher |
| Cost each month | Subscription | Hosting, plugins, updates | Hosting, support |
| Changes by yourself | Easy | Easy, with some practice | Only what was planned, for example articles and prices |
| Special functions | What the provider offers | Through plugins | Anything |
| Can you move away? | Difficult | Yes | Yes, if you own the code |

For prices in India, see [what a website costs](/blog/website-development-cost-india).

## Choose a template if

- you need five to ten pages with services, photos and a contact form,
- you are still testing your business idea,
- you want to change texts and photos yourself every week,
- your budget is needed for product photos or advertising first.

A clean template with good texts beats an expensive website with empty phrases.

## Choose a custom website if

- customers should calculate a price, book, log in or see their orders,
- the website must exchange data with your billing, stock or CRM software,
- you pay for so many plugins that nobody dares to update them,
- your website is slow on phones and you have already removed what you can,
- the design is part of what you sell.

## What about speed?

Google measures three things on real phones and calls them **Core Web Vitals**. A page is good when at least 75% of visits reach these values:

| Value | Question it answers | Good |
| --- | --- | --- |
| LCP | How fast does the main content appear? | 2.5 seconds or less |
| INP | How fast does the page react to a tap? | 200 milliseconds or less |
| CLS | Does the page jump while loading? | 0.1 or less |

Test any website for free with Google's PageSpeed Insights: enter the address and look at the mobile result. Test the **demo page of a theme** too before you buy it. If the demo is slow with perfect photos, your website will not be faster.

Templates are often slow for the same few reasons: large photos, sliders, several fonts, and plugins that load on every page. Custom websites can have these problems too. Ask for a promise in numbers, not for a technology.

## What about Google ranking?

Google does not prefer custom code. It needs pages that it can read, that load well and that answer the question of the visitor. With both options, check these points:

- every service has its own page with a clear title and real details,
- texts are visible in the page itself, not only in pictures,
- the address of each page is short and does not change,
- there is a sitemap, and Search Console is connected,
- phone number, address and opening hours are the same everywhere.

## Who owns what?

This question matters more than the technology. Many business owners notice only at the end that they own nothing. Get these in writing:

1. **Domain:** registered in your name, with your email address.
2. **Hosting account:** you have the main login.
3. **Code or theme licence:** you may use it without the agency.
4. **Texts and photos:** you have the originals.
5. **Google accounts:** Analytics, Search Console and Business Profile belong to you, and the agency is only invited.
6. **Export:** you can take products, customers and articles with you.

## Changing from a template to a custom website

A new website can lose visitors from Google if the move is careless. Do this:

1. Make a list of all old addresses. Search Console shows which ones get clicks.
2. Keep the good texts. A new design is no reason to delete an article that brings visitors.
3. Send each old address to the matching new page with a permanent redirect (301 or 308). Do not send everything to the homepage.
4. Check the most important 20 addresses on the day of the change.
5. Submit the new sitemap, and look at Search Console every week for two months.

## Five questions that decide it

1. What should a visitor do on the website: call, buy, book, or only read?
2. How many customers must the website bring each month to be worth its price?
3. Who will change the texts, and how often?
4. Which other software must be connected, now or in the next two years?
5. What happens if the person who built it is no longer available?

If the answers are "call", "a few", "me", "none" and "I can find somebody else", take a template and save the money.

## Common questions

### Can I start with a template and change later?

Yes, and it is often the best way. Use your own domain from the first day, keep the texts in good order, and move when you know what is missing.

### Is WordPress bad?

No. It is a good choice for many websites, above all for those with many articles. It needs updates, few plugins and good hosting. Problems come from neglect more than from WordPress itself.

We build both: [custom websites](/services/website-development) and [WordPress websites](/services/wordpress-development). You can see finished work, such as Bhrigu Tech, New Door Properties, Jaihind Electricals, The Eventors and VFA Gym, on our [projects page](/projects).
`,
    author: TEAM,
    date: "October 10, 2026",
    updatedDate: "December 23, 2026",
    tags: ["Website Development", "WordPress", "Next.js", "Small Business"],
    coverImage:
      "/images/blog/custom-react-websites-vs-templates-technical-seo-indian-businesses.jpg",
    relatedPosts: [15, 16, 17],
    relatedServices: [
      { label: "Website Development", path: "/services/website-development" },
      { label: "Technical SEO Services", path: "/services/seo-optimization" },
      { label: "Shipped Websites", path: "/projects" },
    ],
    officialReferences: [
      {
        name: "Google: Core Web Vitals",
        url: "https://web.dev/articles/vitals",
      },
      {
        name: "Google: PageSpeed Insights",
        url: "https://pagespeed.web.dev/",
      },
      {
        name: "Google: moving a site",
        url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
      },
    ],
  },
  {
    id: 15,
    title: "Vite vs Next.js: Lessons From Moving This Website",
    slug: "vite-react-spa-vs-nextjs-app-router-seo-core-web-vitals",
    category: "website-development",
    excerpt:
      "When a Vite single-page app is enough and when Next.js is better for Google and link previews, with five lessons from our own move and a checklist for yours.",
    content: `
Use Vite for software behind a login, such as a dashboard. Use Next.js, or another framework that sends finished HTML, for public pages that should be found on Google and shared on WhatsApp. We moved this website from a Vite single-page app to Next.js 15. This article explains the reason, the result and what we would check again.

## Vite and Next.js are not the same kind of tool

**Vite** is a build tool. With React, it normally produces one almost empty HTML file and JavaScript that draws every page in the browser. This is called a single-page app, or SPA.

**Next.js** is a framework. It can create the HTML of each page in advance (static), or on the server at each request. The browser gets a page that is already complete, and React makes it interactive afterwards.

| | Vite with React (SPA) | Next.js App Router |
| --- | --- | --- |
| First HTML | Almost empty | Complete text |
| Title and preview image for each page | Need extra work | Built in |
| Page that does not exist | Often answers "200 OK" | Real 404 |
| Hosting | Any simple file hosting | Static files or a Node.js server |
| Learning effort | Low | Higher: server and client parts |
| Best for | Dashboards, internal tools, editors | Company websites, blogs, shops |

## See the difference yourself

Open your website, right-click and choose "View page source". Search for a sentence that you can read on the page.

- **You find it:** the text is in the HTML.
- **You find only something like this:** the text is created by JavaScript.

\`\`\`html
<body>
  <div id="root"></div>
  <script type="module" src="/assets/index.js"></script>
</body>
\`\`\`

## Can Google read a single-page app?

Yes, but with a detour. Google first reads the HTML, then puts the page in a queue, and later opens it in a browser to run the JavaScript. Google's own documentation still recommends server-side or pre-rendering, because it is faster for users and crawlers and because **not all bots can run JavaScript**.

The other readers are the bigger problem. The preview in WhatsApp, LinkedIn or Slack comes from the first HTML. If title and image are missing there, every shared link looks the same.

## Five lessons from our move

### 1. A missing page must say that it is missing

A single-page app usually sends the same file for every address, with the status "200 OK". Google calls this a *soft 404*. In the App Router, these few lines make sure that only existing articles have a page, and all other addresses get a real 404:

\`\`\`tsx
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}
\`\`\`

### 2. Old addresses need a plan

We made a list of the old article addresses and sent each one to the closest new article or category with a permanent redirect. Pages on a subject that we had given up completely are different. For these, our server answers **410 Gone**, which tells search engines that the page was removed on purpose.

### 3. Interactive parts stay small

Only the parts that react to the visitor need JavaScript in the browser, such as our [free tools](/tools) or the contact form. In the App Router, these files start with \`"use client"\`. The texts around them are plain HTML.

### 4. Moving between pages is not a page load

Next.js changes pages without a full reload. That is fast, but two things need attention. Visitor statistics must be told about each page change. And **security headers are only read when a page is really loaded**. Our articles and tools have a different security policy from the other pages, so links to them load the page completely.

### 5. Build errors are useful

A static build creates every page before the website goes online. If one article has an error, the build stops, and visitors never see it.

## When Vite is the better choice

- The software is used after a login, and Google should not see it.
- It works like a program: a billing screen, a map editor, an admin area.
- You want to host simple files without a server.
- The team is small and does not want to learn server components.

We would choose Vite again for a dashboard. Many products use both: Next.js for the public website and Vite for the app, under a separate address such as \`app.example.com\`.

Next.js is not the only way to finished HTML either. **Astro** is good for websites with a lot of text. **React Router** can also render on the server or in advance, and it works together with Vite. If your app already uses React Router, look at that first.

## Checklist for a move

1. Export all addresses from the sitemap and Search Console.
2. Decide for each one: keep, redirect or remove.
3. Move titles, descriptions, preview images and structured data for each page.
4. Look for code that needs the browser, such as \`window\` and \`localStorage\`. It fails on the server.
5. Rename environment variables. \`VITE_\` becomes \`NEXT_PUBLIC_\`, and only for values that may be public.
6. Compare the page source of ten pages before and after.
7. Test redirects, the 404 page, forms and statistics on a preview address.
8. Submit the sitemap, and watch Search Console for the next weeks.

## Will the move improve my ranking?

Not by itself. It removes obstacles: pages are easier to read, previews are correct and errors are clear. Visitors come because of content that answers their question. If your pages are already in the index and load fast, spend the time on better texts first.

Planning a new website or a move? Read [custom website or template](/blog/custom-react-websites-vs-templates-technical-seo-indian-businesses), or see our [website development](/services/website-development) and [technical SEO](/services/seo-optimization) services.
`,
    author: TEAM,
    date: "November 24, 2026",
    updatedDate: "December 23, 2026",
    tags: ["Next.js", "Vite", "React", "Technical SEO"],
    coverImage: "/images/blog/vite-react-spa-vs-nextjs-app-router-seo-core-web-vitals.jpg",
    relatedPosts: [14, 16, 23],
    relatedServices: [
      { label: "Website Development", path: "/services/website-development" },
      { label: "Technical SEO Audit", path: "/services/seo-optimization" },
      { label: "Try Our Developer Kit", path: "/development-kit" },
    ],
    officialReferences: [
      {
        name: "Google: JavaScript SEO basics",
        url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
      },
      {
        name: "Next.js: moving from Vite",
        url: "https://nextjs.org/docs/app/guides/migrating/from-vite",
      },
      {
        name: "Vite documentation",
        url: "https://vite.dev/guide/",
      },
    ],
  },
  {
    id: 16,
    title: "Local SEO for Small Businesses in India: A 30-Day Plan",
    slug: "technical-seo-local-search-blueprint-kolhapur-pune-maharashtra",
    category: "website-development",
    excerpt:
      "How to appear on Google Maps and in local search: Business Profile, honest reviews, website pages, structured data and a simple plan you can do yourself.",
    content: `
Local SEO means that people nearby find you when they search for what you sell, for example "bakery near me" or "AC repair Kolhapur". For a small business, a complete Google Business Profile, honest reviews and a clear website matter most. The profile is free, and you can do almost everything yourself.

## How Google chooses local results

Google names three factors:

- **Relevance:** how well your profile matches the search.
- **Distance:** how far you are from the person who searches.
- **Prominence:** how well known you are, for example through reviews and links from other websites.

You cannot change the distance, and nobody can sell you a better place in the local results. Google says clearly that there is no way to pay for it. You can work on the other two.

## Step 1: Complete your Google Business Profile

Search for your business name on Google Maps. If a profile already exists, claim it. If not, create one. Then **verify** it, because a verified business is more likely to appear.

- **Name:** the real name, as on your sign. "Shree Bakery" is correct. "Shree Bakery Best Cake Shop Kolhapur" breaks the rules, and the profile can be suspended.
- **Main category:** the most exact one. "Cake shop" is better than "Shop".
- **Address or service area:** if customers do not come to you, for example as an electrician, hide the address and enter the area you serve.
- **Opening hours:** also for Diwali, Ganesh Chaturthi and other holidays.
- **Phone number:** one that is answered.
- **Photos:** the front of the shop from the street, the inside, the team and the products. Add new ones every month.

## Step 2: Ask for reviews, the honest way

More reviews and good ratings can help your local position, and they help customers to decide.

1. Ask **every** customer, soon after the delivery or the repair. Asking only the happy ones is not allowed.
2. Make it easy. Copy the review link from your profile, and send it by WhatsApp or print it as a QR code at the counter.
3. Answer every review, also the bad ones. Be short and polite, and offer a solution.

**Do not buy reviews, and do not give a discount for them.** This is against Google's rules. Such reviews can be removed, and customers notice twenty five-star reviews from the same day.

A message that works: "Thank you for your order, Priya. How was it? A short, honest review helps other customers: (link)."

## Step 3: Make your website clear

- **One page for each important service**, with details: what is included, for whom, how long it takes, price or price range, photos of real work, common questions.
- **Name, address and phone number** on every page, written exactly as in the Business Profile.
- **A page for each real location**, with directions, photos and the local team.
- **A phone button and a WhatsApp button** that work with one tap.

Do **not** make 30 pages with the same text for 30 villages. Google calls these doorway pages and treats them as spam. If you serve many places, list them on one good page.

## Step 4: Add structured data

This small block tells search engines the facts about your business in a fixed form. It is not visible to visitors. Replace the example values with your own:

\`\`\`html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Bakery",
  "name": "Example Bakery",
  "telephone": "+91-98765-43210",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "12 Station Road",
    "addressLocality": "Kolhapur",
    "addressRegion": "Maharashtra",
    "postalCode": "416001",
    "addressCountry": "IN"
    officialReferences: [
      {
        name: "Google: improve your local ranking",
        url: "https://support.google.com/business/answer/7091",
      },
      {
        name: "Google: Business Profile guidelines",
        url: "https://support.google.com/business/answer/3038177",
      },
      {
        name: "Google: LocalBusiness structured data",
        url: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
      },
    ],
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday",
      "Thursday", "Friday", "Saturday"],
    "opens": "09:00",
    "closes": "21:00"
  },
  "url": "https://www.example.com/"
}
</script>
\`\`\`

Use the most exact type, such as \`Dentist\`, \`Restaurant\` or \`HardwareStore\`. You can check the code with the validator on schema.org.

## Step 5: More than one branch

Each real location gets its **own** profile, with its own phone number if possible, its own photos and a link to its own page on your website. All use the same business name. A second profile for the same address is a duplicate and can be hidden or removed.

## Marathi, Hindi or English?

Your customers search in all three. Look at your WhatsApp chats: which words do people use? If many write in Marathi, make a separate Marathi page with text written by a person. Do not mix two languages in one paragraph, and do not publish an automatic translation without reading it.

## A plan for 30 days

| Days | Task |
| --- | --- |
| 1 to 3 | Claim and verify the profile, correct name, category and hours |
| 4 to 7 | Take and upload 15 good photos |
| 8 to 14 | Ask your last 10 customers for a review |
| 15 to 21 | Write or improve the pages for your two most important services |
| 22 to 25 | Correct name, address and phone in directories such as Justdial and IndiaMART |
| 26 to 30 | Connect Search Console, and write down today's numbers |

## How to measure it

The Business Profile shows how many people called, asked for directions or opened your website. Search Console shows the searches that brought visitors to your website. Write down the numbers once a month. One good month is no trend. Give it three to six months.

Do not search for yourself every day to see your position. Google shows different results depending on the place and the person.

## Common questions

### Do I need to pay an agency?

Not for the basics. Help is useful for technical problems, for many locations, or if you have no time for texts and photos. Be careful with anybody who guarantees "position 1".

### Does posting on Instagram help?

It helps people to know you, and that is good for your business. It does not replace the profile and the website.

### How do AI answers choose businesses?

Google's advice is the same as for normal search: clear pages with useful, original content that Google can read. There is no special trick or file for it.

If you want help, look at our [SEO service](/services/seo-optimization), or visit us at one of our [three locations](/locations). To see which advert or poster brings visitors, use the free [UTM link builder](/tools/utm-link-builder).
`,
    author: TEAM,
    date: "November 19, 2026",
    updatedDate: "December 23, 2026",
    tags: ["Local SEO", "Google Business Profile", "Small Business", "Kolhapur"],
    coverImage:
      "/images/blog/technical-seo-local-search-blueprint-kolhapur-pune-maharashtra.jpg",
    relatedPosts: [14, 15, 20],
    relatedServices: [
      { label: "Technical SEO Optimization", path: "/services/seo-optimization" },
      { label: "Contact Regional Offices", path: "/contact" },
    ],
  },
  {
    id: 17,
    title: "E-commerce Checkout in India: UPI, COD and Fewer Lost Orders",
    slug: "high-converting-ecommerce-storefronts-india-upi-checkout-speed",
    category: "website-development",
    excerpt:
      "Why shoppers leave the cart, what changed for UPI in 2026, how to make cash on delivery safer, what the law asks for and seven tests for your own shop.",
    content: `
Most online shops lose orders in the last two minutes: at the delivery charge, at the login or at the payment. This guide goes through the checkout for an Indian shop step by step, with the UPI change of 2026, cash on delivery and the details that the law requires.

## Why people leave the cart

The Baymard Institute asks US online shoppers about this regularly. Many were only looking. Among the other reasons, these came first in the current figures:

| Reason | Share |
| --- | --- |
| Extra costs too high (delivery, tax, fees) | 40% |
| Delivery too slow | 20% |
| Did not trust the site with card details | 19% |
| Had to create an account | 18% |
| Checkout too long or complicated | 17% |

The numbers are from the USA, but each point is easy to test in your own shop. Take your phone, switch off the Wi-Fi and buy something.

## Show the full price early

Write the delivery charge on the product page: "Delivery ₹60, free above ₹999". A shopper who sees ₹60 at the end feels cheated. A shopper who knows it from the start adds a second product.

A field for the PIN code helps too: it answers "Do you deliver here, and when?" before the checkout.

## Ask for less

For a first order, you need name, phone number, address with PIN code, and an email address if you want to send the invoice by email. Everything else can wait.

- Let people buy **without an account**. Offer one after the order.
- Fill in city and state from the PIN code.
- Open the number keypad for phone and PIN code.
- Keep what was typed if a payment fails.

## UPI after February 2026

There were two ways to pay an online shop by UPI. In the old one, called *collect*, the customer typed a UPI ID and got a request in the app. Payment companies have **ended this for shops since 28 February 2026**, on instruction of NPCI, which runs UPI. The stated reason is security. Cashfree still names iPhones as an exception, while Razorpay says that it ends on all devices. Do not rely on it.

| Device | What to offer now |
| --- | --- |
| Phone | A button that opens the UPI app directly (UPI Intent) |
| Computer | A QR code with the exact amount |

If you use the standard checkout of a payment company, it changes this for you. If your payment page was built specially, test it now. A shop that still asks for a UPI ID loses payments.

For the cost of each payment method, use the [payment gateway charges calculator](/tools/payment-gateway-charges-calculator).

## Cash on delivery without the losses

Many customers still want COD, above all for a first order. The risk is a parcel that nobody accepts: you pay for both ways. These steps help:

1. Confirm each COD order by WhatsApp or by phone before you send it.
2. Set an upper limit for the amount.
3. Give a small advantage for paying online, such as free delivery.
4. Ask for a small advance for made-to-order products.
5. Note numbers that refused twice, and offer them online payment only.

## Do not lose stock or orders

The most expensive errors happen between payment and order. A customer pays, the phone loses its signal, and the shop never learns about it. Work with clear states:

| State | What it means | Stock |
| --- | --- | --- |
| Created | The customer went to the payment | Reserved for 15 minutes |
| Paid | The payment company has confirmed it | Reduced |
| Failed or expired | No payment | Released |
| Sent | The parcel was handed over | No change |
| Returned | It came back | Added after a check |

**Trust the message from the payment company's server, not the page that the customer sees.** This message is called a webhook. Our guide to [webhooks with Razorpay](/blog/custom-api-integrations-webhook-security-billing-crm-portals) shows how to do it safely.

## What the law asks for

The Consumer Protection (E-Commerce) Rules, 2020 apply to online sales in India. Check at least these points:

- your legal name, address, email and phone number are easy to find,
- the **total price** is shown as one figure, with its parts: product, tax, delivery and other charges,
- returns, refunds, exchange, warranty and delivery are explained, including who pays for return shipping,
- a **grievance officer** is named with contact details, confirms a complaint within 48 hours and solves it within one month,
- every complaint gets a ticket number,
- no box is ticked in advance: the customer must agree actively,
- no invented reviews.

For imported products, name the importer. If you sell through a marketplace, it also needs details such as the country of origin from you. If you are registered for GST, each order needs a correct bill. See the [GST invoice guide](/blog/gst-invoice-format-rules-india).

This is a summary and not legal advice.

## Shopify, WooCommerce or custom?

| Choose | When |
| --- | --- |
| Shopify or a similar service | You want to start quickly and accept a monthly fee |
| WooCommerce | You already use WordPress and somebody takes care of updates |
| Custom shop | Special prices for dealers, unusual products, or a close connection to your stock software |

Start with a ready-made shop if you sell fewer than a few hundred products at normal prices. The money is better spent on photos and advertising.

## Test your shop today

1. Buy the cheapest product with UPI on a phone, with mobile data.
2. Stop a payment halfway, and try again. Is the cart still full?
3. Order with a wrong PIN code. Is the message helpful?
4. Pay, and close the browser immediately. Does the order arrive?
5. Order the last piece on two phones at once. Who gets it?
6. Return the product, and measure how long the refund takes.
7. Let somebody over 60 order something, and watch without helping.

Write down every moment of doubt. That list is worth more than a new design.

If you want help, read about our [e-commerce development](/services/ecommerce-development), or calculate your price first with the [profit margin calculator](/tools/profit-margin-calculator).
`,
    author: TEAM,
    date: "November 15, 2026",
    updatedDate: "December 23, 2026",
    tags: ["E-commerce", "UPI", "Cash on Delivery", "Checkout"],
    coverImage:
      "/images/blog/high-converting-ecommerce-storefronts-india-upi-checkout-speed.jpg",
    relatedPosts: [14, 21, 22],
    relatedServices: [
      { label: "E-commerce Development", path: "/services/ecommerce-development" },
      { label: "WordPress & WooCommerce", path: "/services/wordpress-development" },
    ],
    officialReferences: [
      {
        name: "Baymard: reasons for cart abandonment",
        url: "https://baymard.com/blog/cart-abandonment-rate",
      },
      {
        name: "Razorpay: end of UPI Collect",
        url: "https://razorpay.com/docs/payments/payment-methods/upi/faqs",
      },
      {
        name: "Cashfree: UPI Collect",
        url: "https://www.cashfree.com/docs/payments/manage/payment-methods/upi-collect",
      },
      {
        name: "Consumer Protection (E-Commerce) Rules, 2020",
        url: "https://taxguru.in/wp-content/uploads/2020/07/Consumer-Protection-E-Commerce-Rules-2020.pdf",
      },
    ],
  },
  {
    id: 18,
    title: "React Native vs Flutter in 2026: Which One Should You Choose?",
    slug: "react-native-vs-flutter-2026-indian-startup-sme-apps",
    category: "mobile-app-development",
    excerpt:
      "A current comparison for business owners and developers: what changed in 2026, store costs, the 14-day test rule and how to decide in one week.",
    content: `
Both are good, and both are free. Choose **React Native** if your team already knows React or if you also have a React website. Choose **Flutter** if you start from zero, want exactly the same look on every phone and have developers who like Dart. For a normal business app, the team matters more than the framework.

This comparison was checked in December 2026. The current versions are React Native 0.89 and Flutter 3.50.

## React Native vs Flutter in one table

| | React Native | Flutter |
| --- | --- | --- |
| Started by | Meta | Google |
| Language | JavaScript or TypeScript | Dart |
| Screens are drawn with | The real buttons and lists of the phone | Its own graphics engine |
| Look | Follows Android and iOS | The same everywhere, if you want |
| Sharing code with a website | Easy with React | Flutter can make web apps, but they suit tools more than public pages |
| Small updates without the store | Yes, for JavaScript and images | Not included. A separate company offers it |
| Finding developers in India | Many, because React is widely used | Many, mostly specialised |

## What changed recently

Many comparisons on the internet are old. Two points are no longer true:

- **"React Native is slow because of the bridge."** The old bridge is history. Since version 0.82 (October 2025), the *New Architecture* is the only one, and it cannot be switched off.
- **"Flutter animations stutter the first time."** The new graphics engine, *Impeller*, prepares its work in advance. It is the only engine on iOS, and the standard on Android 10 and newer.

For lists, forms, maps, photos and payments, users will not notice a difference. A slow app is almost always slow because of large images, a slow server or bad code.

## Choose React Native if

- you have a website or a dashboard in React and want to share types, checks and API code,
- your developers know JavaScript or TypeScript,
- the app should feel like a normal app on each system,
- you want to correct small errors quickly. With Expo's update service, you can change JavaScript, styles and images without a new version in the store. Changes to native code, such as a new permission, still need one.

## Choose Flutter if

- there is no React in your company,
- the design is special and should look identical on every phone,
- the app has many animations, drawings or charts,
- you also want the app on Windows or on a special device such as a kiosk.

## Costs that are the same for both

The framework is free. These costs come with every app:

| Item | Cost |
| --- | --- |
| Google Play developer account | US$25, once |
| Apple Developer Program | US$99 per year |
| Server and database | Every month, depending on use |
| Updates for new phone systems | Every year |

**Plan the yearly update.** Since 31 August 2026, new apps and updates on Google Play must target Android 16 (API level 36). There is a new minimum each year. An app that nobody touches for two years cannot simply be updated any more.

## A rule that delays many first apps

If you open a **personal** Google Play account (created after 13 November 2023), you must first run a closed test with **at least 12 testers for 14 days without a break**. Only then can you apply to publish, and the check usually takes up to seven more days.

So plan at least three to four weeks between "the app is ready" and "customers can install it". Find the testers early. Ask 15 to 20 people, because some will leave.

## Do you need an app at all?

An app is worth it when people use it often, when it must work without internet, or when it needs the camera, notifications or location. If customers visit you twice a year, a fast website is better. Nobody installs an app to read your opening hours.

There is a step in between: a website that can be added to the home screen. It needs no store.

## How to decide in one week

1. **Write down the three hardest things** your app must do. Examples: print on a Bluetooth printer, scan barcodes, work offline for a day.
2. **Check whether a maintained package exists** for each one, in both frameworks. Look at the date of the last update.
3. **Build the hardest screen**, not the login. Two or three days are enough to see the problems.
4. **Test on a cheap phone** with 3 or 4 GB of memory. Your customers do not all have an iPhone.
5. **Ask who will maintain it** in two years. If the answer is one person, choose what is easy to hire for.

## Questions for your developer

- Which apps have you published with this framework? May I install one?
- Which parts of my app need native code?
- What does the yearly update cost?
- In whose name are the Google and Apple accounts? They should be in **yours**.
- Do I get the source code and the signing keys?

The last point is important. If you lose the signing key or the account, you may not be able to update your own app.

## Common questions

### Which one is faster to build?

About the same. The time goes into design, server, testing and the stores. Experience with the tool saves more time than the tool.

### Can we change later?

Only by writing the app again. The server, the design and the texts can stay. This is one more reason to keep business rules on the server and not in the app.

### Is a native app better?

For heavy 3D, special camera work or the newest functions of one system, yes. For ordering, booking, billing and field service, one shared app is normally enough.

If your staff work where the network is weak, read how to plan an [offline-first app](/blog/offline-resilient-android-apps-real-time-billing-field-sync). We develop with both frameworks: see [mobile app development](/services/mobile-app-development).
`,
    author: TEAM,
    date: "November 13, 2026",
    updatedDate: "December 23, 2026",
    tags: ["React Native", "Flutter", "Mobile App Development", "Android"],
    coverImage: "/images/blog/react-native-vs-flutter-2026-indian-startup-sme-apps.jpg",
    relatedPosts: [19, 15, 23],
    relatedServices: [
      { label: "Mobile App Development", path: "/services/mobile-app-development" },
      { label: "UI/UX Interface Design", path: "/services/ui-ux-design" },
    ],
    officialReferences: [
      {
        name: "React Native: version 0.82 and the New Architecture",
        url: "https://reactnative.dev/blog/2025/10/08/react-native-0.82",
      },
      {
        name: "Flutter: Impeller graphics engine",
        url: "https://docs.flutter.dev/perf/impeller",
      },
      {
        name: "Google Play: target API level",
        url: "https://support.google.com/googleplay/android-developer/answer/11926878",
      },
      {
        name: "Google Play: tests for new personal accounts",
        url: "https://support.google.com/googleplay/android-developer/answer/14151465",
      },
    ],
  },
  {
    id: 19,
    title: "Offline-First App: Save Orders Without Internet",
    slug: "offline-resilient-android-apps-real-time-billing-field-sync",
    category: "mobile-app-development",
    excerpt:
      "How apps for field staff save orders without a network and send them later: the outbox table, double orders, stock conflicts, invoice numbers and a test list.",
    content: `
An offline-first app saves everything on the phone first and sends it to the server later. The user can work in a basement, on a ghat road or in a village without signal, and nothing that was typed is lost. This guide explains the idea for owners, and the details for developers.

## Who needs it?

- Sales staff who take orders in shops
- Technicians who fill in service reports
- Drivers who collect a signature
- Shops that must bill when the internet is down
- Survey and inspection teams

If all users sit in an office with good internet, you do not need it. Offline-first costs extra work, mostly for testing.

## The basic idea

Google's guide for Android describes it like this: the data **on the phone** is what the app shows. The network only keeps it up to date. The screen never waits for the internet.

A normal app does this: tap "Save", wait for the server, show an error if there is no signal. An offline-first app does this: tap "Save", write to the phone, show "Saved", and send in the background when there is a connection.

## The outbox: one table that does most of the work

Every change goes into a list of things to send. When there is a network, the app works through the list from the oldest to the newest.

\`\`\`sql
CREATE TABLE outbox (
  id         TEXT PRIMARY KEY,    -- UUID, created on the phone
  type       TEXT NOT NULL,       -- for example 'create_order'
  payload    TEXT NOT NULL,       -- the data as JSON
  created_at TEXT NOT NULL,
  attempts   INTEGER NOT NULL DEFAULT 0,
  last_error TEXT
);
\`\`\`

Important: the order and its outbox entry are saved **in one transaction**. Either both are stored or none.

On Android, WorkManager can run the sending: it waits for a network, tries again with growing pauses and continues after a restart of the phone.

## The error that creates double orders

This happens every day on weak networks:

1. The phone sends order 57.
2. The server saves it and answers "OK".
3. The signal is gone, and the answer never arrives.
4. The phone believes that it failed, and sends the order again.
5. The server saves a second order.

The solution is the UUID from the outbox. The server remembers each ID and does the work only once:

\`\`\`sql
INSERT INTO orders (id, customer_id, total_paise)
VALUES ($1, $2, $3)
ON CONFLICT (id) DO NOTHING;
\`\`\`

For the second attempt, nothing is inserted, and the server answers "OK" again. Developers call this *idempotency*. For your tests, the [UUID generator](/tools/uuid-generator) makes such IDs.

## When two people change the same thing

Two phones can be offline at the same time. Decide the rule for each kind of data before you write code:

| Data | A rule that works |
| --- | --- |
| New orders, visits, photos | No conflict: both are kept |
| Customer's phone number | The last change wins, and the old value stays in the history |
| Stock | Send the **movement** ("2 sold"), never the result ("8 left") |
| Prices and discounts | Only the server decides |
| Order that was already packed | The change is refused, and the user gets a message |

The stock rule is easy to get wrong. If phone A sells 2 and phone B sells 3 out of 10, both must be subtracted, and 5 are left. If each phone sends its own result, the last one wins and the stock is wrong.

## Invoice numbers without internet

A GST invoice needs a number that is unique in the financial year and runs in sequence. Two phones that are offline cannot know each other's last number. There are two ways:

- **A separate series for each device**, such as \`A1/26-27/0001\` and \`A2/26-27/0001\`. The rules allow several series. The number may have at most 16 characters.
- **An order slip now, the invoice later.** The phone prints an order number, and the server creates the invoice after the connection returns.

Ask your accountant which one fits. The [GST invoice guide](/blog/gst-invoice-format-rules-india) explains the format.

## Show the user what is happening

People stop trusting an app when they do not know whether their work has arrived. Three states are enough:

- **Saved on this phone:** a grey clock
- **Sent:** a green tick
- **Needs attention:** a red mark with one clear sentence and a button

Also show how many entries are waiting and when the last connection was. And **warn before logging out** while something is waiting, because a logout often deletes the local data.

## Photos and large files

Make photos smaller on the phone before sending. For a delivery note, a longer side of about 1,600 pixels is enough. Send the order data first and the photos after it, so that the office can start to work. Offer "only on Wi-Fi" for videos.

## Protect the data on the phone

Phones get lost. Keep only what the person needs, such as today's customers and not all customers. Lock the app after some time, keep login data in the secure storage of the phone, and make it possible to block a device from the office.

## Test list

Do not only test with flight mode. That is the easy case.

1. Create ten orders offline, close the app completely, restart the phone, and connect.
2. Switch off the network exactly while sending.
3. Use a very slow network, not only none at all.
4. Send the same order twice on purpose. There must be one.
5. Change the same customer on two phones.
6. Set the clock of the phone to the wrong day. Does the order of entries still make sense?
7. Install an app update while 20 entries are waiting.
8. Work a full day offline with 200 entries.

Number 7 is often forgotten. If the update changes the format of the data, the old entries must still be sent.

## Common questions

### Can I add offline mode later?

It is possible but expensive, because it changes how every screen saves data. If you think that you will need it, plan the outbox from the beginning, even for one form.

### Is a website able to do this?

Partly. A website can store data in the browser, but the phone may delete it, and sending in the background is limited, above all on iPhones. For daily field work, an app is safer.

To choose the technology, read [React Native vs Flutter](/blog/react-native-vs-flutter-2026-indian-startup-sme-apps). We also build [mobile apps](/services/mobile-app-development) and the [server side](/services/api-integration) behind them.
`,
    author: TEAM,
    date: "November 11, 2026",
    updatedDate: "December 23, 2026",
    tags: ["Offline-First", "Android", "Field Service", "Mobile App Development"],
    coverImage:
      "/images/blog/offline-resilient-android-apps-real-time-billing-field-sync.jpg",
    relatedPosts: [18, 21, 22],
    relatedServices: [
      { label: "Mobile App Engineering", path: "/services/mobile-app-development" },
      { label: "API & Sync Bridges", path: "/services/api-integration" },
    ],
    officialReferences: [
      {
        name: "Android: build an offline-first app",
        url: "https://developer.android.com/topic/architecture/data-layer/offline-first",
      },
      {
        name: "CGST Rule 46: invoice numbers",
        url: "https://gstzen.in/a/tax-invoice-cgst-rule-46.html",
      },
    ],
  },
  {
    id: 22,
    title: "Webhooks and API Integration: A Guide With Razorpay Examples",
    slug: "custom-api-integrations-webhook-security-billing-crm-portals",
    category: "technology",
    excerpt:
      "API or webhook? Learn the difference and how to receive Razorpay webhooks safely, with code: signature, duplicates, order of events and what to do on failure.",
    content: `
An API lets one program ask another for something. A webhook is the opposite direction: the other program tells you when something has happened. Together, they connect your website, payments, billing and CRM, so that nobody types the same data twice. This guide explains both, and shows how to receive Razorpay webhooks safely.

## API and webhook: what is the difference?

| | API | Webhook |
| --- | --- | --- |
| Who starts? | Your program asks | The other service calls you |
| Example | "What is the status of payment 123?" | "Payment 123 was completed." |
| Good for | Reading and changing data when you need it | Reacting at once |
| Weak point | Asking every minute wastes requests | A message can arrive twice, late or not at all |

An API is like calling the bank to ask whether money has arrived. A webhook is the SMS from the bank.

## A typical connection

A customer pays in an online shop:

1. The shop creates an order at Razorpay through the **API**.
2. The customer pays with UPI.
3. Razorpay sends the **webhook** \`payment.captured\` to your server.
4. Your server checks the message and marks the order as paid.
5. The billing software creates the invoice.
6. The customer gets a WhatsApp message.

Why not use the page that the customer sees after paying? Because the customer may close the browser or lose the signal. Then the money has arrived, but the shop does not know. The webhook comes in any case.

## Rule 1: Check who sent it

The address of your webhook is public. Anybody could send "order 57 is paid". Razorpay signs each message with a secret that only you and Razorpay know, and puts the result in the header \`X-Razorpay-Signature\`. Calculate it yourself and compare:

\`\`\`ts
import { createHmac, timingSafeEqual } from "node:crypto";

export function isFromRazorpay(body: string, signature: string, secret: string) {
  const expected = createHmac("sha256", secret).update(body).digest("hex");
  return (
    expected.length === signature.length &&
    timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
  );
}
\`\`\`

A common mistake is to read the message as JSON first and turn it into text again. A single changed space gives a different signature. **Use the raw text of the request.** Razorpay's own libraries also contain a ready function for this check.

## Rule 2: Answer quickly, work later

Razorpay waits 5 seconds. If your server does not answer in time, the message counts as failed and is sent again. So do only three things: check the signature, save the message, answer "200". Create the invoice and send the WhatsApp message afterwards.

In Next.js, it looks like this. \`saveEvent\` stands for your own database function:

\`\`\`ts
export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("x-razorpay-signature") ?? "";

  if (!isFromRazorpay(body, signature, process.env.RAZORPAY_WEBHOOK_SECRET!)) {
    return new Response("Invalid signature", { status: 401 });
  }

  await saveEvent(request.headers.get("x-razorpay-event-id")!, body);
  return new Response("OK");
}
\`\`\`

## Rule 3: Expect the same message twice

Razorpay says openly that the same event can arrive more than once. Each event has its own ID in the header \`x-razorpay-event-id\`. Save this ID in a column that must be unique:

\`\`\`sql
INSERT INTO webhook_events (event_id, body)
VALUES ($1, $2)
ON CONFLICT (event_id) DO NOTHING;
\`\`\`

If the ID already exists, nothing happens, and you still answer "200". Without this, a customer gets two invoices or two parcels.

## Rule 4: Do not trust the order

\`payment.captured\` can arrive before \`payment.authorized\`. Do not write code that needs the first one to come first. If you are not sure, ask the API for the current status. And never let an old message change a paid order back to unpaid.

## Rule 5: Plan for the day when it fails

If your server does not answer correctly, Razorpay tries again for 24 hours, with growing pauses. After that, **the webhook is switched off**, and you have to switch it on again in the dashboard. An email goes to the alert address, so enter one that somebody reads.

Add a daily check: ask the API for all payments of yesterday, and compare them with your orders. This small program finds every lost message, whatever the reason.

## When you call other systems

The same thinking helps in the other direction:

- **Set a time limit.** Without one, a slow partner stops your own website.
- **Try again only for temporary errors**, such as a timeout or status 429 or 503. Do not repeat a request that was refused because of wrong data.
- **Use an idempotency key** if the API offers it. It is a unique ID for the action, so that a repeated request does not pay twice. You can make one with the [UUID generator](/tools/uuid-generator).
- **Check the answer.** Fields can be missing or empty.
- **Keep keys on the server.** A secret in the code of a website or app is not a secret.

## Ready-made connection or custom code?

| Choose | When |
| --- | --- |
| A built-in connection | Both programs already offer it. Always check this first |
| A no-code tool such as Zapier, Make or n8n | Few events a day, and a missing one is not a disaster |
| Custom code | Money, stock or many events, and you must be able to see every error |

No-code tools are a good way to test an idea. Before you use one for payments, ask what happens to an event that fails at 2 am, and who sees it.

## Before the project starts

1. Which system is right if two show different data? Decide it for each field: customer, price, stock.
2. Does the other program have an API, and is it included in your plan?
3. Is there a test account? Never test with real payments.
4. How fast must it be: seconds, or once a night?
5. Who gets a message when something fails?
6. Which personal data is sent, and is it necessary?

The first question is the most important one. Many problems between two systems are not technical. Two people simply believed different lists.

## Test list

- A message with a wrong signature is refused
- The same message sent three times creates one invoice
- Two messages arrive in the wrong order
- Your database is off for ten minutes, and nothing is lost afterwards
- A payment is made, and the browser is closed at once

To read a message while testing, paste it in the [JSON formatter](/tools/json-formatter). It works in your browser, and the data is not sent anywhere.

Do you want to connect your systems? Read about our [API integration](/services/api-integration) service, or see how a good [checkout for Indian shops](/blog/high-converting-ecommerce-storefronts-india-upi-checkout-speed) uses these messages.
`,
    author: TEAM,
    date: "November 08, 2026",
    updatedDate: "December 23, 2026",
    tags: ["Webhooks", "API Integration", "Razorpay", "Next.js"],
    coverImage:
      "/images/blog/custom-api-integrations-webhook-security-billing-crm-portals.jpg",
    relatedPosts: [19, 20, 23],
    relatedServices: [
      { label: "API Development & Integrations", path: "/services/api-integration" },
      { label: "Cloud & Backend Architecture", path: "/services/cloud-solutions" },
    ],
    officialReferences: [
      {
        name: "Razorpay: webhook best practices",
        url: "https://razorpay.com/docs/webhooks/best-practices",
      },
      {
        name: "Razorpay: check and test webhooks",
        url: "https://razorpay.com/docs/webhooks/validate-test",
      },
    ],
  },
  {
    id: 23,
    title: "Website and App Development Process: 6 Steps From Idea to Launch",
    slug: "wireframe-to-deployed-product-dievekter-ui-ux-engineering-sprint",
    category: "technology",
    excerpt:
      "What happens in each step, what you receive, what you must prepare and why projects are late, with checklists for design, testing, launch and handover.",
    content: `
A website or app is built in six steps: understand, plan, design, build, test and launch. Many delays do not come from programming. They come from missing texts, late decisions and wishes that appear in the last week. If you know the steps, you can prepare your part and check the work at the right time.

## The six steps at a glance

| Step | What you get | Your part |
| --- | --- | --- |
| 1. Understand | One page with goal, users and limits | Answer questions, name one person who decides |
| 2. Plan | List of pages and functions, price, dates | Remove what is not needed for the start |
| 3. Design | Wireframes, then the finished look | Give feedback early |
| 4. Build | A test address that grows every week | Look at it every week |
| 5. Test | List of errors and corrections | Try your real daily work |
| 6. Launch | The live website, logins and documents | Announce it, and watch the first weeks |

A small company website needs about 4 to 8 weeks. A shop or an app with login and payment needs about 3 to 6 months. If somebody promises an app in ten days, ask what is not included.

## 1. Understand

Before anybody draws a screen, these questions need an answer:

- Who will use it, and what do they do today without it?
- What should be different after six months? "More enquiries" is a wish. "20 enquiries a month instead of 8" is a goal.
- What exists already: logo, photos, texts, customer data?
- What is the budget, and is there a fixed date?

**The result is one page of text.** If your supplier cannot write down in simple words what you want, they have not understood it yet.

## 2. Plan

Now the goal becomes a list. Sort every wish into three groups:

1. **Needed for the start:** without it, the product makes no sense.
2. **Soon after:** good, but people can wait.
3. **Maybe:** decide when real users ask for it.

A shorter first version is not a worse product. You learn from users earlier, and you do not pay for functions that nobody opens. The plan should also say what is **not** included. That prevents most arguments.

## 3. Design

Three words are often mixed up:

| Word | What it is | What to check |
| --- | --- | --- |
| Wireframe | Simple boxes, without colours | Is everything there, in the right order? |
| Mockup | The finished look as a picture | Does it fit us? Can I read it? |
| Prototype | Connected screens that you can click | Do people find their way? |

**Start with the phone.** Most of your visitors will use one. And use real texts early. A design with "Lorem ipsum" always looks good, until the real product name has 60 letters.

Then test it. The usability experts of the Nielsen Norman Group recommend tests with about **five people** in each round, because the same problems come up again and again after that. Give each person a task, such as "Order two boxes to your office", and say nothing. You will be surprised.

Two easy checks for every design: text needs a contrast of at least 4.5 to 1 against the background, and every button must be easy to hit with a thumb.

## 4. Build

You should never have to wait two months to see something. Ask for a **test address** in the first week, and for a short demo every week. Look at finished parts on your own phone.

Good questions in the weekly demo:

- What is finished, and may I try it?
- What is next?
- What do you need from me?
- Is anything harder than planned?

The last question is the most valuable. A problem in week 3 is a conversation. The same problem in week 10 is a crisis.

## 5. Test

The developers test whether it works. **You** test whether it helps. Take real cases from last week:

- the longest customer name and the largest order,
- a wrong phone number and an empty form,
- an old phone and a slow network,
- a cancelled payment,
- somebody who has never seen it.

Write each problem with three details: what you did, what happened, and what you expected. A screenshot saves ten questions. Then sort: *must be fixed before the launch* or *can wait*. If everything is urgent, nothing gets finished.

## 6. Launch, and the weeks after

Do not launch on a Friday evening or on the day before a big sale. Check on the day itself:

- domain and security certificate work, with and without "www",
- old addresses lead to the right new pages,
- forms arrive in the correct mailbox,
- a real payment works, and a refund too,
- visitor statistics and Search Console are connected,
- a backup exists.

After the launch, read the enquiries and the searches, and ask five customers. Plan some money for this time. The best improvements come from the first month of real use.

## What you should receive at the end

1. Logins as owner: domain, hosting, app stores, statistics
2. The source code, in an account that belongs to you
3. Design files, texts and photos
4. A short guide: how to change a text, and what to do in an emergency
5. The agreement about support: who answers, how fast, and at what price

Ask for this list **before** you sign, not after the last payment.

## Why projects are late

- **Texts and photos are missing.** Start with them in week 1.
- **Too many people decide.** Collect the opinions, but let one person answer.
- **New wishes in the middle.** Write them down for version 2, or agree on a new date and price.
- **Waiting for others:** bank papers for the payment gateway, access to old software, store accounts. Apply in the first week.

## How we do it

At dieVekter, we join these steps into four stages: discovery and scope, wireframes and design, development with a test address, and launch with support. Bhrigu Tech, New Door Properties, Jaihind Electricals, The Eventors and VFA Gym are among our [published projects](/projects). What happens after the launch is written in our [support policy](/support-policy).

Before you ask for an offer, read [what a website costs in India](/blog/website-development-cost-india) and [custom website or template](/blog/custom-react-websites-vs-templates-technical-seo-indian-businesses). For design only, see [UI and UX design](/services/ui-ux-design).
`,
    author: TEAM,
    date: "November 05, 2026",
    updatedDate: "December 23, 2026",
    tags: ["Development Process", "UI/UX Design", "Project Planning", "Website Development"],
    coverImage:
      "/images/blog/wireframe-to-deployed-product-dievekter-ui-ux-engineering-sprint.jpg",
    relatedPosts: [14, 15, 22],
    relatedServices: [
      { label: "UI/UX Design Services", path: "/services/ui-ux-design" },
      { label: "Explore Shipped Projects", path: "/projects" },
      { label: "Read Our Support Policy", path: "/support-policy" },
    ],
    officialReferences: [
      {
        name: "Nielsen Norman Group: test with five users",
        url: "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/",
      },
      {
        name: "W3C: contrast of text",
        url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
      },
    ],
  },
];
