// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";

// const projects = [
//   { name: "Cozy website", type: "Websites", image: "/cozy.png" },
//   { name: "Bazaarna", type: "Websites", image: "/bazaarna.png" },
//   { name: "HEYA", type: "Websites", image: "/heya.png" },
//   { name: "Éléve", type: "Websites", image: "/eleve.png" },
//   { name: "Depot", type: "Websites", image: "/depot.png" },
//   { name: "Lily of the Desert", type: "Branding", image: "/lily.png" },
// ];
// const filters = ["All", "Websites", "Dashboards", "Branding"];

// // look of the cover-flow, measured from the reference (card width = 1):
// // x = slide in card widths, y = drop in card heights, scale = size, dim = brightness
// const STEPS = [
//   { x: 0,   y: 0,    scale: 1,   dim: 1 },
//   { x: .64, y: .055, scale: .86, dim: .9 },
//   { x: .75, y: .065, scale: .8,  dim: .8 },
//   { x: .85, y: .07,  scale: .74, dim: .7 },
// ];
// const lerp = (a, b, t) => a + (b - a) * t;
// function stepAt(abs) {
//   const last = STEPS.length - 1;
//   const lo = Math.min(Math.floor(abs), last);
//   const hi = Math.min(lo + 1, last);
//   const t = Math.min(abs - lo, 1);
//   return { x: lerp(STEPS[lo].x, STEPS[hi].x, t), y: lerp(STEPS[lo].y, STEPS[hi].y, t), scale: lerp(STEPS[lo].scale, STEPS[hi].scale, t), dim: lerp(STEPS[lo].dim, STEPS[hi].dim, t) };
// }

// export default function Works() {
//   const [filter, setFilter] = useState("All");
//   const [active, setActive] = useState(0);
//   const [drag, setDrag] = useState(0);          // live drag distance, in "cards"
//   const [dragging, setDragging] = useState(false);
//   const [entered, setEntered] = useState(false);   // cards fanned out of the stack yet?
//   const [intro, setIntro] = useState(true);        // true only while the entrance animation plays
//   const stripRef = useRef(null);
//   const start = useRef({ x: 0, moved: false });
//   const wheel = useRef({ acc: 0, lock: false });

//   const visible = useMemo(() => filter === "All" ? projects : projects.filter(p => p.type === filter), [filter]);
//   const n = visible.length;
//   const current = Math.min(active, n - 1);
//   const mod = (v) => ((v % n) + n) % n;

//   const playIntro = () => {
//     setIntro(true); setEntered(false);
//     requestAnimationFrame(() => requestAnimationFrame(() => setEntered(true)));
//   };
//   const changeFilter = (value) => { setFilter(value); setActive(0); setDrag(0); playIntro(); };
//   const go = (dir) => setActive(v => mod(Math.min(v, n - 1) + dir));

//   // ---- normal scrolling: mouse drag / touch swipe / trackpad swipe / shift+wheel ----
//   const cardWidth = () => stripRef.current?.querySelector(".project-card")?.offsetWidth || 300;

//   const onPointerDown = (e) => {
//     if (e.pointerType === "mouse" && e.button !== 0) return;
//     start.current = { x: e.clientX, moved: false };
//     setDragging(true);
//     e.currentTarget.setPointerCapture?.(e.pointerId);
//   };
//   const onPointerMove = (e) => {
//     if (!dragging) return;
//     const dx = e.clientX - start.current.x;
//     if (Math.abs(dx) > 5) start.current.moved = true;
//     setDrag(dx / (cardWidth() * .6));
//   };
//   const endDrag = () => {
//     if (!dragging) return;
//     setDragging(false);
//     setActive(mod(Math.round(current - drag)));
//     setDrag(0);
//   };

