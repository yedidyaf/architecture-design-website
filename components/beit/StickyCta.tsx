"use client";

import { useEffect, useState } from "react";

// A slim contact bar along the bottom of the phone screen, once the visitor
// has scrolled past the opening. It steps aside while the page's own contact
// section (#contact) is on screen, so there is never a button on a button.
export default function StickyCta({ mailHref }: { mailHref: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let contactVisible = false;
    const contact = document.getElementById("contact");
    const io =
      contact && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver((entries) => {
            contactVisible = entries.some((e) => e.isIntersecting);
            update();
          })
        : null;
    if (contact && io) io.observe(contact);

    function update() {
      setShow(window.scrollY > window.innerHeight * 0.8 && !contactVisible);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      io?.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 p-3 transition-all duration-500 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <a
        href={mailHref}
        className="flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_30px_-8px_rgba(159,43,53,.6)]"
      >
        לשיחת היכרות ללא תשלום
      </a>
    </div>
  );
}
