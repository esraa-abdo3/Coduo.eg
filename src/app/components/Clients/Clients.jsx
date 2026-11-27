"use client";

import { motion } from "framer-motion";

const INK = "#1f1c1a";
const EASE = [0.16, 1, 0.3, 1];

/* ---- clients: put your real logos in /public and add  src: "/clients/name.svg"  ----
   (without src, a simple placeholder logo is drawn) */
const CLIENTS = [
  { name: "Your Logo", src: null },
  { name: "Your Logo", src: null },
  { name: "Your Logo", src: null },
];

/* ---- statement text: edit freely ---- */
const BEFORE =
  "Transforming your ideas into impactful digital experiences by delivering top-tier web";
const AFTER =
  "development, custom systems and brand identities that people remember.";

/* small placeholder marks so the row looks real until you add logos */
function Mark({ i }) {
  const p = { viewBox: "0 0 24 24", className: "h-6 w-6", fill: "currentColor", "aria-hidden": true };
  const shapes = [
    <svg key="a" {...p}><path d="M12 2 22 12 12 22 2 12 12 2Zm0 6-4 4 4 4 4-4-4-4Z" fillRule="evenodd" /></svg>,
    <svg key="b" {...p}><path d="M4 3h16v10a8 8 0 0 1-16 0V3Zm8 4-3 3 3 3 3-3-3-3Z" fillRule="evenodd" /></svg>,
    <svg key="c" {...p}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="5" fill="#f6ece2" /></svg>,
    <svg key="d" {...p}><path d="M12 2 22 20H2L12 2Zm0 7-4.5 8h9L12 9Z" fillRule="evenodd" /></svg>,
    <svg key="e" {...p}><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="13" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="8" rx="4" /></svg>,
  ];
  return shapes[i % shapes.length];
}

function Logo({ c, i }) {
  if (c.src)
    return <img src={c.src} alt={c.name} className="h-7 w-auto max-w-[150px] object-contain opacity-80" />;
  const weights = ["font-black tracking-tight", "font-bold", "font-extrabold uppercase tracking-wide", "font-semibold italic", "font-black uppercase"];
  return (
    <span className="flex items-center gap-2.5" style={{ color: INK }}>
      <Mark i={i} />
      <span className={`text-[22px] leading-none ${weights[i % weights.length]}`}>{c.name}</span>
    </span>
  );
}

export default function Clients() {
  const before = BEFORE.split(" ");
  const after = AFTER.split(" ");

  const Word = ({ w, i }) => (
    <span className="mr-[0.26em] inline-block overflow-hidden align-bottom pb-[0.1em]">
      <motion.span
        className="inline-block"
        variants={{
          hidden: { y: "110%" },
          show: { y: 0, transition: { duration: 0.8, delay: i * 0.035, ease: EASE } },
        }}
      >
        {w}
      </motion.span>
    </span>
  );

  return (
    <section id="clients" className="relative overflow-hidden" style={{ color: INK }}>
      <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-10 sm:px-9 md:px-[60px] lg:pb-24 lg:pt-12">
        {/* ===== Selected clients row ===== */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-6">
          <motion.span
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
            className="shrink-0 text-[15px]"
            style={{ color: "rgba(31,28,26,0.55)" }}
          >
            Selected clients
          </motion.span>

          {/* dashed line draws itself */}
          <motion.span
            aria-hidden
            className="hidden h-px flex-1 origin-left lg:block"
            style={{ backgroundImage: "repeating-linear-gradient(to right, rgba(31,28,26,0.35) 0 5px, transparent 5px 10px)" }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
          />

          {/* logos: static, spread evenly (like the design) */}
          <div className="flex w-full flex-wrap items-center justify-between gap-x-10 gap-y-4 lg:w-[52%] lg:shrink-0 lg:flex-nowrap">
            {CLIENTS.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.12, ease: EASE }}
              >
                <Logo c={c} i={i} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* ===== big statement ===== */}
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-14 max-w-[1150px] font-medium leading-[1.14] tracking-[-0.03em] lg:mt-20"
          style={{ fontSize: "clamp(30px, 3.7vw, 62px)" }}
        >
          {before.map((w, i) => (
            <Word key={`b${i}`} w={w} i={i} />
          ))}

          {/* inline "Contact us" button */}
          <motion.a
            href="#contact"
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              show: { opacity: 1, scale: 1, transition: { duration: 0.7, delay: before.length * 0.035 + 0.1, ease: EASE } },
            }}
            className="group mx-[0.3em] inline-flex items-center gap-3 align-middle text-[15px] font-normal tracking-normal sm:gap-4 sm:text-[17px]"
            style={{ color: INK }}
          >
            Contact us
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f1c1a] text-white transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12">
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </motion.a>

          {after.map((w, i) => (
            <Word key={`a${i}`} w={w} i={i + before.length + 3} />
          ))}
        </motion.h2>
      </div>
    </section>
  );
}