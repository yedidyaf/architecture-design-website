"use client";

import { useEffect, useRef, useState } from "react";

// One of the program page's line drawings, drawn by the site's pencil the
// first time it scrolls into view, the way the arch is drawn on the home page.
//
// The drawing ships as public/beit-mirkachat/sketch/<name>.png and .json
// (made by the video's tooling): in the png, red is the line's opacity and
// green/blue the 16-bit moment (0..1 of the whole drawing) at which the pencil
// reaches that pixel; the json holds the pencil's path as [t, x, y]. So the
// line appears exactly behind the pencil tip, stroke by stroke.
//
// Reduced motion, or no IntersectionObserver: the finished drawing, no pencil.

type Path = { w: number; h: number; path: [number, number, number][] };

type Props = {
  name: string;
  alt: string;
  /** How long the pencil takes to draw it, in ms. */
  duration?: number;
  /** Wait this long after it comes into view, in ms. */
  delay?: number;
  /** Line colour: Miri's dusty rose by default. */
  color?: string;
  className?: string;
  /** Pencil length on screen, in CSS px. */
  pencilSize?: number;
  /** Fired once the drawing is complete. */
  onDone?: () => void;
};

const SOFT = 0.006;
const PENCIL_LEN = 78;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export default function SketchDraw({
  name,
  alt,
  duration = 2600,
  delay = 0,
  color = "#b5707a",
  className = "",
  pencilSize = 64,
  onDone,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const penRef = useRef<SVGGElement>(null);
  const doneRef = useRef(onDone);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    let cancelled = false;
    let raf = 0;
    let timer = 0;
    let io: IntersectionObserver | null = null;
    const base = `/beit-mirkachat/sketch/${name}`;

    const load = async () => {
      const [meta, img] = await Promise.all([
        fetch(`${base}.json`).then((r) => r.json() as Promise<Path>),
        new Promise<HTMLImageElement>((resolve, reject) => {
          const im = new Image();
          im.onload = () => resolve(im);
          im.onerror = reject;
          im.src = `${base}.png`;
        }),
      ]);
      if (cancelled) return;
      const { w, h, path } = meta;
      setSize({ w, h });
      const canvas = canvasRef.current;
      const wrap = wrapRef.current;
      if (!canvas || !wrap) return;
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const src = document.createElement("canvas");
      src.width = w;
      src.height = h;
      const sctx = src.getContext("2d", { willReadFrequently: true });
      if (!sctx) return;
      sctx.drawImage(img, 0, 0);
      const px = sctx.getImageData(0, 0, w, h).data;

      let count = 0;
      for (let i = 0; i < w * h; i++) if (px[i * 4] > 3) count++;
      const idx = new Uint32Array(count);
      const alpha = new Uint8Array(count);
      const time = new Float32Array(count);
      for (let i = 0, k = 0; i < w * h; i++) {
        const a = px[i * 4];
        if (a <= 3) continue;
        idx[k] = i;
        alpha[k] = a;
        time[k] = ((px[i * 4 + 1] << 8) | px[i * 4 + 2]) / 65535;
        k++;
      }

      const out = ctx.createImageData(w, h);
      const d = out.data;
      const [r, g, b] = hexToRgb(color);
      for (let k = 0; k < count; k++) {
        const p = idx[k] * 4;
        d[p] = r;
        d[p + 1] = g;
        d[p + 2] = b;
      }

      const paint = (T: number) => {
        for (let k = 0; k < count; k++) {
          const v = (T - time[k]) / SOFT;
          d[idx[k] * 4 + 3] = v <= 0 ? 0 : v >= 1 ? alpha[k] : alpha[k] * v;
        }
        ctx.putImageData(out, 0, 0);
      };

      const placePen = (T: number, show: boolean) => {
        const pen = penRef.current;
        if (!pen) return;
        if (!show || !path.length) {
          pen.style.opacity = "0";
          return;
        }
        let lo = 0;
        let hi = path.length - 1;
        while (lo < hi) {
          const mid = (lo + hi + 1) >> 1;
          if (path[mid][0] <= T) lo = mid;
          else hi = mid - 1;
        }
        const a = path[lo];
        const nb = path[Math.min(lo + 1, path.length - 1)];
        const f = nb[0] > a[0] ? Math.min(1, Math.max(0, (T - a[0]) / (nb[0] - a[0]))) : 0;
        const x = a[1] + (nb[1] - a[1]) * f;
        const y = a[2] + (nb[2] - a[2]) * f;
        const cssW = wrap.clientWidth || w;
        const k = (pencilSize / PENCIL_LEN) * (w / cssW);
        const tremor = Math.sin(T * 90) * 0.6 * k;
        pen.setAttribute("transform", `translate(${x} ${y + tremor}) rotate(-50) scale(${k})`);
        pen.style.opacity = "1";
      };

      const reduce =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        typeof IntersectionObserver === "undefined";
      if (reduce) {
        paint(2);
        placePen(1, false);
        doneRef.current?.();
        return;
      }
      paint(0);

      const run = () => {
        const start = performance.now();
        const step = (now: number) => {
          const T = Math.min(1, (now - start) / duration);
          paint(T + SOFT);
          placePen(T, T < 1);
          if (T < 1) raf = requestAnimationFrame(step);
          else {
            paint(2);
            doneRef.current?.();
          }
        };
        raf = requestAnimationFrame(step);
      };

      io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io?.disconnect();
          timer = window.setTimeout(run, delay);
        },
        { threshold: 0.35 },
      );
      io.observe(wrap);
    };

    load().catch(() => {});
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      io?.disconnect();
    };
  }, [name, duration, delay, color, pencilSize]);

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={alt}
      className={`relative ${className}`}
      style={size ? { aspectRatio: `${size.w} / ${size.h}` } : undefined}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {size ? (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          viewBox={`0 0 ${size.w} ${size.h}`}
          aria-hidden="true"
        >
          <g ref={penRef} style={{ opacity: 0, transition: "opacity .35s" }}>
            <polygon points="0,0 13,-4 13,4" fill="#e8c9a0" />
            <polygon points="0,0 4.5,-1.4 4.5,1.4" fill="#3b3536" />
            <rect x="13" y="-4" width="52" height="8" fill="#9f2b35" />
            <rect x="13" y="-4" width="52" height="2.6" fill="#b8434d" />
            <rect x="65" y="-4.3" width="5" height="8.6" fill="#c9c2bf" />
            <rect x="70" y="-4" width="8" height="8" rx="2" fill="#e6a6a6" />
          </g>
        </svg>
      ) : null}
    </div>
  );
}
