"use client";

import { motion } from "framer-motion";

const steps = [
  { n: "01", title: "Discover", text: "We listen, ask the right questions and understand what success looks like." },
  { n: "02", title: "Define", text: "We shape the strategy, scope and direction before making begins." },
  { n: "03", title: "Create", text: "We design and build with care, sharing progress and refining together." },
  { n: "04", title: "Grow", text: "We launch, learn from real-world performance and keep making it better." },
];

export default function Journey() {
  return <section className="coduo-section process-section" id="process">
    <div className="coduo-container">
      <div className="process-top"><p className="eyebrow"><i>03-</i> WORK PROCESS</p><p>Good work is a journey</p></div>
      <div className="process-layout">
        <h2>A clear path<br/>to <em>great work.</em></h2>
        <div className="process-steps">{steps.map((s, i) => <motion.article key={s.n} className="process-step" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
          <div><h3>{s.title}<span> —</span></h3><p>{s.text}</p></div><i>{s.n}</i>
        </motion.article>)}</div>
      </div>
    </div>
  </section>;
}