//   // play the entrance once, when the strip scrolls into view
//   useEffect(() => {
//     const el = stripRef.current;
//     if (!el) return;
//     if (typeof IntersectionObserver === "undefined") { setEntered(true); return; }
//     const io = new IntersectionObserver(([entry]) => {
//       if (entry.isIntersecting) { setEntered(true); io.disconnect(); }
//     }, { threshold: 0.3 });
//     io.observe(el);
//     return () => io.disconnect();
//   }, []);

//   // once the cards have landed, drop the stagger delay so dragging / arrows feel instant
//   useEffect(() => {
//     if (!entered) return;
//     const t = setTimeout(() => setIntro(false), 1600);
//     return () => clearTimeout(t);
//   }, [entered, filter]);

//   useEffect(() => {
//     const el = stripRef.current;
//     if (!el) return;
//     const onWheel = (e) => {
//       if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;   // vertical scroll keeps scrolling the page
//       e.preventDefault();
//       const w = wheel.current;
//       if (w.lock) return;
//       w.acc += e.deltaX;
//       if (Math.abs(w.acc) > 40) {
//         go(w.acc > 0 ? 1 : -1);
//         w.acc = 0; w.lock = true;
//         setTimeout(() => { w.lock = false; }, 420);
//       }
//     };
//     el.addEventListener("wheel", onWheel, { passive: false });
//     return () => el.removeEventListener("wheel", onWheel);
//   });

//   const onKeyDown = (e) => {
//     if (e.key === "ArrowRight") go(1);
//     if (e.key === "ArrowLeft") go(-1);
//   };

//   const pos = current - drag;

//   return <section className="coduo-section works-section" id="works">
//     <div className="coduo-container">
//       <div className="section-intro works-intro">
//         <div><p className="eyebrow"><i>02-</i> SELECTED WORK</p><h2>Proof is in the making</h2></div>
//         <p className="intro-copy">CODUO partners with ambitious businesses to shape clear brands, useful platforms and digital experiences that solve real problems — and create room to grow.</p>
//       </div>
//       <div className="work-filters" role="tablist" aria-label="Filter projects">
//         {filters.map(f => <button key={f} type="button" role="tab" aria-selected={filter === f} className={filter === f ? "active" : ""} onClick={() => changeFilter(f)}>{f}</button>)}
//       </div>
//     </div>

//     <div ref={stripRef} className={`featured-project ${dragging ? "is-dragging" : ""} ${intro ? "is-intro" : ""}`} tabIndex={0} onKeyDown={onKeyDown}
//       onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag}>
//       {visible.map((p, i) => {
//         let off = mod(i - pos);                    // distance from the centre, wraps around
//         if (off > n / 2) off -= n;
//         const abs = Math.abs(off);
//         const step = stepAt(abs);
//         const sign = off < 0 ? -1 : 1;
//         const isActive = abs < .5;

//         // resting pose (fanned out) vs. stacked pose (tucked behind the centre card)
//         const fanned = `translate(${sign * step.x * 100}%, ${step.y * 100}%) scale(${step.scale})`;
//         const stacked = isActive
//           ? `translate(0%, 8%) scale(.94)`
//           : `translate(0%, ${step.y * 100}%) scale(${step.scale - .05})`;
//         const show = entered;
//         return <div key={`${filter}-${p.name}`} className={`project-card ${isActive ? "is-active" : ""}`}
//           style={{
//             transform: show ? fanned : stacked,
//             zIndex: 20 - Math.round(abs * 2),
//             opacity: show ? Math.max(0, Math.min(1, 4 - abs)) : 0,
//             transitionDelay: intro ? `${.12 + abs * .14}s` : "0s",
//             pointerEvents: abs > 3.5 ? "none" : "auto",
//             "--dim": step.dim,
//           }}
//           onClick={() => { if (!start.current.moved && !isActive) setActive(i); }}
//           aria-label={`${p.name} — ${p.type}`}>
//           <img className="project-image" src={p.image} alt={isActive ? `${p.name} website preview` : ""} draggable={false} />
//           <div className="project-shade" />
//           <div className="project-caption"><span>{p.name}</span><span className="project-arrow" aria-hidden>↗</span></div>
//         </div>;
//       })}
//     </div>

