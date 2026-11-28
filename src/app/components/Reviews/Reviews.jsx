"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import "./Reviews.css";

// TODO: replace with the real reviews. Same shape: name, role, ar (Arabic quote), en (English quote).
// avatar is optional — without it a round "COZY"-style badge is drawn from `badge`.
const reviews = [
 
  { name: "Heya Brand", role: "Client", badge: "Heya", ar: "", en: "Beautifully designed, well-organized, and truly professional. Everything feels smooth and thoughtfully put together. You absolutely delivered on the trust placed in you. Amazing work! ❤️" },
  { name: "Rootex brand", role: "Client", badge: "Rootex", ar: "حرفيا عملتي ويب سايت وسيلز بيدج وحقيقي أرشحها وبقوة، ولو أنت بتقرا التقييم ده دلوقتي بقولك لك هتدعيلي، ربنا يكرم وتخلص لك مشروعك على خير زي ما أنا بدعي لها، ربنا يبارك لها ويحفظها، تسلم إيديها على الشغل الجميل ده ❤️", en: "" },

  {
    name: "Website Visitor",
    role: "Visitor",
    badge: "USER",
    ar: "الويبسايت رهيب والساوند حسسني بالدفا كده 😂❤️",
    en: "The website is amazing, and the sound gives such a warm, cozy feeling! 😂❤️"
  },
     { name: "Cozy brand", role: "Client", badge: "COZY", ar: "طبعا عجبني كفايا مجهودكم وتعبكم معايا", en: "Every thing is more than perfect" },
  // {
  //   name: "Online Shopper",
  //   role: "Customer",
  //   badge: "USER",
  //   ar: "طلبت بسهولة جدا، المنتجات واضحة وخطوات الأوردر بسيطة وسريعة.",
  //   en: "Shopping was effortless! Finding products and placing my order was quick and straightforward."
  // },
    {
    name: "Online Shopper",
    role: "Customer",
    badge: "USER",
    ar: "بس وعدتوا بتجربة مريحة وفيتوا بوعدكوا فعلاً 🌸💗",
    en: "You promised a comfortable experience, and you truly delivered on that promise 🌸💗"
  },
    {
    name: "Website Visitor",
    role: "Visitor",
    badge: "USER",
    ar: "ماشاءالله الموقع ريحته حلوة 🥰🥰🥰🥰",
    en: "MashaAllah, this site has such a lovely vibe! 🥰🥰🥰🥰"
  },
  {
    name: "Website User",
    role: "User",
    badge: "USER",
    ar: "أكتر حاجة عجبتني إن الموقع سريع وشغال بشكل ممتاز على الموبايل.",
    en: "Loved how fast and responsive the website is. It works perfectly on mobile too!"
  },
  {
    name: "Returning Customer",
    role: "Customer",
    badge: "USER",
    ar: "تجربة استخدام ممتازة، كل حاجة سهلة ومش محتاج وقت عشان أوصل للي بدور عليه.",
    en: "A really smooth experience. Everything is easy to find, and the website feels intuitive and professional."
  },
];

const N = reviews.length;
const START = 3;   // which card is centred on first load (0 = first)
const COPIES = 4;  // the list is rendered 3x and silently re-centred, so the strip never runs out
const list = Array.from({ length: COPIES * N }, (_, k) => ({ r: reviews[k % N], k }));

