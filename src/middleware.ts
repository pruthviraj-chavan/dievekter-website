import { NextResponse, type NextRequest } from "next/server";

/**
 * Study Abroad is retired. Answer its old URLs with 410 Gone (instead of redirecting to the
 * homepage) so Google drops them quickly. To bring the vertical back, delete this file and set
 * STUDY_ABROAD_ENABLED to true in src/config/site.ts.
 */
const GONE_BLOG_SLUGS = new Set([
  "study-in-germany",
  "study-abroad",
  "study-in-germany-complete-guide-indian-students",
  "aps-certificate-india-checklist-documents-timeline-germany",
  "winter-vs-summer-intake-germany-application-deadlines-uni-assist",
  "blocked-account-sperrkonto-health-insurance-german-student-visa",
  "public-universities-vs-hochschule-germany-choosing-degree-track",
  "how-to-shortlist-overseas-universities-document-readiness",
  "authentic-statement-of-purpose-sop-academic-cv-european-admissions",
  "module-matching-credit-conversion-indian-graduates-overseas-universities",
  "pre-departure-checklist-indian-students-housing-forex-city-registration",
]);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isGone =
    pathname === "/study-abroad" ||
    pathname.startsWith("/study-abroad/") ||
    pathname === "/mr/study-abroad" ||
    (pathname.startsWith("/blog/") && GONE_BLOG_SLUGS.has(pathname.slice("/blog/".length).replace(/\/+$/, "")));

  if (!isGone) return NextResponse.next();

  return new NextResponse(
    "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"utf-8\"><title>410 Gone</title><meta name=\"robots\" content=\"noindex\"></head><body style=\"font-family:sans-serif;max-width:32rem;margin:4rem auto;padding:0 1rem\"><h1>This page has been removed</h1><p>Visit the <a href=\"/\">dieVekter homepage</a> for our software services.</p></body></html>",
    { status: 410, headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" } },
  );
}

export const config = {
  matcher: ["/study-abroad/:path*", "/mr/study-abroad", "/blog/:slug"],
};
