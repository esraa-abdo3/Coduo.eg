"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
const services = [
  { id: "web", number: "01", title: "Web design & development", description: "CODUO partners with ambitious businesses to shape clear brands, useful platforms and digital experiences that solve real problems — and create room to grow.", tags: ["Websites", "E-commerce", "UX strategy"], image: "/web-laptop.png", side: "right" },
  { id: "branding", number: "02", title: "Branding & identity", description: "We build distinctive brand identities with thoughtful visual systems, clear direction and details that make your business memorable.", tags: ["Strategy", "Visual identity", "Guidelines"], image: "/branding.png", side: "left" },
  { id: "systems", number: "03", title: "Custom Systems", description: "From powerful dashboards to tailored business platforms, we create tools that simplify workflows and help teams work smarter.", tags: ["Web Apps", "Dashboards", "Business"], image: "/dashboard.png", side: "right" },
  { id: "seo", number: "04", title: "SEO & Analytics", description: "We make your digital presence easier to find and understand through technical SEO, meaningful tracking and actionable insights.", tags: ["SEO", "Tracking", "Insights"], image: "/seo.png", side: "left" },
  { id: "uiux", number: "05", title: "UI / UX Design", description: "We turn complex ideas into intuitive experiences through clear journeys, considered interfaces and purposeful interaction design.", tags: ["Research", "Prototyping", "Insights"], image: "/uiux.png", side: "right" },
];

function Intro() {
  return <div className="section-intro">
    <div><p className="eyebrow"><i>01-</i> SERVICES</p><h2>we provide</h2></div>
    <p className="intro-copy">CODUO partners with ambitious businesses to shape clear brands, useful platforms and digital experiences that solve real problems — and create room to grow.</p>
  </div>;
}

export default function Services() {
  return <section className="coduo-section services-section" id="services">
    <div className="coduo-container"><Intro />
      <div className="service-rows">
        {services.map((s, i) => <motion.article key={s.id} id={s.id} className={`service-row ${s.side === "left" ? "image-left" : ""}`}
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .7, delay: i * .04 }}>
          <div className="service-copy">
            <div className="service-heading"><span className="service-symbol">{["◉","◁","▦","◌","⌁"][i]}</span><h3>{s.title}</h3><span className="service-arrow"><ArrowUpRight size={16} strokeWidth={1.5} /></span></div>
            <p>{s.description}</p>
            <div className="service-tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div>
          </div>
          <div className="service-visual"><img src={s.image} alt={`${s.title} preview`} loading="lazy" /></div>
        </motion.article>)}
      </div>
      <p className="services-manifesto">ONE VISION. MANY WAYS TO MAKE IT REAL.</p>
    </div>
  </section>;
}
