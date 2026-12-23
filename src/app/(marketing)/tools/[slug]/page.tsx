import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { AdSenseScript } from "@/components/ads/AdSenseScript";
import { AdUnit } from "@/components/ads/AdUnit";
import { ArticleContent } from "@/components/blog/ArticleContent";
import { SiteNav } from "@/components/dv/SiteNav";
import { SiteFooter } from "@/components/dv/SiteFooter";
import { FaqAccordion } from "@/components/seo/FaqAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { ShareTool } from "@/components/tools/ShareTool";
import { ToolCard } from "@/components/tools/ToolCard";
import { ToolRunner } from "@/components/tools/ToolRunner";
import { ADSENSE_BLOG_SLOT_ID } from "@/config/ads";
import { TOOLS, getTool } from "@/data/tools";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebApplicationSchema,
  buildWebPageSchema,
} from "@/lib/seo/schema";

const APPLICATION_CATEGORIES = {
  business: "BusinessApplication",
  land: "UtilitiesApplication",
  developer: "DeveloperApplication",
} as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return TOOLS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const tool = getTool((await params).slug);
  if (!tool) notFound();
  return buildPageMetadata({
    path: `/tools/${tool.slug}`,
    title: tool.title,
    description: tool.description,
    image: `/og/tools/${tool.slug}`,
    imageAlt: `${tool.name}, a free tool by dieVekter`,
  });
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const tool = getTool((await params).slug);
  if (!tool) notFound();

  const path = `/tools/${tool.slug}`;
  const showAds = tool.ads !== false;
  const related = tool.related.map(getTool).filter((t) => t !== undefined);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-[#141210]">
      {showAds && <AdSenseScript />}
      <JsonLd
        nodes={[
          buildWebPageSchema({ title: tool.title, description: tool.description, path }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Free Tools", path: "/tools" },
            { name: tool.name, path },
          ]),
          buildWebApplicationSchema({
            name: tool.name,
            description: tool.description,
            path,
            category: APPLICATION_CATEGORIES[tool.category],
          }),
          buildFaqSchema(tool.faqs),
        ]}
      />
      <SiteNav />

      <main id="main-content" tabIndex={-1} className="flex-grow pt-24 focus:outline-none">
        <section className="dv-dot-bg pb-10 pt-8 sm:pt-12">
          <div className="container mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs text-stone-600">
                <li>
                  <Link href="/" className="hover:text-[#C83B12]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-stone-400" />
                </li>
                <li>
                  <Link href="/tools" className="hover:text-[#C83B12]">
                    Free Tools
                  </Link>
                </li>
              </ol>
            </nav>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">{tool.name}</h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
              {tool.intro}
            </p>
            <div className="mt-8 rounded-3xl border border-stone-200 bg-white p-5 shadow-[0_12px_40px_-20px_rgba(20,18,16,0.18)] sm:p-8">
              <ToolRunner slug={tool.slug} />
            </div>
            <ShareTool slug={tool.slug} name={tool.name} />
          </div>
        </section>

        <section className="py-10">
          <div className="container mx-auto grid max-w-5xl gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="min-w-0 lg:col-span-8">
              <article>
                <ArticleContent content={tool.guide} />
              </article>
              {showAds && ADSENSE_BLOG_SLOT_ID && <AdUnit slotId={ADSENSE_BLOG_SLOT_ID} />}
              <h2 className="mb-4 mt-10 text-2xl font-bold tracking-tight">Questions and answers</h2>
              <FaqAccordion items={tool.faqs} />
              <p className="mt-6 text-sm text-stone-600">
                Last checked on{" "}
                {new Date(`${tool.updated}T00:00:00Z`).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
                . Found a mistake?{" "}
                <Link href="/contact" className="font-semibold text-[#C83B12] underline underline-offset-4">
                  Tell us
                </Link>{" "}
                and we will fix it.
              </p>
            </div>
            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-[#FBE0D4] bg-[#FFF8F5] p-6 lg:sticky lg:top-28">
                <h2 className="text-lg font-bold">Need more than a free tool?</h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  dieVekter builds software and websites for businesses like yours.
                </p>
                <ul className="mt-4 space-y-2">
                  {[...tool.services, { label: "Ask for a quote", path: "/contact" }].map((service) => (
                    <li key={service.path}>
                      <Link
                        href={service.path}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#FBE0D4] bg-white px-4 py-2.5 text-sm font-semibold hover:border-[#FF5422] hover:text-[#C83B12]"
                      >
                        {service.label} <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FF5422]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section className="border-t border-stone-100 bg-[#FFF8F5] py-12">
          <div className="container mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight">More free tools</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <ToolCard tool={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
