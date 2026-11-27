"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import MorphInfinity from "../MorphInfinity/MorphInfinity";
import "./LetsTalk.css";

const LINK = "https://www.instagram.com/coduo.eg/"; // where the button goes (change to #contact / mailto: if you prefer)
const ease = [0.22, 1, 0.36, 1];
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 34 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 0.9, delay, ease },
});



// Fluid background: a tiny canvas shader (192x108) drawn every frame, then stretched and smoothed by the browser.
// Colour blobs ride long curved paths and the space they live in is warped by moving sine waves, so edges flow and merge like liquid.
const BLOBS = [
  // [r, g, b, strength, size, ax, ay, fx, fy, phase, homeX, homeY]  home = where each glow roams around, spread over the whole section
  [236, 236, 232, 0.95, 0.30, 0.16, 0.20, 0.11, 0.16, 0.0, 0.18, 0.25],
  [150, 108,  66, 0.85, 0.30, 0.18, 0.22, 0.14, 0.09, 2.1, 0.50, 0.55],
  [176, 176, 170, 0.85, 0.32, 0.16, 0.20, 0.09, 0.13, 4.2, 0.84, 0.30],
  [214, 196, 168, 0.55, 0.26, 0.20, 0.18, 0.17, 0.12, 5.6, 0.70, 0.85],
  [200, 200, 196, 0.70, 0.28, 0.18, 0.20, 0.12, 0.10, 1.2, 0.12, 0.85],
  [128,  92,  58, 0.65, 0.26, 0.20, 0.18, 0.10, 0.15, 3.3, 0.40, 0.08],
];
const BASE = [18, 18, 18];
function Fluid() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const W = 192, H = 108;
    cv.width = W; cv.height = H;
    const img = ctx.createImageData(W, H);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visible = true, t0 = performance.now();
    const draw = (now) => {
      const t = (now - t0) / 1000 * 0.55;
      const d = img.data;
      const cx = BLOBS.map((b, i) => [
        b[10] + b[5] * Math.sin(t * b[7] * 6.283 + b[9]) + 0.07 * Math.sin(t * 0.37 + i),
        b[11] + b[6] * Math.cos(t * b[8] * 6.283 + b[9] * 1.3) + 0.07 * Math.cos(t * 0.29 + i * 2),
      ]);
      let p = 0;
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          let u = x / W, v = y / H;
          const aspect = W / H;
          // domain warp: the liquid part
          const wu = u + 0.075 * Math.sin(v * 5.0 + t * 0.9) + 0.04 * Math.sin(v * 11.0 - t * 0.6 + u * 3.0);
          const wv = v + 0.09 * Math.sin(u * 4.0 - t * 0.8) + 0.04 * Math.cos(u * 9.0 + t * 0.7 + v * 2.0);
          let r = BASE[0], g = BASE[1], b = BASE[2];
          for (let i = 0; i < BLOBS.length; i++) {
            const B = BLOBS[i];
            const dx = (wu - cx[i][0]) * aspect, dy = (wv - cx[i][1]) * 1.15;
            const k = Math.exp(-(dx * dx + dy * dy) / (B[4] * B[4] * 0.9)) * B[3];
            r += (B[0] - r) * k * 0.7; g += (B[1] - g) * k * 0.7; b += (B[2] - b) * k * 0.7;
          }
          d[p++] = r; d[p++] = g; d[p++] = b; d[p++] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };
    const loop = (now) => { if (visible) draw(now); raf = requestAnimationFrame(loop); };
    draw(performance.now());
    if (!reduce) raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return <canvas ref={ref} className="lets-fluid" aria-hidden />;
}

export default function LetsTalk() {
  const root = useRef(null);

  // pointer parallax: just sets two CSS variables (-1..1), no re-render
  const onPointerMove = (e) => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const onPointerLeave = () => {
    const el = root.current;
    if (!el) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
  };

  return <section ref={root} className="lets-section" id="lets-talk" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
    {/* animated glow background */}
    <div className="lets-bg" aria-hidden>
      <Fluid />
      <span className="lets-grain" />
    </div>

    <div className="lets-inner">
      <h2 className="lets-title">
        <motion.span className="lets-l1" {...rise(0)}>
          Let’s make
          <MorphInfinity className="lets-wave" baseClass="lets-wave-base" />
        </motion.span>
        <motion.em className="lets-l2" {...rise(0.12)}>it matter !</motion.em>
      </h2>

      <motion.p className="lets-sub" {...rise(0.24)}>
        Have a project, a question or just a spark of an idea?<br />We’d love to hear about it.
      </motion.p>

      <motion.a className="lets-btn" href={LINK} target="_blank" rel="noreferrer" {...rise(0.36)}>
        <span>Let’s Talk</span>
        <svg viewBox="0 0 12 12" aria-hidden><path d="M2.5 9.5 9.5 2.5M3.5 2.5h6v6" /></svg>
      </motion.a>
    </div>
  </section>;
}