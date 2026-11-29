"use client";

import { useEffect, useRef } from "react";

/** Fired on window when the pencil has finished the slogan arch. */
export const ARCH_DRAWN_EVENT = "arch-slogan:drawn";
/** The slogan arch, in its svg's 340 x 240 viewBox (ArchSlogan). */
export const ARCH_PATH = "M334,60 L122,60 A60,60 0 0 0 122,180 L334,180";
export type ArchDrawnFlag = Window & { __archDrawn?: boolean };

type Pt = { x: number; y: number };

const DESKTOP_QUERY = "(min-width: 900px)";
// The line is drawn down to this far down the viewport: the bottom of the
// screen. While the visitor scrolls up, the eraser works up to a fifth of
// the screen from the bottom.
const PEN_AT = 0.97;
const ERASE_AT = 0.8;
// Spacing of the precomputed samples along the line, in px.
const STEP = 6;
// Room between the text and the frame drawn round it.
const FRAME_PAD = 28;
// The pencil's pace, in px per second, whatever the scrolling: the arch's
// pace for most of the line, quicker over the last stretch and the signature.
const DRAW_SPEED = 500;
const FINISH_SPEED = 800;
const FINISH_STRETCH = 600;
// The arch is an svg drawn at its own scale (viewBox 340 wide); the pencil,
// its line width and its paper grain here are multiplied by that scale so
// they are the very same as the arch's.
const ARCH_VIEWBOX_W = 340;

// Miri's signature, traced from her handwriting (units of the 420 x 660
// photo crop), in writing order: the M, its dot, the f with its loop and
// tail, the last dot. SIG_SCALE sizes it on the page.
const SIG_BOX = { w: 420, h: 660 };
const SIG_SCALE = 0.3;
const SIGNATURE: Pt[][] = [
  [
    [31, 517], [37, 560], [41, 470], [42, 380], [46, 310], [52, 301], [62, 318], [80, 370], [100, 440],
    [113, 495], [121, 511], [128, 495], [135, 430], [139, 350], [141, 342], [146, 380], [152, 430], [158, 475],
  ],
  [[205, 466], [206, 475]],
  [
    [249, 557], [241, 580], [238, 520], [240, 440], [245, 370], [252, 300], [263, 220], [282, 145], [310, 80],
    [340, 38], [362, 28], [376, 45], [383, 110], [378, 200], [362, 290], [335, 380], [300, 450], [262, 505],
    [215, 550], [160, 590], [110, 618], [86, 633], [100, 630], [150, 605], [205, 570], [255, 535], [300, 516],
    [325, 512], [336, 516], [338, 526],
  ],
  [[379, 517], [383, 519]],
].map((stroke) => stroke.map(([x, y]) => ({ x, y })));

