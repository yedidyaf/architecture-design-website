"use client";

import { useRef, useState } from "react";

// A vertical film that stays still on its poster until the visitor taps it:
// nothing moves on its own, and the file is only downloaded on tap.
export default function FilmCard({
  src,
  poster,
  label,
  caption,
}: {
  src: string;
  poster: string;
  label: string;
  caption?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    requestAnimationFrame(() => {
      const v = ref.current;
      if (v) void v.play().catch(() => {});
    });
  };

  return (
    <figure className="mx-auto w-full max-w-[320px]">
      <div className="relative overflow-hidden rounded-[26px] border border-[#b5707a]/25 bg-[#faf6f1] shadow-[0_16px_40px_-22px_rgba(74,44,48,.45)]">
        <video
          ref={ref}
          className="block aspect-[9/16] w-full"
          poster={poster}
          src={started ? src : undefined}
          controls={started}
          playsInline
          preload="none"
          aria-label={label}
        />
        {!started ? (
          <button
            type="button"
            onClick={start}
            className="group absolute inset-0 flex items-center justify-center bg-[#4a2c30]/10 transition-colors hover:bg-[#4a2c30]/20"
            aria-label={`הפעלת הסרטון: ${label}`}
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="mr-[-4px] h-9 w-9 text-brand" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
          </button>
        ) : null}
      </div>
      {caption ? <figcaption className="mt-3 text-center text-base text-brand-ink/70">{caption}</figcaption> : null}
    </figure>
  );
}