//     <div className="coduo-container">
//       <div className="work-controls">
//         <button aria-label="Previous project" onClick={() => go(-1)}>‹</button>
//         <div className="work-dots">{visible.map((p, i) => <button key={p.name} aria-label={`Show ${p.name}`} aria-current={current === i} className={current === i ? "active" : ""} onClick={() => setActive(i)} />)}</div>
//         <button aria-label="Next project" onClick={() => go(1)}>›</button>
//       </div>
//     </div>
//   </section>;
// }
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const projects = [
  { name: "Cozy website", type: "Websites", image: "/cozy.png" },
  { name: "Bazaarna", type: "Websites", image: "/bazaarna.png" },
  { name: "HEYA", type: "Websites", image: "/heya.png" },
  { name: "Éléve", type: "Websites", image: "/eleve.png" },
  { name: "Depot", type: "Websites", image: "/depot.png" },
  { name: "Lily of the Desert", type: "Branding", image: "/lily.png" },
];
const filters = ["All", "Websites", "Dashboards", "Branding"];

// look of the cover-flow, measured from the reference (card width = 1):
// x = slide in card widths, y = drop in card heights, scale = size, dim = brightness
const STEPS = [
  { x: 0,   y: 0,    scale: 1,   dim: 1 },
  { x: .64, y: .055, scale: .86, dim: .9 },
  { x: .75, y: .065, scale: .8,  dim: .8 },
  { x: .85, y: .07,  scale: .74, dim: .7 },
];
const lerp = (a, b, t) => a + (b - a) * t;
function stepAt(abs) {
  const last = STEPS.length - 1;
  const lo = Math.min(Math.floor(abs), last);
  const hi = Math.min(lo + 1, last);
  const t = Math.min(abs - lo, 1);
  return { x: lerp(STEPS[lo].x, STEPS[hi].x, t), y: lerp(STEPS[lo].y, STEPS[hi].y, t), scale: lerp(STEPS[lo].scale, STEPS[hi].scale, t), dim: lerp(STEPS[lo].dim, STEPS[hi].dim, t) };
}

