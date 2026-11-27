"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];
const SPEED = 50; // ثواني للدورة الكاملة، زوديها لو عايزاه أبطأ

/* حطي الصور في /public/reel بالأسماء دي (أو غيري الأسماء) */
const SHOTS = [
  { src: "/reel/eleve.png", alt: "Éléve" },
  { src: "/reel/lily.png", alt: "Lily of the Desert" },
  { src: "/reel/skincare.png", alt: "Skincare" },
  { src: "/reel/heya.png", alt: "Heya" },
  { src: "/reel/depot.png", alt: "Depot" },
  { src: "/reel/cozy.png", alt: "Cozy" },
  { src: "/reel/tilal.png", alt: "Tilal Al Qimam" },
  {src: "/reel/bazaarna.png", alt: "Éléve" },
];

export default function Showreel() {
  const [paused, setPaused] = useState(false);
  const loop = [...SHOTS, ...SHOTS]; // مضاعفة عشان اللفة تبقى متصلة

  return (
    <section id="showreel" className="relative overflow-hidden pb-16 lg:pb-16" >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1, ease: EASE }}
        onHoverStart={() => setPaused(true)}
        onHoverEnd={() => setPaused(false)}
      >
        <div
          className="flex w-max"
          style={{
            animation: `reel ${SPEED}s linear infinite`,
            animationPlayState: paused ? "paused" : "running",
          }}
        >
      

{loop.map((s, i) => (

    <div className="h-[220px]  mx-4  sm:h-[250px] md:h-[280px] lg:h-[300px] w-full">
      <img
        src={s.src}
        alt={s.alt}
        width={1080}
        height={1350}
        loading="lazy"
        draggable={false}
        className="block h-full w-full object-contain rounded-xl"
      />
    </div>

))}

        </div>
      </motion.div>

      <style jsx global>{`
        @keyframes reel {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="reel"] { animation: none !important; }
        }
      `}</style>
    </section>
  );
}