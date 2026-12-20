"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Puts the page at the top after a link click to another page.
 *
 * Next.js 16 decides where to scroll from the first and last children of the
 * changed layout. Here those are the sticky header, the hidden skip link and
 * the footer, and with html scroll-padding-top the check fails, so it calls
 * scrollIntoView on every child and the new page opens at the footer
 * (seen on "Discuss your project" to the contact page, 20 Dec 2026).
 * This runs after Next's own scroll and resets it. Back and forward keep the
 * browser's restored position, and links with a #hash keep their target.
 */
export default function RouteScrollReset() {
  const pathname = usePathname();
  const first = useRef(true);
  const popped = useRef(false);

  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (popped.current) {
      popped.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
