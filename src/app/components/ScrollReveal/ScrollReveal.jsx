"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const INK = "#1f1c1a";

export default function ScrollReveal() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // نعمّم السكرول شوية عشان الحركة تبقى ناعمة
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  // 1) الجملتين يبعدوا عن بعض ويختفوا
  const line1Y = useTransform(p, [0, 0.4], ["0vh", "-55vh"]);
  const line2Y = useTransform(p, [0, 0.4], ["0vh", "55vh"]);
  const linesOpacity = useTransform(p, [0.25, 0.42], [1, 0]);

  // 2) الصورة تظهر من النص وتكبر لحد ما تملا الشاشة
  const imgOpacity = useTransform(p, [0.1, 0.22], [0, 1]);
  const imgClip = useTransform(
    p,
    [0.1, 0.65],
    [
      "inset(36% 36% 36% 36% round 12px)",
      "inset(10% 8% 10% 8% round 16px)",
    ]
  );
  const imgScale = useTransform(p, [0.1, 0.65], [1.35, 1]);

  // 3) كلمة Services تطلع من تحت (ماسك)
  const wordY = useTransform(p, [0.68, 0.88], ["110%", "0%"]);

  return (
    <section ref={ref} className="relative h-[320vh]" >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* الصورة */}
        {/* <motion.div
          className="absolute inset-0"
          style={{ opacity: imgOpacity, clipPath: imgClip, WebkitClipPath: imgClip }}
        >
          <motion.img
            src="/coduo_device_side.png"
            alt=""
            className="h-full w-full object-cover"
            style={{ scale: imgScale }}
          />
        </motion.div> */}
{/* الصورة */}
<motion.div
  className="absolute inset-0"
  style={{ opacity: imgOpacity, clipPath: imgClip, WebkitClipPath: imgClip }}
>
  <picture>
    {/* موبايل + تابلت */}
    <source
      media="(max-width: 1023px)"
      srcSet="/coduo_device_mobile.webp"
    />
    {/* ديسكتوب (الافتراضي) */}
    <motion.img
      src="/coduo_device_desktop.webp"
      alt=""
      className="block h-full w-full object-cover"
      style={{ scale: imgScale }}
    />
  </picture>
</motion.div>
        {/* الجملتين */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center text-center font-medium leading-[1.15] tracking-[-0.03em]"
          style={{ opacity: linesOpacity, fontSize: "clamp(32px, 5.5vw, 88px)" }}
        >
          <motion.span style={{ y: line1Y }} className="block">
            Let’s turn your
          </motion.span>
          <motion.span style={{ y: line2Y }} className="block">
            ideas into reality
          </motion.span>
        </motion.div>

        {/* كلمة Services */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span
            className="inline-block overflow-hidden pb-[0.12em] font-medium tracking-[-0.03em] text-white"
            style={{ fontSize: "clamp(40px, 6vw, 96px)" }}
          >
            <motion.span style={{ y: wordY }} className="inline-block">
             Our Services
            </motion.span>
          </span>
        </div>
      </div>
    </section>
  );
}