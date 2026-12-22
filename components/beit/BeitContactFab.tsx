"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EMAIL_DISPLAY, PHONE_PRIMARY_DISPLAY, PHONE_PRIMARY_URL, WHATSAPP_URL } from "@/lib/contact";
import useFooterInView from "@/components/useFooterInView";

const WHATSAPP_LINK = `${WHATSAPP_URL.split("?")[0]}?text=${encodeURIComponent("היי מירי, אשמח לשמוע פרטים על תכנית בית מרקחת")}`;
const EMAIL_LINK = `mailto:${EMAIL_DISPLAY}?subject=${encodeURIComponent("תכנית בית מרקחת")}`;

const ROW =
  "flex h-12 w-60 max-w-[calc(100vw-3rem)] items-center gap-3 rounded-full bg-brand px-4 text-base font-medium text-white shadow-md transition-colors hover:bg-brand-hover";
const ICON = "flex h-6 w-6 shrink-0 items-center justify-center";

const whatsappIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.22 8.22 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.26-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.23.25-.85.83-.85 2.03s.87 2.36.99 2.52c.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
  </svg>
);

const phoneIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
  </svg>
);

const emailIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 6 10-6" />
  </svg>
);

const siteIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M4 11.5 12 4l8 7.5M6 10v10h12V10M10 20v-5.5h4V20" />
  </svg>
);

// The site's contact button, for the Beit Mirkachat page: phone first, no
// attention animation, and out of the way whenever one of the page's own call
// buttons ([data-call-cta]) or the footer is on screen.
export default function BeitContactFab() {
  const [open, setOpen] = useState(false);
  // Starts hidden: the page opens with a call button on screen.
  const [ctaInView, setCtaInView] = useState(true);
  const footerInView = useFooterInView();
  const ref = useRef<HTMLDivElement>(null);
  const hidden = ctaInView || footerInView;
  const shown = open && !hidden;

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setCtaInView(visible.size > 0);
      if (visible.size > 0) setOpen(false);
    });
    document.querySelectorAll("[data-call-cta]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!shown) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [shown]);

  return (
    <div
      ref={ref}
      inert={hidden}
      className={`fixed bottom-6 right-6 z-50 transition-opacity duration-300 sm:bottom-8 sm:right-8 ${hidden ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <div
        id="beit-contact-options"
        inert={!shown}
        className={`absolute bottom-full right-0 mb-3 flex flex-col gap-2 transition-opacity duration-200 ${shown ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <a href={PHONE_PRIMARY_URL} className={ROW}>
          <span className={ICON}>{phoneIcon}</span>
          <span dir="ltr" className="tabular-nums">{PHONE_PRIMARY_DISPLAY}</span>
        </a>
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={ROW}>
          <span className={ICON}>{whatsappIcon}</span>
          <span>וואטסאפ</span>
        </a>
        <a href={EMAIL_LINK} className={ROW}>
          <span className={ICON}>{emailIcon}</span>
          <span>מייל</span>
        </a>
        <Link href="/" className={ROW}>
          <span className={ICON}>{siteIcon}</span>
          <span>לאתר של מירי</span>
        </Link>
      </div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={shown}
        aria-controls="beit-contact-options"
        aria-label={shown ? "סגירת אפשרויות יצירת קשר" : undefined}
        className="flex h-14 items-center justify-center gap-2 rounded-full bg-brand px-5 text-base font-semibold text-white shadow-lg transition-colors hover:bg-brand-hover"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 shrink-0" aria-hidden="true">
          {shown ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />}
        </svg>
        {shown ? null : <span>צור קשר</span>}
      </button>
    </div>
  );
}