export default function Works() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState(0);          // live drag distance, in "cards"
  const [dragging, setDragging] = useState(false);
  const [entered, setEntered] = useState(false);   // cards fanned out of the stack yet?
  const [intro, setIntro] = useState(true);        // true only while the entrance animation plays
  const stripRef = useRef(null);
  const start = useRef({ x: 0, moved: false });
  const wheel = useRef({ acc: 0, lock: false });

  const visible = useMemo(() => filter === "All" ? projects : projects.filter(p => p.type === filter), [filter]);
  const n = visible.length;
  const current = Math.min(active, n - 1);
  const mod = (v) => ((v % n) + n) % n;

  const playIntro = () => {
    setIntro(true); setEntered(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setEntered(true)));
  };
  const changeFilter = (value) => { setFilter(value); setActive(0); setDrag(0); playIntro(); };
  const go = (dir) => setActive(v => mod(Math.min(v, n - 1) + dir));

  // ---- normal scrolling: mouse drag / touch swipe / trackpad swipe / shift+wheel ----
  const cardWidth = () => stripRef.current?.querySelector(".project-card")?.offsetWidth || 300;

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    start.current = { x: e.clientX, moved: false };
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - start.current.x;
    if (Math.abs(dx) > 5) start.current.moved = true;
    setDrag(dx / (cardWidth() * .6));
  };
  const endDrag = () => {
    if (!dragging) return;
    setDragging(false);
    setActive(mod(Math.round(current - drag)));
    setDrag(0);
  };

  // play the entrance once, when the strip scrolls into view
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setEntered(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setEntered(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // once the cards have landed, drop the stagger delay so dragging / arrows feel instant
  useEffect(() => {
    if (!entered) return;
    const t = setTimeout(() => setIntro(false), 1600);
    return () => clearTimeout(t);
  }, [entered, filter]);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;   // vertical scroll keeps scrolling the page
      e.preventDefault();
      const w = wheel.current;
      if (w.lock) return;
      w.acc += e.deltaX;
      if (Math.abs(w.acc) > 40) {
        go(w.acc > 0 ? 1 : -1);
        w.acc = 0; w.lock = true;
        setTimeout(() => { w.lock = false; }, 420);
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  });

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  // a card that is no longer the centre one goes back to the top of its image
  useEffect(() => {
    stripRef.current?.querySelectorAll(".project-card:not(.is-active) .project-scroll").forEach(el => { el.scrollTop = 0; });
  }, [current, filter]);

  const pos = current - drag;

  return <section className="coduo-section works-section" id="works">
    <div className="coduo-container">
      <div className="section-intro works-intro">
        <div><p className="eyebrow"><i>02-</i> SELECTED WORK</p><h2>Proof is in the making</h2></div>
        <p className="intro-copy">CODUO partners with ambitious businesses to shape clear brands, useful platforms and digital experiences that solve real problems — and create room to grow.</p>
      </div>
      <div className="work-filters" role="tablist" aria-label="Filter projects">
        {filters.map(f => <button key={f} type="button" role="tab" aria-selected={filter === f} className={filter === f ? "active" : ""} onClick={() => changeFilter(f)}>{f}</button>)}
      </div>
    </div>

    <div ref={stripRef} className={`featured-project ${dragging ? "is-dragging" : ""} ${intro ? "is-intro" : ""}`} tabIndex={0} onKeyDown={onKeyDown}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag}>
      {visible.map((p, i) => {
        let off = mod(i - pos);                    // distance from the centre, wraps around
        if (off > n / 2) off -= n;
        const abs = Math.abs(off);
        const step = stepAt(abs);
        const sign = off < 0 ? -1 : 1;
        const isActive = abs < .5;

        // resting pose (fanned out) vs. stacked pose (tucked behind the centre card)
        const fanned = `translate(${sign * step.x * 100}%, ${step.y * 100}%) scale(${step.scale})`;
        const stacked = isActive
          ? `translate(0%, 8%) scale(.94)`
          : `translate(0%, ${step.y * 100}%) scale(${step.scale - .05})`;
        const show = entered;
        return <div key={`${filter}-${p.name}`} className={`project-card ${isActive ? "is-active" : ""}`}
          style={{
            transform: show ? fanned : stacked,
            zIndex: 20 - Math.round(abs * 2),
            opacity: show ? Math.max(0, Math.min(1, 4 - abs)) : 0,
            transitionDelay: intro ? `${.12 + abs * .14}s` : "0s",
            pointerEvents: abs > 3.5 ? "none" : "auto",
            "--dim": step.dim,
          }}
          onClick={() => { if (!start.current.moved && !isActive) setActive(i); }}
          aria-label={`${p.name} — ${p.type}`}>
          <div className="project-scroll"><img className="project-image" src={p.image} alt={isActive ? `${p.name} website preview` : ""} draggable={false} /></div>
          <div className="project-shade" />
          <div className="project-caption"><span>{p.name}</span><span className="project-arrow" aria-hidden>↗</span></div>
        </div>;
      })}
    </div>

    <div className="coduo-container">
      <div className="work-controls">
        <button aria-label="Previous project" onClick={() => go(-1)}>‹</button>
        <div className="work-dots">{visible.map((p, i) => <button key={p.name} aria-label={`Show ${p.name}`} aria-current={current === i} className={current === i ? "active" : ""} onClick={() => setActive(i)} />)}</div>
        <button aria-label="Next project" onClick={() => go(1)}>›</button>
      </div>
    </div>
  </section>;
}