export default function Reviews() {
  const [active, setActive] = useState(START);
  const strip = useRef(null);
  const raf = useRef(0);
  const settleTimer = useRef(0);
  const touched = useRef(false);
  const drag = useRef({ on: false, moved: false, x: 0, left: 0 });

  // const scrollToIndex = useCallback((i, behavior = "smooth") => {
  //   const el = strip.current;
  //   const card = el && el.children[i];
  //   if (!card) return;
  //   el.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2, behavior });
  // }, []);
  const scrollToIndex = useCallback((i, behavior = "smooth") => {
  const el = strip.current;
  const card = el?.children[i];

  if (!el || !card) return;

  const cardCenter = card.offsetLeft + card.offsetWidth / 2;
  const containerCenter = el.clientWidth / 2;

  el.scrollTo({
    left: cardCenter - containerCenter,
    behavior,
  });
}, []);

  const nearest = useCallback(() => {
    const el = strip.current;
    if (!el) return N + START;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0, bestD = Infinity;
    for (let i = 0; i < el.children.length; i++) {
      const c = el.children[i];
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  }, []);

  // once scrolling stops, if we are in the first/last copy jump (invisibly) by one full copy
  const settle = useCallback(() => {
    const el = strip.current;
    if (!el || drag.current.on || el.children.length < 2 * N) return;
    const setW = el.children[N].offsetLeft - el.children[0].offsetLeft;
    const idx = nearest();
    if (idx < N) el.scrollLeft += setW;
    else if (idx >= 2 * N) el.scrollLeft -= setW;
  }, [nearest]);

  // start with the card centred (middle copy); re-centre once layout / fonts settle, until the person interacts
  useEffect(() => {
    const center = () => { if (!touched.current) scrollToIndex(N + START, "instant"); };
    const onResize = () => scrollToIndex(touched.current ? nearest() : N + START, "instant");
    center();
    const r1 = requestAnimationFrame(center);
    const t = setTimeout(center, 400);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(center);
    window.addEventListener("load", center);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(r1); clearTimeout(t); cancelAnimationFrame(raf.current); clearTimeout(settleTimer.current);
      window.removeEventListener("load", center);
      window.removeEventListener("resize", onResize);
    };
  }, [scrollToIndex, nearest]);

  // reveal: cards fade and rise one after another when the section scrolls into view (no auto-advance)
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setRevealed(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRevealed(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onScroll = () => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => setActive(nearest() % N));
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(settle, 140);
  };

  const go = (dir) => { touched.current = true; scrollToIndex(nearest() + dir); };

  // mouse drag (touch / trackpad / wheel already scroll natively)
  const onPointerDown = (e) => {
    touched.current = true;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { on: true, moved: false, x: e.clientX, left: strip.current.scrollLeft };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.on) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) { d.moved = true; strip.current.classList.add("is-dragging"); }
    if (d.moved) strip.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    if (d.moved) {
      strip.current.classList.remove("is-dragging");
      scrollToIndex(nearest());
      setTimeout(() => { d.moved = false; }, 0);
    }
  };
  const onKeyDown = (e) => {
    touched.current = true;
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  return <section id="Reviews" className={`coduo-section reviews-section ${revealed ? "is-revealed" : ""}`} >
    <div className="coduo-container">
      <div className="reviews-top">
        <p className="eyebrow"><i>04-</i> CLIENTS <i>REVIEWS</i></p>
        <p>Trusted by 30+ founders</p>
      </div>
    </div>

    <motion.div className="reviews-strip" ref={strip} tabIndex={0} onKeyDown={onKeyDown} onScroll={onScroll} onWheel={() => { touched.current = true; }} onTouchStart={() => { touched.current = true; }}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerLeave={endDrag} onPointerCancel={endDrag}
      onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); } }}
      >
      {list.map(({ r, k }) => {
        return <article key={k} className={`review-card ${active === k % N ? "is-active" : ""}`} style={{ "--rd": `${Math.min(Math.abs(k - (N + START)), 3) * 140 + (k < N + START ? 0 : 60)}ms` }}
          aria-hidden={k < N || k >= 2 * N ? true : undefined}
          onClick={() => { touched.current = true; if (nearest() !== k) scrollToIndex(k); }}>
          <header className="review-head">

            <div className="review-who"><strong>{r.name}</strong><span>{r.role}</span></div>
            <div className="review-stars" aria-label="5 out of 5 stars">{"★★★★★"}</div>
          </header>
          <div className="review-quote">
            {r.ar && <p className="review-ar" dir="rtl" lang="ar">{r.ar}</p>}
            {r.en && <p className="review-en">{r.en}</p>}
          </div>
        </article>;
      })}
    </motion.div>

    <div className="coduo-container">
      <div className="work-controls reviews-controls">
        <button aria-label="Previous review" onClick={() => go(-1)}><svg viewBox="0 0 9 14" aria-hidden><path d="M7.5 1 1.5 7l6 6" /></svg></button>
        <div className="work-dots">{reviews.map((r, i) => <button key={i} aria-label={`Show review ${i + 1}`} aria-current={active === i} className={active === i ? "active" : ""} onClick={() => { touched.current = true; const c = nearest(); scrollToIndex(c - (c % N) + i); }} />)}</div>
        <button aria-label="Next review" onClick={() => go(1)}><svg viewBox="0 0 9 14" aria-hidden><path d="m1.5 1 6 6-6 6" /></svg></button>
      </div>
    </div>
  </section>;
}