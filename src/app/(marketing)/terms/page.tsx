import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocumentLayout, type LegalTocItem } from "@/components/legal/LegalDocumentLayout";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";

const TITLE = "Terms of Service";
const DESC =
  "Commercial Terms of Service governing DIEVEKTER custom software, AI systems & SaaS delivery and related commercial terms.";

export const metadata: Metadata = buildPageMetadata({
  path: "/terms",
  title: TITLE,
  description: DESC,
});

const TOC: LegalTocItem[] = [
  { id: "identity", title: "1. Business Identity & Independence" },
  { id: "technology-scope", title: "2. Technology & Software Services Scope" },
  { id: "ip-commercials", title: "3. Milestones, Payment & IP Transfer" },
  { id: "support-aup", title: "4. Support Policy & Acceptable Use" },
  { id: "liability", title: "5. Indemnification & Liability" },
  { id: "termination", title: "6. Term, Suspension & Law" },
];

export default function TermsPage() {
  return (
    <LegalDocumentLayout
      path="/terms"
      badge="Terms of Service & Disclosures"
      title="Terms of Service"
      metaTitle={TITLE}
      description={DESC}
      lastUpdated="November 25, 2026"
      importantNote="Custom software engagements require a written Statement of Work (SOW). DIEVEKTER is a private Indian enterprise and is not affiliated with any government body."
      toc={TOC}
    >
      <section id="identity" className="scroll-mt-28 space-y-3">
        <h2 className="text-xl font-bold text-[#141210]">
          1. Business Identity &amp; Non-Government Status
        </h2>
        <p>
          {SITE_CONFIG.legalName} (&ldquo;dieVekter&rdquo;) is an Indian private business
          enterprise registered under the Ministry of MSME Udyam framework (Registration Number:{" "}
          <strong>{SITE_CONFIG.udyam}</strong>) with Head Office in Radhanagari, Kolhapur,
          Maharashtra and branches in Kolhapur (Rajarampuri) &amp; Phondaghat, listed with Dun
          &amp; Bradstreet (D-U-N-S: <strong>{SITE_CONFIG.duns}</strong>). We are not affiliated
          with, endorsed by, or acting on behalf of any government department, diplomatic mission
          or statutory authority.
        </p>
      </section>

      <section id="technology-scope" className="scroll-mt-28 space-y-3">
        <h2 className="text-xl font-bold text-[#141210]">
          2. Technology, AI &amp; Software Services Scope
        </h2>
        <p>
          All website development, e-commerce engineering, mobile applications, AI voice/chat
          agents, RAG pipelines, CRM integrations, workflow automations, and SaaS deployments
          (including Smart Billing &amp; Stock, Attendance, and CRM tools) are governed by an agreed
          written proposal or Statement of Work (SOW) specifying deliverables, target timelines,
          acceptance criteria, and third-party API/cloud hosting responsibilities.
        </p>
      </section>

      <section id="ip-commercials" className="scroll-mt-28 space-y-3">
        <h2 className="text-xl font-bold text-[#141210]">
          3. Milestones, Commercial Terms &amp; Intellectual Property
        </h2>
        <p>
          Unless expressly stated otherwise in an SOW, custom project deliverables and source
          repositories transfer to the client upon clearance of the applicable milestone invoices.
          DIEVEKTER retains ownership of pre-existing internal engineering frameworks, reusable UI
          primitives, and general know-how unless explicitly licensed or assigned in writing.
          Third-party API costs (e.g., LLM token APIs, WhatsApp Business APIs, cloud hosting tiers)
          remain the client&apos;s responsibility directly with respective providers.
        </p>
      </section>

      <section id="support-aup" className="scroll-mt-28 space-y-3">
        <h2 className="text-xl font-bold text-[#141210]">
          4. Support Policy &amp; Acceptable Use
        </h2>
        <p>
          Post-launch maintenance, uptime support tiers, and support hours are detailed in our{" "}
          <Link href="/support-policy" className="text-[#FF5422] underline">
            Support Policy
          </Link>
          . Prohibited technical and AI agent conduct is defined in our{" "}
          <Link href="/acceptable-use" className="text-[#FF5422] underline">
            Acceptable Use Policy
          </Link>
          .
        </p>
      </section>

      <section id="liability" className="scroll-mt-28 space-y-3">
        <h2 className="text-xl font-bold text-[#141210]">
          5. Indemnification &amp; Limitation of Liability
        </h2>
        <p>
          Clients indemnify DIEVEKTER against claims resulting from inaccurate
          information, unauthorized proprietary assets, or unverified third-party credentials
          supplied by them. Except in cases of willful misconduct, our aggregate contractual
          liability for any paid engagement shall not exceed the fees actually paid to DIEVEKTER
          under that specific engagement during the preceding 6 months.
        </p>
      </section>

      <section id="termination" className="scroll-mt-28 space-y-3">
        <h2 className="text-xl font-bold text-[#141210]">
          6. Termination &amp; Legal Contact
        </h2>
        <p>
          Either party may terminate an active engagement per the notice period written inside its
          SOW or advisory agreement, subject to settlement for completed milestones. These terms are
          governed by the laws of India with jurisdiction in Kolhapur, Maharashtra. Contact{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#FF5422] underline">
            {SITE_CONFIG.email}
          </a>{" "}
          with legal questions.
        </p>
      </section>
    </LegalDocumentLayout>
  );
}
