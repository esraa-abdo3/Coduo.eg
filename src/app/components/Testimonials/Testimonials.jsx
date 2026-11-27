"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

/**
 * TODO: Replace with real client quotes.
 * Keep the same shape: quote, name, role, initials.
 */
const testimonials = [
  {
    quote:
      "Client Name — replace this with the real testimonial quote about working together on the project.",
    name: "Client Name",
    role: "Role, Company",
    initials: "CN",
  },
  {
    quote:
      "Client Name — replace this with the real testimonial quote about working together on the project.",
    name: "Client Name",
    role: "Role, Company",
    initials: "CN",
  },
];

export default function Testimonials() {
    const containerRef =useRef(null);
  return (
    <section
      id="testimonials"
    
      ref={containerRef}
      className="relative py-24 bg-[#efebe2] border-t border-gray-light/30"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-9 md:px-[72px]">
        {/* Section Header */}
        <div className="flex items-end justify-between border-b border-gray-light/30 pb-6 mb-16">
          <h2 className="font-display font-black uppercase text-[clamp(24px,5vw,48px)] text-ink">
            Kind{" "}
            <span className="italic font-normal instrument-serif text-rose normal-case">
              Words
            </span>
          </h2>
          <span className="text-[clamp(11px,1.2vw,14px)] text-gray uppercase tracking-widest font-semibold pb-1">
            ( References available )
          </span>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14 max-w-[1100px] mx-auto">
          {testimonials.map((t, index) => {
            const fromLeft = index % 2 === 0;
            return (
              <motion.div
                key={t.name + index}
                initial={{
                  opacity: 0,
                  x: fromLeft ? -60 : 60,
                  rotate: fromLeft ? -4 : 4,
                  scale: 0.92,
                }}
                whileInView={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  type: "spring",
                  stiffness: 90,
                  damping: 14,
                  delay: index * 0.15,
                }}
                className="pt-8 border-t border-ink/70"
              >
                <span className="block instrument-serif italic text-rose text-[48px] leading-none">
                  &ldquo;
                </span>

                <p className="mt-2 text-[16px] sm:text-[17px] leading-[1.7] text-gray">
                  {t.quote}
                </p>

                <div className="mt-8 flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-cream text-[13px] font-bold uppercase">
                    {t.initials}
                  </span>
                  <div>
                    <div className="text-[15px] font-bold text-ink">
                      {t.name}
                    </div>
                    <div className="text-[13px] text-gray">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
