import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/dv/SiteNav";
import { SiteFooter } from "@/components/dv/SiteFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { ToolCard } from "@/components/tools/ToolCard";
import { TOOL_GROUPS, TOOLS } from "@/data/tools";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/seo/schema";

const TITLE = "Free Business & Developer Tools";
const DESC =
  "Free tools for Indian businesses: GST invoice, salary slip, delivery challan, UPI QR code, guntha and 7/12 area, brass and concrete, and developer tools.";

export const metadata: Metadata = buildPageMetadata({
  path: "/tools",
  title: TITLE,
  description: DESC,
});

export default function ToolsPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-[#141210]">
      <JsonLd
        nodes={[
          buildWebPageSchema({ title: TITLE, description: DESC, path: "/tools" }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Free Tools", path: "/tools" },
          ]),
        ]}
      />
      <SiteNav />
      <main id="main-content" tabIndex={-1} className="flex-grow pt-24 focus:outline-none">
        <section className="dv-dot-bg py-12 sm:py-16">
          <div className="container mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <h1 className="max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
              Free tools for your business
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
              Make a GST invoice, a salary slip or a UPI QR code in a minute, or convert guntha to
              square feet. No sign-up and no watermark. What you type is processed in your browser.
            </p>
          </div>
        </section>

        {TOOL_GROUPS.map((group) => (
          <section key={group.category} className="border-t border-stone-100 bg-[#FFF8F5] py-12">
            <div className="container mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold tracking-tight">{group.heading}</h2>
              <p className="mt-1.5 text-stone-600">{group.text}</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {TOOLS.filter((tool) => tool.category === group.category).map((tool) => (
                  <li key={tool.slug}>
                    <ToolCard tool={tool} />
                  </li>
                ))}
              </ul>
              {group.category === "developer" && (
                <p className="mt-6 text-sm text-stone-600">
                  Looking for a regex tester, a hash generator or system design simulators? They are
                  in the{" "}
                  <Link
                    href="/development-kit"
                    className="font-semibold text-[#C83B12] underline underline-offset-4"
                  >
                    developer kit
                  </Link>
                  .
                </p>
              )}
            </div>
          </section>
        ))}

        <section className="py-14">
          <div className="container mx-auto max-w-3xl px-5 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight">Need something made for you?</h2>
            <p className="mt-3 leading-relaxed text-stone-600">
              We build billing software, online stores, WhatsApp automation and websites for
              businesses in Maharashtra and across India.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-full bg-[#C83B12] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a83210]"
            >
              Tell us what you need
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