// Small deterministic random, so the line keeps its shape between visits.
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A smooth curve through the points: centripetal Catmull-Rom, as cubic
// Béziers. Every turn is rounded and, unlike the plain variant, unevenly
// spaced points can't make it loop or come to a point.
function smooth(pts: Pt[]): string {
  const f = (n: number) => n.toFixed(1);
  const dist = (a: Pt, b: Pt) => Math.sqrt(Math.hypot(b.x - a.x, b.y - a.y));
  let d = `M${f(pts[0].x)},${f(pts[0].y)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p0 = pts[i - 1];
    const p3 = pts[i + 2];
    const d2 = dist(p1, p2);
    let c1: Pt = { x: p1.x + (p2.x - p1.x) / 3, y: p1.y + (p2.y - p1.y) / 3 };
    let c2: Pt = { x: p2.x - (p2.x - p1.x) / 3, y: p2.y - (p2.y - p1.y) / 3 };
    if (p0) {
      const d1 = dist(p0, p1);
      if (d1 > 1e-3) {
        const den = 3 * d1 * (d1 + d2);
        const w = 2 * d1 * d1 + 3 * d1 * d2 + d2 * d2;
        c1 = {
          x: (d1 * d1 * p2.x - d2 * d2 * p0.x + w * p1.x) / den,
          y: (d1 * d1 * p2.y - d2 * d2 * p0.y + w * p1.y) / den,
        };
      }
    }
    if (p3) {
      const d3 = dist(p2, p3);
      if (d3 > 1e-3) {
        const den = 3 * d3 * (d3 + d2);
        const w = 2 * d3 * d3 + 3 * d3 * d2 + d2 * d2;
        c2 = {
          x: (d3 * d3 * p1.x - d2 * d2 * p3.x + w * p2.x) / den,
          y: (d3 * d3 * p1.y - d2 * d2 * p3.y + w * p2.y) / den,
        };
      }
    }
    d += ` C${f(c1.x)},${f(c1.y)} ${f(c2.x)},${f(c2.y)} ${f(p2.x)},${f(p2.y)}`;
  }
  return d;
}

// The route, in coordinates relative to `box`: the slogan arch itself (drawn
// over the arch's own svg, [data-pencil-arch], viewBox 0 0 340 240), then
// from its end (334,180, heading right) heading down, with a gentle wobble, to each
// [data-pencil-frame] and running round it in a soft loop that stays open on
// one side, then on to the signature ([data-pencil-sig]). Returns the main
// line and the signature strokes, or null when the parts aren't there.
// Phones (archOnly) get just the arch.
function buildRoute(
  box: HTMLElement,
  archOnly: boolean,
): { arch: string; main: Pt[]; signature: Pt[][]; scale: number } | null {
  const arch = box.querySelector<SVGSVGElement>("[data-pencil-arch]");
  const sigEl = box.querySelector<HTMLElement>("[data-pencil-sig]");
  if (!arch || !sigEl) return null;
  const R = rng(11);
  const between = (a: number, b: number) => a + R() * (b - a);
  const b0 = box.getBoundingClientRect();
  const rel = (x: number, y: number): Pt => ({ x: x - b0.left, y: y - b0.top });

  const ar = arch.getBoundingClientRect();
  const k = ar.width / ARCH_VIEWBOX_W;
  const o = rel(ar.left, ar.top);
  const X = (x: number) => (o.x + x * k).toFixed(1);
  const Y = (y: number) => (o.y + y * k).toFixed(1);
  // The arch itself, where the arch's own svg has it: the line starts here.
  const archD = `M${X(334)},${Y(60)} L${X(122)},${Y(60)} A${(60 * k).toFixed(1)},${(60 * k).toFixed(1)} 0 0 0 ${X(122)},${Y(180)} L${X(334)},${Y(180)}`;
  if (archOnly) return { arch: archD, main: [], signature: [], scale: k };
  const start = { x: o.x + 334 * k, y: o.y + 180 * k };
  // Out of the arch's end the line carries on a little to the right first.
  const W = box.clientWidth;
  const pts: Pt[] = [start, { x: start.x + between(50, 64), y: start.y + between(1, 3) }];

  // Down to `to` the way a hand doodles it: a short run sideways, a rounded
  // drop, a short run the other way or the same, and so on: always heading
  // down, with small, uneven moves left and right around a centre that
  // drifts towards the target. The last run arrives moving in direction
  // `arrive` (+1 right, -1 left) so the line flows straight on into what
  // comes next. Corners are cut and rounded off.
  const wander = (to: Pt, arrive: number) => {
    const fr = pts[pts.length - 1];
    const span = to.y - fr.y;
    // Steps long enough for every corner to round off properly.
    const m = Math.max(1, Math.round(span / 85));
    const weights = Array.from({ length: m }, () => between(0.75, 1.35));
    const sum = weights.reduce((acc, w) => acc + w, 0);
    // Keep to the column, but never pull the line back from where it is.
    const lo = Math.min(W * 0.1, fr.x);
    const hi = Math.max(W * 0.9, fr.x);
    const corners: Pt[] = [fr];
    let x = fr.x;
    let y = fr.y;
    weights.forEach((w, i) => {
      // The drop, slightly slanted now and then.
      y += (span * w) / sum;
      x += R() < 0.35 ? between(-26, 26) : between(-6, 6);
      x = Math.min(hi, Math.max(lo, x));
      // The last drop lands beside the target, on the side that lets the
      // final run head `arrive`, slanting across if it has to.
      if (i === m - 1 && (Math.sign(to.x - x) !== arrive || Math.abs(to.x - x) < 40)) x = to.x - arrive * 60;
      corners.push({ x, y });
      // The run sideways.
      let nx: number;
      if (i === m - 1) {
        nx = to.x;
      } else {
        const centre = fr.x + (to.x - fr.x) * ((i + 1) / m);
        const reach = R() < 0.3 ? between(110, 200) : between(50, 110);
        nx = centre + (R() < 0.5 ? -1 : 1) * reach * between(0.5, 1);
        // Before the last run, stand on the far side so it heads `arrive`.
        if (i === m - 2) nx = arrive > 0 ? Math.min(nx, to.x - 60) : Math.max(nx, to.x + 60);
        nx = Math.min(hi, Math.max(lo, nx));
      }
      x = nx;
      corners.push({ x, y: y + between(-4, 4) });
    });
    corners[corners.length - 1] = to;
    // Round each corner: replace it by two points a little way along its
    // two sides, so the curve through them turns in a small arc.
    for (let i = 1; i < corners.length; i++) {
      const p = corners[i - 1];
      const v = corners[i];
      const n = corners[i + 1];
      if (!n) {
        pts.push(v);
        break;
      }
      const c = between(20, 26);
      const lp = Math.hypot(p.x - v.x, p.y - v.y);
      const ln = Math.hypot(n.x - v.x, n.y - v.y);
      if (lp < 1 || ln < 1) continue;
      const cp = Math.min(c, lp / 2.2) / lp;
      const cn = Math.min(c, ln / 2.2) / ln;
      pts.push({ x: v.x + (p.x - v.x) * cp, y: v.y + (p.y - v.y) * cp });
      pts.push({ x: v.x + (n.x - v.x) * cn, y: v.y + (n.y - v.y) * cn });
    }
  };

  // A soft, slightly squared loop round the text (a superellipse), entered
  // at the top and left open on one side.
  const frames = [...box.querySelectorAll<HTMLElement>("[data-pencil-frame]")];
  let clockwise = R() < 0.5;
  // Which side the line is on: +1 right, -1 left. It leaves the arch on the
  // right; a clockwise frame lets it out on the left, a counter-clockwise
  // one on the right.
  let side = 1;
  for (const el of frames) {
    const r = el.getBoundingClientRect();
    const tl = rel(r.left, r.top);
    const cx = tl.x + r.width / 2;
    const cy = tl.y + r.height / 2;
    let a = r.width / 2 + FRAME_PAD + between(-6, 10);
    // Even a one-line part gets a real loop round it.
    let b = Math.max(58, r.height / 2 + FRAME_PAD) + between(-4, 8);
    const p = between(2.6, 3.6);
    // The loop must never cross the text. A rounded loop cuts the corners of
    // the block it surrounds, so grow it until each corner of the text, plus
    // a margin, is inside.
    const cornerX = r.width / 2 + 12;
    const cornerY = r.height / 2 + 12;
    const reach = (cornerX / a) ** p + (cornerY / b) ** p;
    if (reach > 1) {
      const grow = reach ** (1 / p);
      a *= grow;
      b *= grow;
    }
    // A clockwise frame is entered on the left of its top, a counter-
    // clockwise one on the right. With little room above the frame, enter
    // on the side the line is already on, so it just goes down instead of
    // having to cut across to the other side.
    if (cy - b - pts[pts.length - 1].y < 220) clockwise = side < 0;
    const wob = between(0, Math.PI * 2);
    const at = (deg: number): Pt => {
      const t = (deg * Math.PI) / 180;
      const c = Math.cos(t);
      const s = Math.sin(t);
      const k = 1 + 0.015 * Math.sin(3 * t + wob);
      return {
        x: cx + a * k * Math.sign(c) * Math.abs(c) ** (2 / p),
        y: cy + b * k * Math.sign(s) * Math.abs(s) ** (2 / p),
      };
    };
    // Clockwise: in at the top moving right, round the right side, out
    // along the bottom to the left. Counter-clockwise is the mirror image.
    const dir = clockwise ? 1 : -1;
    const from = clockwise ? 255 : 285;
    const span = between(214, 226);
    // In from above, round the text, and out with an easy bend down.
    // The line runs level into the frame's top edge.
    const e = at(from);
    wander({ x: e.x - dir * 70, y: e.y - 4 }, dir);
    pts.push(e);
    for (let d = 12; d <= span; d += 12) pts.push(at(from + dir * d));
    const end = pts[pts.length - 1];
    pts.push({ x: end.x - dir * 24, y: end.y + 6 }, { x: end.x - dir * 38, y: end.y + 34 });
    side = clockwise ? -1 : 1;
    clockwise = R() < 0.7 ? !clockwise : clockwise;
  }

  // The signature, centred on its placeholder; the line runs in just short
  // of where the pencil starts the M.
  const sr = sigEl.getBoundingClientRect();
  const so = rel(sr.left, sr.top);
  const ox = so.x + (sr.width - SIG_BOX.w * SIG_SCALE) / 2;
  const oy = so.y + (sr.height - SIG_BOX.h * SIG_SCALE) / 2;
  const signature = SIGNATURE.map((s) => s.map((q) => ({ x: ox + q.x * SIG_SCALE, y: oy + q.y * SIG_SCALE })));
  const m0 = signature[0][0];
  wander({ x: m0.x - 26, y: m0.y - 8 }, 1);
  // Points too close together make the curve kink; keep them apart. And no
  // point may send the line back the way it came: drop any where it would
  // turn by more than 110 degrees.
  // (Measured from the last point kept, so a run of close points thins out
  // instead of vanishing whole and leaving a gap the curve has to jump.)
  let main: Pt[] = [];
  for (const q of pts) {
    const last = main[main.length - 1];
    if (!last || Math.hypot(q.x - last.x, q.y - last.y) > 14) main.push(q);
  }
  for (let changed = true; changed; ) {
    changed = false;
    for (let i = 1; i < main.length - 1; i++) {
      const a = main[i - 1];
      const b = main[i];
      const c = main[i + 1];
      const t1 = Math.atan2(b.y - a.y, b.x - a.x);
      const t2 = Math.atan2(c.y - b.y, c.x - b.x);
      let turn = Math.abs(t2 - t1);
      if (turn > Math.PI) turn = 2 * Math.PI - turn;
      if (turn > (110 * Math.PI) / 180) {
        main = main.filter((_, j) => j !== i);
        changed = true;
        break;
      }
    }
  }
  return { arch: archD, main, signature, scale: k };
}

// Homepage: the gray pencil draws the slogan arch and carries on drawing as
// the visitor scrolls: its line heads down, loops round each part of the
// text and ends in Miri's signature, and scrolling back up rubs it out with
// the eraser. On phones (screen by screen) the pencil draws only the arch.
export default function PencilPath() {
  const svgRef = useRef<SVGSVGElement>(null);
  const filterRef = useRef<SVGFilterElement>(null);
  const lineRef = useRef<SVGGElement>(null);
  const mainRef = useRef<SVGPathElement>(null);
  const ghostRef = useRef<SVGPathElement>(null);
  const sigRef = useRef<SVGGElement>(null);
  const penRef = useRef<SVGGElement>(null);
  const eraserRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const filter = filterRef.current;
    const lineG = lineRef.current;
    const main = mainRef.current;
    const ghost = ghostRef.current;
    const sigG = sigRef.current;
    const pen = penRef.current;
    const eraser = eraserRef.current;
    const box = svg?.parentElement;
    if (!svg || !filter || !lineG || !main || !ghost || !sigG || !pen || !eraser || !box) return;
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const flags = window as ArchDrawnFlag;
    const [warp, , grain] = [...filter.children] as SVGElement[];
    const displace = filter.children[1] as SVGElement;

    let len = 0;
    let strokes: { el: SVGPathElement; len: number }[] = [];
    let sigLen = 0;
    let ymax: number[] = [];
    // Phones: only the arch, and once drawn it stays (no eraser).
    let keep = false;
    // Which way the visitor is scrolling: the eraser reaches higher while
    // they scroll up.
    let goingUp = false;
    let lastY = window.scrollY;
    let cur = 0;
    let k = 1;
    let archLen = Infinity;
    let raf = 0;
    let last = 0;

    const build = () => {
      const route = buildRoute(box, !desktop.matches);
      if (!route) return;
      keep = route.main.length === 0;
      k = route.scale;
      // The arch's pencil, at the arch's scale (see ArchSlogan).
      filter.setAttribute("width", String(box.clientWidth + 400));
      filter.setAttribute("height", String(box.clientHeight + 400));
      warp.setAttribute("baseFrequency", String(0.03 / k));
      displace.setAttribute("scale", String(2.5 * k));
      grain.setAttribute("baseFrequency", String(1.4 / k));
      lineG.setAttribute("stroke-width", String(2.3 * k));
      ghost.setAttribute("stroke-width", String(1.2 * k));
      ghost.setAttribute("transform", `translate(${0.9 * k} ${0.7 * k})`);
      // One line: the arch, then the route on from its end (none on phones).
      const d = route.main.length ? `${route.arch} ${smooth(route.main).replace(/^M[^ ]+/, "")}` : route.arch;
      main.setAttribute("d", d);
      ghost.setAttribute("d", d);
      len = main.getTotalLength();
      // Where the arch ends along the line. On phones the line is the arch
      // alone, so it must not lie past the line's own (measured) end, or a
      // rounding difference could keep the slogan from ever being typed.
      archLen = Math.min(612.5 * k, len - 0.5);
      sigG.replaceChildren();
      strokes = route.signature.map((st) => {
        const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
        el.setAttribute("d", smooth(st));
        sigG.appendChild(el);
        return { el, len: el.getTotalLength() };
      });
      sigLen = strokes.reduce((a, st) => a + st.len, 0);
      ymax = [];
      let m = -Infinity;
      for (let l = 0; l <= len; l += STEP) {
        m = Math.max(m, main.getPointAtLength(l).y);
        ymax.push(m);
      }
      if (reduce) cur = len + sigLen;
      cur = Math.min(cur, len + sigLen);
      paint(0);
      schedule();
    };

    const target = () => {
      if (reduce) return len + sigLen;
      const total = len + sigLen;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) return total;
      const edge = window.innerHeight * (goingUp ? ERASE_AT : PEN_AT) - box.getBoundingClientRect().top;
      let i = 0;
      while (i < ymax.length && ymax[i] < edge) i++;
      const t = i >= ymax.length ? total : Math.min(len, i * STEP);
      return keep ? Math.max(t, cur) : t;
    };

    // Draws everything up to `cur`. Drawing (dir > 0) shows the pencil at
    // the end of the line, rubbing out (dir < 0) shows only an eraser, which
    // trembles a little as it works.
    const paint = (dir: number) => {
      const m = Math.min(cur, len);
      main.style.strokeDasharray = ghost.style.strokeDasharray = String(len);
      main.style.strokeDashoffset = String(len - m);
      ghost.style.strokeDashoffset = String(len - Math.max(0, m - 6));
      let rest = cur - len;
      let tip: DOMPoint | null = m > 0.5 && cur <= len ? main.getPointAtLength(m) : null;
      for (const st of strokes) {
        const drawn = Math.max(0, Math.min(st.len, rest));
        st.el.style.strokeDasharray = String(st.len);
        st.el.style.strokeDashoffset = String(st.len - drawn);
        if (rest > 0 && rest < st.len) tip = st.el.getPointAtLength(drawn);
        rest -= st.len;
      }
      // The slogan is typed once the pencil has been round the arch.
      if (cur >= archLen && !flags.__archDrawn) {
        flags.__archDrawn = true;
        window.dispatchEvent(new Event(ARCH_DRAWN_EVENT));
      }
      if (cur >= len + sigLen - 0.5 && strokes.length) {
        const lastStroke = strokes[strokes.length - 1];
        tip = lastStroke.el.getPointAtLength(lastStroke.len);
      }
      // The pencil is there only while it moves: it fades away when it has
      // caught up with the scrolling (the bottom of the screen) or finished
      // the signature, and comes back as soon as it moves on. While rubbing
      // out it is an eraser instead.
      const show = tip !== null && cur > 0.5 && !reduce && dir !== 0;
      const erasing = show && dir < 0;
      pen.style.opacity = show && !erasing ? "1" : "0";
      eraser.style.opacity = erasing ? "1" : "0";
      if (!show || !tip) return;
      if (!erasing) {
        // Same pose and the same slight hand tremor as the arch's pencil.
        pen.setAttribute(
          "transform",
          `translate(${tip.x} ${tip.y + Math.sin(cur * 0.35) * 0.6 * k}) rotate(-50) scale(${k})`,
        );
      } else {
        const jx = Math.sin(cur * 0.9) * 1.2 * k;
        const jy = Math.cos(cur * 1.3) * 1.2 * k;
        const ja = Math.sin(cur * 0.7) * 6;
        eraser.setAttribute(
          "transform",
          `translate(${tip.x + jx} ${tip.y + jy}) rotate(${-30 + ja}) scale(${k})`,
        );
      }
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      const t = target();
      const delta = t - cur;
      if (Math.abs(delta) < 0.5) {
        cur = t;
        last = 0;
        paint(0);
        return;
      }
      // Steady pace, never a leap: fast scrolling just leaves the pencil
      // a little behind, and it catches up at its own speed.
      // Drawing keeps the pencil's own pace; rubbing out follows the
      // scrolling closely, at whatever speed the visitor scrolls back up.
      const speed = cur >= len - FINISH_STRETCH ? FINISH_SPEED : DRAW_SPEED;
      const step =
        delta < 0
          ? Math.min(-0.5, delta * 0.35)
          : Math.min(delta, speed * dt);
      cur += step;
      paint(Math.sign(step));
      schedule();
    };
    function schedule() {
      if (!raf && len > 0) raf = requestAnimationFrame(frame);
    }

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const rebuild = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(build, 150);
    };
    const ro = new ResizeObserver(rebuild);
    ro.observe(box);
    document.fonts?.ready.then(build);
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== lastY) goingUp = y < lastY;
      lastY = y;
      schedule();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener(ARCH_DRAWN_EVENT, schedule);
    desktop.addEventListener("change", rebuild);
    build();

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(ARCH_DRAWN_EVENT, schedule);
      desktop.removeEventListener("change", rebuild);
    };
  }, []);

  // Same pencil as the arch (ArchSlogan): graphite stroke with paper grain
  // and a faint second line beside it. Sizes are set from the arch's scale.
  return (
    <svg
      ref={svgRef}
      data-pencil-path=""
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter ref={filterRef} id="pencilPathTex" filterUnits="userSpaceOnUse" x="-200" y="-200" width="2000" height="6000">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3" result="w" />
          <feDisplacementMap in="SourceGraphic" in2="w" scale="2.5" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="5" result="g" />
          <feColorMatrix
            in="g"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.9"
            result="ga"
          />
          <feComposite in="d" in2="ga" operator="in" />
        </filter>
      </defs>
      <g ref={lineRef} filter="url(#pencilPathTex)" fill="none" stroke="#4a4546" strokeLinecap="round" strokeLinejoin="round">
        <path ref={ghostRef} opacity="0.35" style={{ strokeDasharray: "100000", strokeDashoffset: "100000" }} />
        <path ref={mainRef} style={{ strokeDasharray: "100000", strokeDashoffset: "100000" }} />
        <g ref={sigRef} />
      </g>
      <g ref={penRef} style={{ opacity: 0, transition: "opacity .3s" }}>
        <polygon points="0,0 13,-4 13,4" fill="#e8c9a0" />
        <polygon points="0,0 4.5,-1.4 4.5,1.4" fill="#3b3536" />
        <rect x="13" y="-4" width="52" height="8" fill="#9f2b35" />
        <rect x="13" y="-4" width="52" height="2.6" fill="#b8434d" />
        <rect x="65" y="-4.3" width="5" height="8.6" fill="#c9c2bf" />
        <rect x="70" y="-4" width="8" height="8" rx="2" fill="#e6a6a6" />
      </g>
      {/* A pink eraser, its rubbing edge centred on the end of the line. */}
      <g ref={eraserRef} style={{ opacity: 0, transition: "opacity .3s" }}>
        <rect x="-9" y="-22" width="18" height="24" rx="3" fill="#e6a6a6" />
        <rect x="-9" y="-22" width="18" height="7" rx="3" fill="#cf8a8f" />
        <rect x="-9" y="-4" width="18" height="6" rx="2.5" fill="#d99599" />
      </g>
    </svg>
  );
}
