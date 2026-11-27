"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Contact from "../Contact/Contact";

export default function RevealShell({ children }) {
  const contentRef = useRef(null);

  // Tracks the last screen-height of scrolling through the content wrapper:
  // 0 = its bottom edge is still at the bottom of the viewport (Contact fully hidden)
  // 1 = its bottom edge has scrolled up to the top of the viewport (Contact fully revealed)
  const { scrollYProgress } = useScroll({
    target: contentRef,
    offset: ["end end", "end start"],
  });

  return (
    <div className="relative">
      <Contact progress={scrollYProgress} />

      <div
        ref={contentRef}
        className="relative z-10 bg-[#efebe2] rounded-b-[40px] shadow-[0_40px_80px_rgba(0,0,0,0.25)] mb-[100vh] md:mb-[100dvh]"
      >
        {children}
      </div>
    </div>
  );
}