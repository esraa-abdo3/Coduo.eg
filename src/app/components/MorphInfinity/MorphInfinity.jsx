"use client";

import { useEffect, useRef } from "react";

// One thin continuous line, like the reference video: it starts as a small "~", its right end curls up and round,
// the line keeps travelling until the left loop closes into a full infinity, holds, then snaps back to "~" and repeats.
// It is a single path (coordinates in a 100 x 54 box). The "~" is just the first part of the same path.
const D = "M7 27C7 2 38 2 50 27C62 52 93 52 93 27C93 2 62 2 50 27C38 52 7 52 7 27";

// seconds, measured on the video: ~1.25s to open, ~4.3s holding the infinity, then a quick fold back
const OPEN = 1.25, HOLD = 4.3, FOLD = 0.22, CYCLE = OPEN + HOLD + FOLD;
const U0 = 62; // how much of the line is drawn as "~" (percent of the full path)
const smooth = (x) => x * x * (3 - 2 * x);
const drawn = (t) => {
  const c = t % CYCLE;
  if (c < OPEN) return U0 + (100 - U0) * (0.35 * (c / OPEN) + 0.65 * smooth(c / OPEN));
  if (c < OPEN + HOLD) return 100;
  return 100 - (100 - U0) * smooth((c - OPEN - HOLD) / FOLD);
};

export default function MorphInfinity({ className = "coduo-infinity", viewBox = "0 0 100 54", baseClass = "infinity-base", strokeWidth = 6.6, active = true }) {
  const svg = useRef(null);
  const path = useRef(null);
  const t0 = useRef(0);

  useEffect(() => {
    const set = (u) => {
      if (path.current) path.current.style.strokeDasharray = `${u.toFixed(2)} 200`;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { set(100); return; }
    if (!active) { set(U0); return; }
    t0.current = performance.now();
    let raf = 0, visible = true;
    const loop = (now) => {
      if (visible) set(drawn((now - t0.current) / 1000));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (svg.current) io.observe(svg.current);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [active]);

  return (
    <svg ref={svg} className={className} viewBox={viewBox} fill="none" aria-hidden="true">
      <path ref={path} className={baseClass} d={D} pathLength="100"
        style={{ strokeWidth, strokeDasharray: `${U0} 200`, strokeLinecap: "round", strokeLinejoin: "round", opacity: 1 }} />
    </svg>
  );
}
