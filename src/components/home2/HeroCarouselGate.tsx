"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HERO_CARDS } from "@/components/home2/heroCardTextures";

// The 3D carousel (canvas textures + per-frame transforms) is only downloaded on capable devices.
const HeroCarouselClient = dynamic(
  () => import("@/components/home2/HeroCarouselClient").then((m) => m.HeroCarouselClient),
  { ssr: false },
);

type Mode = "pending" | "lite" | "full";

function pickMode(): Mode {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const smallScreen = window.matchMedia("(max-width: 639px)").matches;
  const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
  const fewCores = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4;
  const saveData = Boolean(nav.connection?.saveData);
  return smallScreen || lowMemory || fewCores || saveData ? "lite" : "full";
}

/** Static, CSS-only swipe row used instead of the 3D carousel on phones and low-power devices. */
function LiteCards() {
  return (
    <nav
      aria-label="Featured capabilities"
      className="mx-auto mt-6 flex max-w-5xl snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 sm:px-6"
    >
      {HERO_CARDS.map((card, i) => (
        <Link
          key={card.id}
          href={card.to}
          className={`snap-start shrink-0 w-40 rounded-2xl border p-4 flex flex-col justify-between h-32 shadow-sm transition-colors hover:border-[#FF5422] ${
            i % 3 === 0
              ? "border-[#FBE0D4] bg-[#FFF5F1]"
              : i % 3 === 1
                ? "border-stone-200 bg-white"
                : "border-[#141210] bg-[#141210] text-white"
          }`}
        >
          <span className="inline-block w-fit rounded-full bg-[#FF5422] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            dieVekter
          </span>
          <span className="text-sm font-bold leading-snug">{card.label}</span>
        </Link>
      ))}
    </nav>
  );
}

export function HeroCarouselGate() {
  const [mode, setMode] = useState<Mode>("pending");

  useEffect(() => {
    setMode(pickMode());
  }, []);

  if (mode === "full") {
    return (
      <>
        <HeroCarouselClient />
        <div className="mt-1 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-stone-400">
          <span className="h-1 w-1 rounded-full bg-[#FF5422]" />
          Drag to spin
          <span className="h-1 w-1 rounded-full bg-[#FF5422]" />
        </div>
      </>
    );
  }
  if (mode === "lite") return <LiteCards />;

  // Reserve space (and keep links crawlable) until the device check runs.
  return (
    <div className="min-h-[150px] sm:min-h-[420px]">
      <nav aria-label="Featured capabilities" className="sr-only">
        {HERO_CARDS.map((card) => (
          <Link key={card.id} href={card.to}>
            {card.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
