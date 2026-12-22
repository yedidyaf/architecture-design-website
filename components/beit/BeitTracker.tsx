"use client";

import { useEffect } from "react";
import { pageview } from "@vercel/analytics";
import { BEIT_PATH, isBeitSource } from "@/lib/beit-sources";

// Custom events aren't part of the free Vercel plan, so (like the game) each
// thing worth counting is sent as a page view of its own under this path.
function count(name: string) {
  const w = window as unknown as { va?: (...args: unknown[]) => void; vaq?: unknown[] };
  // This can run before <Analytics /> has set up its queue.
  w.va ??= (...args) => {
    (w.vaq ??= []).push(args);
  };
  const path = `${BEIT_PATH}/${name}`;
  pageview({ route: path, path });
}

function contactKind(href: string) {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "mail";
  if (href.startsWith("https://wa.me/")) return "whatsapp";
  return null;
}

// Which ad the visitor arrived from. Outlives the query string, which is
// removed so that a link the visitor shares isn't credited to that ad.
let source: string | null = null;

export default function BeitTracker() {
  useEffect(() => {
    const url = new URL(window.location.href);
    const from = url.searchParams.get("from");
    if (from) {
      if (isBeitSource(from)) {
        source = from;
        // Only the first view sent carries the referrer: leave that one to the
        // page itself.
        setTimeout(() => count(`from-${from}`), 1000);
      }
      url.searchParams.delete("from");
      window.history.replaceState(window.history.state, "", url);
    }

    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      const kind = link && contactKind(link.href);
      if (kind) count(source ? `click-${kind}-${source}` : `click-${kind}`);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
