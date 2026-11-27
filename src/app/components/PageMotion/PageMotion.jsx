"use client";

import { useEffect } from "react";

// Soft reveal for everything below the first screen: it fades and rises a little when it scrolls into view.
// Elements that already animate themselves (framer-motion, sticky scenes) are left alone.
const SELECTOR = [
  ".coduo-section .eyebrow", ".coduo-section h2", ".coduo-section h3", ".coduo-section > .coduo-container > p",
  ".coduo-section .coduo-container > p", ".service-row", ".process-step", ".wv-feature", ".work-controls", ".work-filters",
  ".coduo-contact .contact-inner > *", ".marquee-wrap", ".coduo-marquee",
].join(",");

export default function PageMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vh = window.innerHeight;
    const seen = new Set();
    const items = [];
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      if (el.closest("#home, #lets-talk, .sticky, [style*='opacity'], [style*='transform']")) return;
      if (el.getBoundingClientRect().top < vh * 0.9) return; // already on the first screen
      // nested matches: only animate the outer one
      if (el.parentElement && el.parentElement.closest(".rv")) return;
      const sib = Array.from(el.parentElement ? el.parentElement.children : []).indexOf(el);
      el.style.setProperty("--rv-d", `${Math.min(sib, 4) * 70}ms`);
      el.classList.add("rv");
      items.push(el);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("rv-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
