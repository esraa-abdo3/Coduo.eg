"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Add/remove entries freely — the grid + lightbox handle any count.
 */
const certificates = [
  {
    title: "Software Development – React Web Developer",
    org: "Digital Egypt Pioneers (DEPI)",
    year: "2024",
    image: "/certificates/depi-react-web-developer.jpg",
  },
  {
    title: "Business English Track",
    org: "Digital Egypt Pioneers (DEPI) — OTO Courses",
    year: "2024",
    image: "/certificates/depi-business-english.jpg",
  },
  {
    title: "Freelancing Basics",
    org: "Mahara-Tech, ITI Platform",
    year: "2024",
    image: "/certificates/freelancing-basics.jpg",
  },
  {
    title: "Getting Started as a Freelancer (Upwork)",
    org: "Mahara-Tech, ITI Platform",
    year: "2026",
    image: "/certificates/freelancing-upwork.jpg",
  },
  {
    title: "Getting Started as a Freelancer (Khamsat)",
    org: "Mahara-Tech, ITI Platform",
    year: "2026",
    image: "/certificates/freelancing-khamsat.jpg",
  },
  {
    title: "Getting Started as a Freelancer (Mostaql)",
    org: "Mahara-Tech, ITI Platform",
    year: "2026",
    image: "/certificates/freelancing-mostaql.jpg",
  },
];

const DownloadIcon = () => (
  <svg
    className="h-4 w-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M12 3v12m0 0 4-4m-4 4-4-4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CloseIcon = () => (
  <svg
    className="h-5 w-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowIcon = ({ flip }) => (
  <svg
    className={`h-5 w-5 ${flip ? "rotate-180" : ""}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Certificates() {
  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null;

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(
    () => setActiveIndex((i) => (i - 1 + certificates.length) % certificates.length),
    []
  );
  const next = useCallback(
    () => setActiveIndex((i) => (i + 1) % certificates.length),
    []
  );

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, prev, next]);

  const active = isOpen ? certificates[activeIndex] : null;

  return (
    <section
      id="certificates"
      className="relative py-24 bg-[#efebe2] border-t border-gray-light/30"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-9 md:px-[72px]">
        {/* Section Header */}
        <div className="flex items-end justify-between border-b border-gray-light/30 pb-6 mb-16">
          <h2 className="font-display font-black uppercase text-[clamp(24px,5vw,48px)] text-ink">
            My{" "}
            <span className="italic font-normal instrument-serif text-rose normal-case">
              Certificates
            </span>
          </h2>
          <span className="text-[clamp(11px,1.2vw,14px)] text-gray uppercase tracking-widest font-semibold pb-1">
            ( Licenses & Courses )
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {certificates.map((cert, index) => (
            <motion.button
              key={cert.title + index}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className="group relative text-left rounded-2xl border border-gray-light/30 bg-cream/60 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-rose"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink/5">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-ink/0 group-hover:bg-ink/40 transition-colors duration-300">
                  <span className="rounded-full bg-cream px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    View
                  </span>
                </div>
              </div>
              <div className="px-4 py-3">
                <div className="text-[13.5px] font-bold text-ink leading-snug truncate">
                  {cert.title}
                </div>
                <div className="mt-0.5 flex items-center justify-between gap-2">
                  <span className="text-[12px] text-gray truncate">{cert.org}</span>
                  <span className="shrink-0 text-[10.5px] uppercase tracking-[0.15em] text-gray-light font-bold">
                    {cert.year}
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/85 px-4 py-10"
            onClick={close}
          >
            {/* Close */}
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-5 right-5 sm:top-8 sm:right-8 flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20 transition-colors"
            >
              <CloseIcon />
            </button>

            {/* Prev / Next */}
            {certificates.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  aria-label="Previous certificate"
                  className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20 transition-colors"
                >
                  <ArrowIcon flip />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  aria-label="Next certificate"
                  className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20 transition-colors"
                >
                  <ArrowIcon />
                </button>
              </>
            )}

            <motion.div
              key={active.image}
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[880px]"
            >
              <div className="overflow-hidden rounded-2xl border border-cream/10 bg-ink/40 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <img
                  src={active.image}
                  alt={active.title}
                  className="max-h-[75vh] w-full object-contain bg-ink"
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <div className="text-[17px] font-bold text-cream">
                    {active.title}
                  </div>
                  <div className="mt-0.5 text-[13.5px] text-cream/60">
                    {active.org} — {active.year}
                  </div>
                </div>

                <a
                  href={active.image}
                  download
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-rose px-5 py-2.5 text-[13px] font-semibold text-cream hover:opacity-90 transition-opacity"
                >
                  <DownloadIcon />
                  Download
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
