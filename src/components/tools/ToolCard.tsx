import { ArrowUpRight } from "lucide-react";
import { PageLink } from "@/components/ads/PageLink";
import type { ToolInfo } from "@/data/tools";

export function ToolCard({ tool }: { tool: ToolInfo }) {
  return (
    <PageLink
      href={`/tools/${tool.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-[#FBE0D4] bg-white p-5 transition-colors hover:border-[#FF5422] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5422]"
    >
      <h3 className="flex items-start justify-between gap-2 font-bold text-[#141210] group-hover:text-[#C83B12]">
        {tool.name}
        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5422]" />
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{tool.summary}</p>
    </PageLink>
  );
}
