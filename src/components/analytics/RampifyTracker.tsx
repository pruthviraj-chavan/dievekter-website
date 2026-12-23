"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { loadRampify } from "@/lib/analytics/rampify";

export function RampifyTracker() {
  const pathname = usePathname() || "/";
  useEffect(() => loadRampify(pathname), [pathname]);
  return null;
}
