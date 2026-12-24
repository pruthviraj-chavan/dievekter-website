import http from "node:http";
import { spawn } from "node:child_process";

const PORT = 3199;
const BASE = `http://127.0.0.1:${PORT}`;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForServer(timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE}/robots.txt`);
      if (res.ok) return;
    } catch {
      // retry until ready
    }
    await sleep(250);
  }
  throw new Error(`Next server did not respond on ${BASE} within ${timeoutMs}ms`);
}

function requestRaw(path) {
  return new Promise((resolve, reject) => {
    const req = http.request(`${BASE}${path}`, { method: "GET" }, (res) => {
      let body = "";
      res.on("data", (c) => (body += c));
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
    });
    req.on("error", reject);
    req.end();
  });
}

async function main() {
  const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, NODE_ENV: "production" },
  });

  let logs = "";
  server.stdout.on("data", (d) => (logs += d.toString()));
  server.stderr.on("data", (d) => (logs += d.toString()));

  const failures = [];
  const check = (cond, msg) => {
    if (!cond) failures.push(msg);
  };

  try {
    await waitForServer();

    const routesToCheck = [
      { path: "/", noindex: false },
      { path: "/about", noindex: false },
      { path: "/services", noindex: false },
      { path: "/services/website-development", noindex: false },
      { path: "/services/ai-agents", noindex: false },
      { path: "/services/ai-training-workshops", noindex: false },
      { path: "/services/agentic-ai-training", noindex: false },
      { path: "/solutions", noindex: false },
      { path: "/solutions/ai", noindex: false },
      { path: "/solutions/software", noindex: false },
      { path: "/solutions/automation", noindex: false },
      { path: "/projects", noindex: false },
      { path: "/portfolio", noindex: false },
      { path: "/products", noindex: false },
      { path: "/agents", noindex: false },
      { path: "/blog", noindex: false },
      { path: "/mr/website-whatsapp", noindex: false },
      { path: "/blog/agentic-ai-vs-standard-chatbots-production-workflows-india", noindex: false },
      { path: "/blog/vite-react-spa-vs-nextjs-app-router-seo-core-web-vitals", noindex: false },
      { path: "/blog/whatsapp-business-api-pricing-india", noindex: false },
      { path: "/blog/website-development-cost-india", noindex: false },
      { path: "/blog/gst-invoice-format-rules-india", noindex: false },
      { path: "/blog/wage-slip-format-form-v-2026", noindex: false },
      { path: "/tools", noindex: false },
      { path: "/contact", noindex: false },
      { path: "/locations", noindex: false },
      { path: "/locations/radhanagari", noindex: false },
      { path: "/locations/kolhapur", noindex: false },
      { path: "/locations/phondaghat", noindex: false },
      { path: "/jobs", noindex: false },
      { path: "/internship", noindex: false },
      { path: "/ai-agents-library", noindex: false },
      { path: "/development-kit", noindex: false },
      { path: "/privacy", noindex: false },
      { path: "/terms", noindex: false },
      { path: "/terms-of-use", noindex: false },
      { path: "/support-policy", noindex: false },
      { path: "/acceptable-use", noindex: false },
      { path: "/fun", noindex: true },
      { path: "/services/refer", noindex: true },
    ];

    const { body: sitemapXml } = await requestRaw("/sitemap.xml");
    const toolPaths = [...sitemapXml.matchAll(/<loc>https:\/\/www\.dievekter\.com(\/tools\/[^<]+)<\/loc>/g)].map((m) => m[1]);
    check(toolPaths.length > 0, "sitemap.xml: no tool pages");
    routesToCheck.push(...toolPaths.map((path) => ({ path, noindex: false })));

    const seenTitles = new Map();

    for (const r of routesToCheck) {
      const { status, headers, body } = await requestRaw(r.path);
      check(status === 200, `${r.path}: expected HTTP 200, got ${status}`);

      const titleMatch = body.match(/<title>([\s\S]*?)<\/title>/i);
      const title = titleMatch ? titleMatch[1].trim() : "";
      check(title.length >= 10, `${r.path}: missing/short <title>: "${title}"`);
      if (seenTitles.has(title)) {
        failures.push(`${r.path}: duplicate title with ${seenTitles.get(title)} ("${title}")`);
      } else {
        seenTitles.set(title, r.path);
      }

      const descMatch = body.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
      check(Boolean(descMatch && descMatch[1].trim().length >= 25), `${r.path}: missing/short meta description`);

      if (!r.noindex) {
        const canonMatch = body.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
        check(Boolean(canonMatch && canonMatch[1].startsWith("https://www.dievekter.com")), `${r.path}: invalid canonical tag`);
      }

      const h1Matches = body.match(/<h1[\s>]/gi) || [];
      check(h1Matches.length === 1, `${r.path}: expected 1 <h1>, got ${h1Matches.length}`);

      const jsonLdScripts = [...body.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
      check(jsonLdScripts.length >= 1, `${r.path}: missing JSON-LD script`);
      for (const m of jsonLdScripts) {
        try {
          const parsed = JSON.parse(m[1]);
          check(Boolean(parsed["@context"] || parsed["@graph"]), `${r.path}: invalid JSON-LD structure`);
        } catch (err) {
          failures.push(`${r.path}: malformed JSON-LD (${err.message})`);
        }
      }

      const strippedText = body
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      check(strippedText.length >= 400, `${r.path}: insufficient SSR text (${strippedText.length} chars)`);

      if (r.noindex) {
        const robotsHeader = String(headers["x-robots-tag"] || "");
        const hasNoindexMeta = /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(body);
        check(
          hasNoindexMeta || robotsHeader.toLowerCase().includes("noindex"),
          `${r.path}: expected noindex directive`,
        );
      } else {
        check(
          !/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(body),
          `${r.path}: unexpected noindex directive`,
        );
      }

      check(Boolean(headers["x-content-type-options"] === "nosniff"), `${r.path}: missing X-Content-Type-Options`);
    }

    // Check 404 routes return real 404
    for (const badPath of ["/this-route-does-not-exist-404", "/blog/nonexistent-article-xyz", "/tools/nonexistent-tool"]) {
      const { status } = await requestRaw(badPath);
      check(status === 404, `${badPath}: expected HTTP 404, got ${status}`);
    }

    // Retired Study Abroad URLs must answer 410 Gone (handled in src/middleware.ts)
    for (const gonePath of [
      "/study-abroad",
      "/study-abroad/germany",
      "/mr/study-abroad",
      "/blog/study-in-germany",
      "/blog/aps-certificate-india-checklist-documents-timeline-germany",
    ]) {
      const { status } = await requestRaw(gonePath);
      check(status === 410, `${gonePath}: expected HTTP 410, got ${status}`);
    }

    // Check permanent redirects
    const redirectPairs = [
      ["/services/custom-website-development", "/services/website-development"],
      ["/services/ecommerce-solutions", "/services/ecommerce-development"],
      ["/services/api-development", "/services/api-integration"],
      ["/services/web-hosting", "/services/cloud-solutions"],
      ["/about-us", "/about"],
      ["/contact-us", "/contact"],
      ["/privacy-policy", "/privacy"],
      ["/terms-and-conditions", "/terms"],
      ["/blog/category/study-in-germany", "/blog/study-in-germany"],
      ["/blog/seo-optimization-strategies-small-business-google-ranking", "/blog/technical-seo-local-search-blueprint-kolhapur-pune-maharashtra"],
      ["/blog/agentic-ai-revolution-autonomous-agents-business", "/blog/agentic-ai-vs-standard-chatbots-production-workflows-india"],
    ];
    for (const [src, dest] of redirectPairs) {
      const { status, headers } = await requestRaw(src);
      check(status === 301 || status === 308, `${src}: expected 301/308, got ${status}`);
      check(String(headers.location || "").endsWith(dest), `${src}: expected Location ending with ${dest}, got ${headers.location}`);
    }

    // AdSense: verified site-wide, but the ad script and relaxed CSP stay on articles and tools
    const adScript = "pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=";
    const adsTxt = await requestRaw("/ads.txt");
    const publisherId = adsTxt.body.match(/^google\.com, (pub-\d{16}), DIRECT, f08c47fec0942fa0$/m)?.[1];
    check(adsTxt.status === 200 && Boolean(publisherId), "ads.txt invalid");
    for (const path of ["/", "/services", "/contact", "/blog", "/tools", "/tools/jwt-decoder"]) {
      const { headers, body } = await requestRaw(path);
      check(body.includes(`name="google-adsense-account" content="ca-${publisherId}"`), `${path}: missing AdSense meta tag`);
      check(!body.includes(adScript), `${path}: AdSense script must not load here`);
      check(!headers["content-security-policy"].includes("'unsafe-eval'"), `${path}: relaxed CSP leaked to a page without ads`);
    }
    for (const path of [
      "/blog/vite-react-spa-vs-nextjs-app-router-seo-core-web-vitals",
      ...toolPaths.filter((path) => path !== "/tools/jwt-decoder"),
    ]) {
      const { headers, body } = await requestRaw(path);
      check(body.includes(`${adScript}ca-${publisherId}`), `${path}: missing AdSense script`);
      check(/script-src [^;]*https:(;| )/.test(headers["content-security-policy"]), `${path}: CSP blocks AdSense`);
    }

    // Check sitemap & robots
    const robotsRes = await requestRaw("/robots.txt");
    check(
      robotsRes.status === 200 &&
        robotsRes.body.includes("Sitemap: https://www.dievekter.com/sitemap.xml"),
      "robots.txt invalid",
    );

    const sitemapRes = await requestRaw("/sitemap.xml");
    check(sitemapRes.status === 200 && sitemapRes.body.includes("<urlset"), "sitemap.xml invalid");
    check(!/study-abroad|study-in-germany/i.test(sitemapRes.body), "sitemap.xml still lists retired Study Abroad URLs");
    check(
      sitemapRes.body.includes("https://www.dievekter.com/locations/kolhapur") &&
        sitemapRes.body.includes("https://www.dievekter.com/locations/radhanagari") &&
        sitemapRes.body.includes("https://www.dievekter.com/locations/phondaghat"),
      "sitemap.xml missing dedicated office location pages",
    );
    check(
      !sitemapRes.body.includes("slack-data-migration-enterprise-workspace-transfer-guide"),
      "sitemap.xml leaked removed outdated Slack blog",
    );
    check(!sitemapRes.body.includes("/fun"), "sitemap.xml leaked /fun");
    check(!sitemapRes.body.includes("/services/refer"), "sitemap.xml leaked /services/refer");

    // Check /api/contact and /api/enquiry
    const validApi = await fetch(`${BASE}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test User",
        email: "test@example.com",
        phone: "+91 99999 00000",
        vertical: "technology",
        category: "website-development",
        message: "Testing Next.js SSR contact verification route.",
      }),
    });
    const validJson = await validApi.json();
    check(validApi.status === 200 && validJson.ok === true && Boolean(validJson.whatsappUrl), `/api/contact valid request failed: ${validApi.status}`);

    const noPhoneApi = await fetch(`${BASE}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Test User", email: "test@example.com", message: "Phone is required now." }),
    });
    check(noPhoneApi.status === 400, `/api/contact without phone expected 400, got ${noPhoneApi.status}`);

    const noEmailApi = await fetch(`${BASE}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Test User", phone: "+91 99999 00000", message: "Email is optional now." }),
    });
    check(noEmailApi.status === 200, `/api/contact without email expected 200, got ${noEmailApi.status}`);

    const badApi = await fetch(`${BASE}/api/enquiry`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "A", email: "bad", message: "hi" }),
    });
    check(badApi.status === 400, `/api/enquiry invalid request expected 400, got ${badApi.status}`);

    const careerValid = await fetch(`${BASE}/api/careers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        applicationType: "job",
        role: "Full Stack Developer",
        name: "Test Applicant",
        email: "applicant@example.com",
        phone: "+91 99999 00000",
        message: "Testing career submission verification.",
      }),
    });
    const careerJson = await careerValid.json();
    check(careerValid.status === 200 && careerJson.ok === true, `/api/careers valid failed: ${careerValid.status}`);

    const careerInvalid = await fetch(`${BASE}/api/careers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "A", email: "bad", phone: "12" }),
    });
    check(careerInvalid.status === 400, `/api/careers invalid expected 400, got ${careerInvalid.status}`);

    const waNotify = await fetch(`${BASE}/api/whatsapp-notify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 NextVerificationBrowser",
      },
      body: JSON.stringify({
        sourcePage: "/contact",
        ctaLabel: "WhatsApp Chat",
        prefilledMessage: "Hi Dievekter Tech!",
        targetUrl: "https://wa.me/919404895667",
      }),
    });
    check(waNotify.status === 200, `/api/whatsapp-notify failed: ${waNotify.status}`);

    const homeRes = await requestRaw("/");
    check(
      homeRes.body.includes("info@dievekter.com") &&
        homeRes.body.includes("86004 69912") &&
        homeRes.body.includes("GTM-NKRTP332") &&
        homeRes.body.includes("G-XLDPHSXXCS") &&
        !homeRes.body.includes("team.dievekter@gmail.com") &&
        !homeRes.body.includes("og-ima.png") &&
        !homeRes.body.includes("gptengineer"),
      "Homepage missing updated email/phone/GTM/GA4 or contains legacy references",
    );

    for (const assetPath of ["/favicon.ico", "/icon.png", "/apple-icon.png", "/manifest.webmanifest"]) {
      const assetRes = await requestRaw(assetPath);
      check(assetRes.status === 200, `${assetPath}: expected HTTP 200, got ${assetRes.status}`);
    }

    const newsletterValid = await fetch(`${BASE}/api/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "subscriber@example.com",
        interest: "technology",
        sourcePage: "/blog",
      }),
    });
    const newsletterJson = await newsletterValid.json();
    check(
      newsletterValid.status === 200 && newsletterJson.ok === true && newsletterJson.subscribed === true,
      `/api/newsletter valid failed: ${newsletterValid.status}`,
    );

    const newsletterInvalid = await fetch(`${BASE}/api/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "not-an-email" }),
    });
    check(
      newsletterInvalid.status === 400,
      `/api/newsletter invalid expected 400, got ${newsletterInvalid.status}`,
    );

    const spamApi = await fetch(`${BASE}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Bot",
        email: "bot@example.com",
        phone: "+91 99999 00000",
        message: "Spam message test",
        companyWebsite: "http://spam.invalid",
      }),
    });
    check(spamApi.status === 200, `/api/contact honeypot expected 200 silent discard, got ${spamApi.status}`);

    if (failures.length > 0) {
      console.error("VERIFICATION FAILURES:\n" + failures.map((f) => ` - ${f}`).join("\n"));
      process.exitCode = 1;
    } else {
      console.log(
        `ALL CHECKS PASSED: ${routesToCheck.length} HTML SSR routes, 3x 404 checks, ${redirectPairs.length} redirects, robots.txt, sitemap.xml, and /api/{contact,enquiry}.`,
      );
    }
  } finally {
    server.kill("SIGTERM");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
