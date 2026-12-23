import { ImageResponse } from "next/og";
import { TOOLS, getTool } from "@/data/tools";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return TOOLS.map(({ slug }) => ({ slug }));
}

/** The built-in font has Latin letters only, and text it cannot draw would be fetched from the web. */
const latinOnly = (text: string) =>
  text
    .replace(/₹/g, "Rs ")
    .replace(/\([^)]*[^\x20-\x7e][^)]*\)/g, "")
    .replace(/हे\. आर\. चौ\.मी\./g, "hectare, are and sq m")
    .replace(/[^\x20-\x7e]/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** The picture that WhatsApp, LinkedIn and others show when somebody shares a tool. */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const tool = getTool((await params).slug);
  if (!tool) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#FFF8F5",
          borderLeft: "28px solid #FF5422",
          color: "#141210",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: "#C83B12" }}>Free tool · No sign-up</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 82, lineHeight: 1.1, letterSpacing: -2 }}>
            {latinOnly(tool.name)}
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 38, lineHeight: 1.35, color: "#57534E" }}>
            {latinOnly(tool.summary)}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34 }}>
          <span>dieVekter</span>
          <span style={{ color: "#57534E" }}>www.dievekter.com/tools</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
