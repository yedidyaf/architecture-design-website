"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const MOBILE_QUERY = "(max-width: 899.98px)";

// A bobbing arrow inviting the visitor to scroll down, on the homepage.
// - Phones (screen by screen): it stays at the bottom of the screen the whole
//   way down, a reminder that there is more, and goes only on the last
//   screen. Tapping it moves one screen on.
// - Desktop: it sits at the bottom of the first screen and fades away for
//   good as soon as the visitor scrolls. Tapping it moves to the next screen.
export default function ScrollHint() {
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false); // desktop: scrolled at all
  const [atEnd, setAtEnd] = useState(false); // phones: on the last screen

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const update = () => {
      setMobile(mq.matches);
      if (window.scrollY > 10) setScrolled(true);
      const rest = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      setAtEnd(rest < window.innerHeight * 0.5);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    mq.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      mq.removeEventListener("change", update);
    };
  }, []);

  const hidden = mobile ? atEnd : scrolled;

  const next = () => {
    if (mobile) {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
      return;
    }
    document.querySelector(".home-screens header")?.nextElementSibling?.scrollIntoView({ behavior: "smooth" });
  };

  const button = (
    <button
      type="button"
      onClick={next}
      aria-label="גלול למטה"
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : 0}
      className={`${
        mobile ? "fixed z-40" : "absolute"
      } bottom-6 left-1/2 flex -translate-x-1/2 items-center justify-center rounded-full p-3 text-brand-ink/60 transition-[color,opacity] duration-500 hover:text-brand focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand/40 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="scroll-hint-arrow h-6 w-6">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </button>
  );

  // On phones it is fixed to the screen, rendered into <body> so no
  // transformed ancestor can pin it to the first screen instead.
  return mobile ? createPortal(button, document.body) : button;
}
