"use client";

import { motion } from "framer-motion";

const INK = "#2a2622";
const EASE = [0.16, 1, 0.3, 1];
const FONT = "'Outfit', 'Urbanist', 'Poppins', system-ui, sans-serif";

/* ---- edit the text here ---- */
const HEADING = "About";
const STATEMENT =
  "Coduo is a place where ideas turn into powerful digital products that help brands stand out and grow online.";
const PARAGRAPH =
  "If you want to stand out online, you need more than just a website, you need a digital product built around your goals. At Coduo we design and develop custom websites, dashboards, analytics tools and AI-powered systems that are fast, scalable and pixel-perfect. We work side by side with startups and growing businesses, from the first idea to launch and beyond. Whether you are starting from scratch or upgrading an existing product, you will find a team here ready to build it with you.";

export default function About() {
  const letters = HEADING.toUpperCase().split("");
  const words = PARAGRAPH.split(" ");

  return (
    <section id="about" className="relative overflow-hidden border-y" style={{ background: "#f4ebe0", color: INK, borderColor: "rgba(42,38,34,0.15)" }}>
      {/* font (loads Outfit from Google Fonts) */}
      <style>{`@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500&display=swap");`}</style>

      <div className="mx-auto max-w-[1400px] px-5 pb-20 pt-16 sm:px-9 md:px-[72px] lg:pb-32 lg:pt-24">
        {/* big heading: letters slide up one by one */}
        <motion.h2
          aria-label={HEADING}
          className="flex font-light uppercase leading-none"
          style={{ fontFamily: FONT, fontSize: "clamp(48px, 7.5vw, 112px)", letterSpacing: "0.01em" }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {letters.map((l, i) => (
            <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em]">
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { y: "110%" },
                  show: { y: 0, transition: { duration: 0.9, delay: i * 0.07, ease: EASE } },
                }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        {/* thin line that draws itself */}
        <motion.div
          aria-hidden
          className="mt-6 h-px w-full origin-left lg:mt-10"
          style={{ background: "rgba(42,38,34,0.18)" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
        />

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-2 lg:gap-16">
          {/* left: bold statement */}
          <motion.p
            initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            className="max-w-[440px] text-[15px] font-medium leading-[1.5] sm:text-[17px]"
            style={{ fontFamily: FONT }}
          >
            {STATEMENT}
          </motion.p>

          {/* right: paragraph, words fade in one after another */}
          <p
            className="max-w-[620px] text-[13px] font-light leading-[1.75] sm:text-[14.5px] lg:justify-self-end"
            style={{ fontFamily: FONT, color: "rgba(42,38,34,0.8)" }}
          >
            {words.map((w, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.35 + i * 0.018, ease: "easeOut" }}
              >
                {w}&nbsp;
              </motion.span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}