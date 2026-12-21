import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SiteNav } from "@/components/dv/SiteNav";
import { SiteFooter } from "@/components/dv/SiteFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/seo/schema";

const PATH = "/mr/website-whatsapp";
const TITLE = "दुकान आणि व्यवसायासाठी वेबसाईट व WhatsApp ऑटोमेशन | कोल्हापूर | dieVekter";
const DESC = "कोल्हापूर परिसरातील दुकाने, क्लिनिक, शाळा आणि छोट्या व्यवसायांसाठी वेबसाईट, WhatsApp ऑटोमेशन आणि मराठी-हिंदी AI असिस्टंट.";

export const metadata: Metadata = buildPageMetadata({ path: PATH, title: TITLE, description: DESC });

const POINTS = ["मोबाईलवर नीट चालणारी, Google वर सापडणारी वेबसाईट", "WhatsApp वर चौकशींना आपोआप उत्तर, ऑर्डर आणि अपॉइंटमेंट नोंदणी", "मराठी, हिंदी आणि इंग्रजीत बोलणारा/चॅट करणारा AI असिस्टंट", "आमच्या प्रत्यक्ष क्लायंटच्या चालू वेबसाईट्स तुम्ही स्वतः उघडून पाहू शकता", "किंमत तुमच्या गरजेनुसार — आधी मोफत चर्चा, मग स्पष्ट कोटेशन"];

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
            तुमच्या व्यवसायासाठी वेबसाईट आणि WhatsApp ऑटोमेशन
          </h1>
          <p className="mt-4 text-base leading-relaxed text-stone-600">ग्राहक आता आधी Google आणि WhatsApp वर शोधतात. dieVekter कोल्हापूर, राधानगरी आणि फोंडाघाट परिसरातील व्यवसायांसाठी वेबसाईट, WhatsApp वर आपोआप उत्तरे आणि मराठी-हिंदी AI असिस्टंट बनवते.</p>
          <ul className="mt-8 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm sm:text-base text-stone-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5422]" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 rounded-2xl border border-[#FBE0D4] bg-[#FFF5F1] p-4 text-sm text-stone-700">आमच्या क्लायंट्सच्या चालू वेबसाईट्सची थेट लिंक्स पोर्टफोलिओ पानावर (English) उपलब्ध आहेत.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent("नमस्कार! मला माझ्या व्यवसायासाठी वेबसाईट / WhatsApp ऑटोमेशनबद्दल माहिती हवी आहे.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF5422] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#e8460e]"
            >
              WhatsApp वर संपर्क करा <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/services"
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
