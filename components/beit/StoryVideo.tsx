"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReduce(cb: () => void) {
  const mq = window.matchMedia(REDUCE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

// A vertical program film: plays silently on a loop once it is near the
// screen (the source is only set then, so phones don't download it up front),
// with a button to turn the music on. Reduced motion: it stays on its poster
// with the native controls.
export default function StoryVideo({
  src = "/beit-mirkachat/story.mp4",
  poster = "/beit-mirkachat/story-poster.jpg",
  label = "סרטון מצויר: הילדים לא אשמים. כשלכל דבר יש מקום, הבית הופך לבית מרקחת.",
}: {
  src?: string;
  poster?: string;
  label?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [muted, setMuted] = useState(true);
  const reduce = useSyncExternalStore(
    subscribeReduce,
    () => window.matchMedia(REDUCE_QUERY).matches,
    () => false,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setNear(true), 0);
      return () => clearTimeout(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) {
      v.currentTime = 0;
      void v.play();
    }
    setMuted(v.muted);
  };

  return (
    <div className="relative mx-auto w-full max-w-[340px] overflow-hidden rounded-[28px] border border-[#b5707a]/25 bg-[#faf6f1] shadow-[0_18px_50px_-20px_rgba(74,44,48,.35)]">
      <video
        ref={ref}
        className="block aspect-[9/16] w-full"
        poster={poster}
        src={near ? src : undefined}
        autoPlay={!reduce}
        muted
        loop
        playsInline
        controls={reduce}
        preload="none"
        aria-label={label}
      />
      {!reduce ? (
        <button
          type="button"
          onClick={toggleSound}
          className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-2 text-sm font-medium text-brand-ink shadow backdrop-blur transition hover:bg-white"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9h3l5-4v14l-5-4H4z" />
            {muted ? <path d="M16 9l5 6M21 9l-5 6" /> : <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />}
          </svg>
          {muted ? "להפעלת צליל" : "להשתקה"}
        </button>
      ) : null}
    </div>
  );
}
