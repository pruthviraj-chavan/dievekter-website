import Link from "next/link";
import type { FaqSchemaItem } from "@/lib/seo/schema";
import { FaqAccordion } from "@/components/seo/FaqAccordion";

export const HOME_FAQS: FaqSchemaItem[] = [
  {
    question: "What technology services does dieVekter build?",
    answer:
      "dieVekter builds custom React and WordPress websites, e-commerce stores, cross-platform Android/iOS mobile apps, bespoke software and retail billing systems, multilingual AI agents (Hindi, Marathi, Hinglish and English), AI chatbots, CRM/workflow automation, API integrations and cloud backends.",
  },
  {
    question: "Where is dieVekter located, and do you work with clients outside Kolhapur?",
    answer:
      "DIEVEKTER (dieVekter) is registered in Radhanagari, Kolhapur, Maharashtra (UDYAM-MH-15-0320983) and works with clients and students across Kolhapur, Pune, Mumbai, across India, and internationally via remote collaboration.",
  },
  {
    question: "Can dieVekter automate existing WhatsApp, CRM and spreadsheet workflows?",
    answer:
      "Yes. We integrate website lead forms, WhatsApp notifications, CRM pipelines, billing systems and internal dashboards using custom APIs and webhook workflows so manual copy-pasting and follow-up delays are eliminated.",
  },
  {
    question: "How can I start a software project with dieVekter?",
    answer:
      "You can submit a brief on our Contact page, message us on WhatsApp at +91 94048 95667, call +91 94048 95667 or +91 86004 69912, or email info@dievekter.com. Tell us what you want to build and we will reply with next steps.",
  },
];

export function FaqSection() {
  return (
    <section
      className="border-t border-stone-100 bg-[#FFF8F5] py-16 sm:py-24"
      id="faq"
      aria-labelledby="faq-heading"
    >
      <div className="container mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-block rounded-full bg-[#FF5422] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
            Common Questions
          </span>
          <h2
            id="faq-heading"
            className="mt-4 font-bold tracking-tight text-[#141210]"
            style={{ fontSize: "clamp(26px, 3.6vw, 42px)", lineHeight: 1.1 }}
          >
            Answers about our{" "}
            <span className="text-[#FF5422]">software services.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600 max-w-2xl mx-auto">
            Straightforward details on how we scope and deliver websites, apps, AI agents and automation.
          </p>
        </div>

        <FaqAccordion items={HOME_FAQS} tone="white" />

        <div className="mt-8 text-center text-xs sm:text-sm text-stone-500">
          Have a specific question?{" "}
          <Link
            href="/contact"
            className="font-semibold text-[#141210] underline underline-offset-4 hover:text-[#FF5422]"
          >
            Contact the dieVekter team
          </Link>{" "}
          or browse our{" "}
          <Link
            href="/services"
            className="font-semibold text-[#141210] underline underline-offset-4 hover:text-[#FF5422]"
          >
            services
          </Link>
          .
        </div>
      </div>
    </section>
  );
}
