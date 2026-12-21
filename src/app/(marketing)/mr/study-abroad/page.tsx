import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SiteNav } from "@/components/dv/SiteNav";
import { SiteFooter } from "@/components/dv/SiteFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/seo/schema";

const PATH = "/mr/study-abroad";
const TITLE = "जर्मनीत शिक्षण — पालकांसाठी मार्गदर्शन | कोल्हापूर | dieVekter";
const DESC = "कोल्हापूरमधील विद्यार्थी आणि पालकांसाठी जर्मनी व परदेशी शिक्षणाचे पारदर्शक मार्गदर्शन: विद्यापीठ निवड, कागदपत्रे, व्हिसा चेकलिस्ट.";

export const metadata: Metadata = buildPageMetadata({ path: PATH, title: TITLE, description: DESC });

const POINTS = ["देश आणि विद्यापीठ निवडीसाठी मार्गदर्शन (तुमचे गुण, अभ्यासक्रम आणि बजेट लक्षात घेऊन)", "प्रवेश अर्जासाठी लागणाऱ्या कागदपत्रांची यादी आणि तयारी", "व्हिसा कागदपत्रांची चेकलिस्ट आणि पूर्व-प्रस्थान माहिती", "जर्मन भाषा (A1–B1) आणि राहण्याच्या खर्चाबाबत स्पष्ट माहिती", "पालकांसाठी प्रश्नोत्तर सत्र — कोल्हापूर ऑफिसमध्ये किंवा WhatsApp वर"];

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-[#141210]" lang="mr">
      <JsonLd
        nodes={[
          buildWebPageSchema({ title: TITLE, description: DESC, path: PATH }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: TITLE, path: PATH },
          ]),
        ]}
      />
      <SiteNav />
      <main className="flex-1 pt-28 pb-20">
        <div className="container mx-auto max-w-3xl px-5 sm:px-6">
          <h1 className="font-bold tracking-tight" style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1.15 }}>
            जर्मनीत शिक्षण — विद्यार्थी आणि पालकांसाठी सोप्या भाषेत मार्गदर्शन
          </h1>
          <p className="mt-4 text-base leading-relaxed text-stone-600">परदेशी शिक्षणाचा निर्णय मोठा असतो. dieVekter कोल्हापूर आणि आसपासच्या विद्यार्थ्यांना योग्य देश, विद्यापीठ आणि कागदपत्रांची तयारी समजून घ्यायला मदत करते.</p>
          <ul className="mt-8 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm sm:text-base text-stone-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5422]" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 rounded-2xl border border-[#FBE0D4] bg-[#FFF5F1] p-4 text-sm text-stone-700">महत्त्वाचे: प्रवेश आणि व्हिसाचा अंतिम निर्णय विद्यापीठ आणि दूतावास घेतात. आम्ही प्रवेश किंवा व्हिसाची कोणतीही गॅरंटी देत नाही — आम्ही फक्त मार्गदर्शन आणि कागदपत्र तयारीत मदत करतो.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent("नमस्कार! मला जर्मनीतील शिक्षणाबद्दल माहिती हवी आहे.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF5422] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#e8460e]"
            >
              WhatsApp वर संपर्क करा <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/study-abroad"
              className="inline-flex items-center gap-2 rounded-full border border-stone-200 px-5 py-2.5 text-sm font-semibold hover:border-[#FF5422] hover:text-[#FF5422]"
            >
              English page <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-10 text-sm text-stone-500">
            कोल्हापूर · राधानगरी · फोंडाघाट — सोम ते शनि. फोन: {SITE_CONFIG.telephone} · ईमेल: {SITE_CONFIG.email}
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
