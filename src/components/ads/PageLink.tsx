import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";

const PAGES_WITH_OWN_POLICY = /^\/(?:blog|tools)\/./;

/**
 * Articles and tools have their own security policy (ads allowed, or not), and a policy only
 * takes effect on a full page load. This uses a plain link for them and next/link elsewhere.
 */
export function PageLink({ href, ...props }: ComponentPropsWithoutRef<"a"> & { href: string }) {
  return PAGES_WITH_OWN_POLICY.test(href) ? (
    <a href={href} {...props} />
  ) : (
    <Link href={href} {...props} />
  );
}
