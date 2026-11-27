

// "use client";

// import { ArrowUpRight, ArrowDown } from "lucide-react";

// const SERVICES = [
//   { number: "01", title: "Web Solutions", id: "services" },
//   { number: "02", title: "Systems & Dashboard", id: "services" },
//   { number: "03", title: "SEO & Analytics", id: "services" },
//   { number: "04", title: "UI UX Design", id: "services" },
//   { number: "05", title: "Branding", id: "services" },
// ];

// function InfinityMark() {
//   return (
//     <svg
//       className="coduo-infinity"
//       viewBox="0 0 92 42"
//       fill="none"
//       aria-hidden="true"
//     >
//       <path
//         className="infinity-base"
//         d="M46 21C35 7 27 3 18 8C7 14 7 29 18 34C28 39 37 30 46 21C55 12 64 3 75 8C86 13 86 29 75 34C64 39 55 30 46 21Z"
//       />
//       <path
//         className="infinity-glow"
//         d="M46 21C35 7 27 3 18 8C7 14 7 29 18 34C28 39 37 30 46 21C55 12 64 3 75 8C86 13 86 29 75 34C64 39 55 30 46 21Z"
//       />
//     </svg>
//   );
// }

// export default function Herosectionn() {
//   const scrollTo = (id) => {
//     const target = document.getElementById(id);
//     if (!target) return;

//     window.scrollTo({
//       top: target.getBoundingClientRect().top + window.scrollY - 78,
//       behavior: "smooth",
//     });
//   };

//   return (
//     <section id="home" className="coduo-hero">
//       <div className="coduo-ambient coduo-ambient-one" />
//       <div className="coduo-ambient coduo-ambient-two" />
//       <div className="coduo-ambient coduo-ambient-three" />

//       <main className="coduo-hero-inner">
//         <div className="coduo-hero-copy">
//           <h1 className="coduo-hero-title">
//             <span className="coduo-title-first">
//               Ideas into <InfinityMark />
//             </span>

//             <span className="coduo-title-second">
//               <em>Digital</em> reality.
//             </span>
//           </h1>

//           <p className="coduo-hero-description">
//             We turn ambitious ideas into thoughtful digital
//             <br className="hidden sm:block" />
//             experiences — built to move your business forward.
//           </p>

//           <div className="coduo-hero-actions">
//             <button
//               type="button"
//               className="coduo-outline-button"
//               onClick={() => scrollTo("contact")}
//             >
//               Start a Project <span aria-hidden>↗</span>
//             </button>

//             <button
//               type="button"
//               className="coduo-solid-button"
//               onClick={() => scrollTo("services")}
//             >
//               Explore services
//             </button>
//           </div>
//         </div>

//         <div className="coduo-service-list" aria-label="Our services">
//           {SERVICES.map((service) => (
//             <button
//               type="button"
//               key={service.number}
//               className="coduo-service-pill"
//               onClick={() => scrollTo(service.id)}
//             >
//               <span className="coduo-service-number">
//                 {service.number}
//               </span>

//               <span>{service.title}</span>

//               <span className="coduo-service-arrow" aria-hidden>
//                 <ArrowUpRight size={16} strokeWidth={1.5} />
//               </span>
//             </button>
//           ))}

//           <button
//             type="button"
//             className="coduo-more-link"
//             onClick={() => scrollTo("services")}
//           >
//             &amp; More
//           </button>
//         </div>
//       </main>

//       <button
//         type="button"
//         className="coduo-scroll-cue"
//         onClick={() => scrollTo("services")}
//         aria-label="Keep scrolling"
//       >
//         <span className="coduo-scroll-icon">
//           <ArrowDown size={16} strokeWidth={1.5} />
//         </span>
//         <span>keep scrolling</span>
//       </button>
//     </section>
//   );
// }

// "use client";
// import { Globe, ArrowUpRight } from "lucide-react";
// import { ArrowDown } from "lucide-react";

// const SERVICES = [
//   { number: "01", title: "Web Solutions", id: "services" },
//   { number: "02", title: "Systems & Dashboard", id: "services" },
//   { number: "03", title: "SEO & Analytics", id: "services" },
//   { number: "04", title: "UI UX Design", id: "services" },
//   { number: "05", title: "Branding", id: "services" },
// ];

// function InfinityMark() {
//   return (
//     <svg className="coduo-infinity" viewBox="0 0 92 42" fill="none" aria-hidden="true">
//       <path
//         className="infinity-base"
//         d="M5 25C15 5 29 3 42 19C55 35 71 37 87 13"
//       />
//       <path
//         className="infinity-glow"
//         d="M5 25C15 5 29 3 42 19C55 35 71 37 87 13"
//       />
//     </svg>
//   );
// }

// export default function Herosectionn() {
//   const scrollTo = (id) => {
//     const target = document.getElementById(id);
//     if (!target) return;
//     window.scrollTo({
//       top: target.getBoundingClientRect().top + window.scrollY - 78,
//       behavior: "smooth",
//     });
//   };

//   return (
//     <section id="home" className="coduo-hero">
//       <div className="coduo-ambient coduo-ambient-one" />
//       <div className="coduo-ambient coduo-ambient-two" />
//       <div className="coduo-ambient coduo-ambient-three" />

//       <main className="coduo-hero-inner">
//         <div className="coduo-hero-copy">
//           <h1 className="coduo-hero-title">
//             <span className="coduo-title-first">
//               Ideas into <InfinityMark />
//             </span>
//             <span className="coduo-title-second">
//               <em>Digital</em> reality.
//             </span>
//           </h1>

//           <p className="coduo-hero-description">
//             We turn ambitious ideas into thoughtful digital
//             <br className="hidden sm:block" /> experiences — built to move your business forward.
//           </p>

//           <div className="coduo-hero-actions">
//             <button type="button" className="coduo-outline-button" onClick={() => scrollTo("contact")}>
//               Start a Project <span aria-hidden>↗</span>
//             </button>
//             <button type="button" className="coduo-solid-button" onClick={() => scrollTo("services")}>
//               Explore services
//             </button>
//           </div>
//         </div>

//         <div className="coduo-service-list" aria-label="Our services">
//           {SERVICES.map((service) => (
//             <button
//               type="button"
//               key={service.number}
//               className="coduo-service-pill"
//               onClick={() => scrollTo(service.id)}
//             >
//               <span className="coduo-service-number">{service.number}</span>
//               <span>{service.title}</span>
//               <span className="coduo-service-arrow" aria-hidden><ArrowUpRight size={16} strokeWidth={1.5} /></span>
//             </button>
//           ))}
//           <button type="button" className="coduo-more-link" onClick={() => scrollTo("services")}>
//             &amp; More
//           </button>
//         </div>
//       </main>

//       <button type="button" className="coduo-scroll-cue" onClick={() => scrollTo("services")} aria-label="Keep scrolling">
//         <span className="coduo-scroll-icon">
// <ArrowDown size={16} strokeWidth={1.5} /></span>
//         <span>keep scrolling</span>
//       </button>
//     </section>
//   );
// }

// "use client";

// import { ArrowUpRight, ArrowDown } from "lucide-react";

// const SERVICES = [

//   { number: "01", title: "Web Solutions", id: "services" },
//   { number: "02", title: "Systems & Dashboard", id: "services" },
//   { number: "03", title: "SEO & Analytics", id: "services" },
//   { number: "04", title: "UI UX Design", id: "services" },
//   { number: "05", title: "Branding", id: "services" },
// ];

// function InfinityMark() {
//   return (
//     <svg
//       className="coduo-infinity"
//       viewBox="0 0 92 42"
//       fill="none"
//       aria-hidden="true"
//     >
//       <path
//         className="infinity-base"
//         d="M5 25C15 5 29 3 42 19C55 35 71 37 87 13"
//       />
//       <path
//         className="infinity-glow"
//         d="M5 25C15 5 29 3 42 19C55 35 71 37 87 13"
//       />
//     </svg>
//   );
// }

// export default function Herosectionn() {
//   const scrollTo = (id) => {
//     const target = document.getElementById(id);
//     if (!target) return;

//     window.scrollTo({
//       top: target.getBoundingClientRect().top + window.scrollY - 78,
//       behavior: "smooth",
//     });
//   };

//   return (
//     <section id="home" className="coduo-hero">
//       <div className="dm-backdrop" aria-hidden="true">
//         <div className="dm-blob dm-blob-white" />
//         <div className="dm-blob dm-blob-warm" />
//         <div className="dm-blob dm-blob-gray" />
//         <div className="dm-rainbow" />
//       </div>

//       <main className="coduo-hero-inner">
//         <div className="coduo-hero-copy">
//           <h1 className="coduo-hero-title">
//             <span className="coduo-title-first">
//               Ideas into <InfinityMark />
//             </span>

//             <span className="coduo-title-second">
//               <em>Digital</em> reality.
//             </span>
//           </h1>

//           <p className="coduo-hero-description">
//             We turn ambitious ideas into thoughtful digital
//             <br className="hidden sm:block" />
//             experiences — built to move your business forward.
//           </p>

//           <div className="coduo-hero-actions">
//             <button
//               type="button"
//               className="coduo-outline-button"
//               onClick={() => scrollTo("contact")}
//             >
//               Start a Project <span aria-hidden>↗</span>
//             </button>

//             <button
//               type="button"
//               className="coduo-solid-button"
//               onClick={() => scrollTo("services")}
//             >
//               Explore services
//             </button>
//           </div>
//         </div>

//         <div className="coduo-service-list" aria-label="Our services">
//           {SERVICES.map((service) => (
//             <button
//               type="button"
//               key={service.number}
//               className="coduo-service-pill"
//               onClick={() => scrollTo(service.id)}
//             >
//               <span className="coduo-service-number">
//                 {service.number}
//               </span>

//               <span>{service.title}</span>

//               <span className="coduo-service-arrow" aria-hidden>
//                 <ArrowUpRight size={16} strokeWidth={1.5} />
//               </span>
//             </button>
//           ))}

//           <button
//             type="button"
//             className="coduo-more-link"
//             onClick={() => scrollTo("services")}
//           >
//             &amp; More
//           </button>
//         </div>
//       </main>

//       <button
//         type="button"
//         className="coduo-scroll-cue"
//         onClick={() => scrollTo("services")}
//         aria-label="Keep scrolling"
//       >
//         <span className="coduo-scroll-icon">
//           <ArrowDown size={16} strokeWidth={1.5} />
//         </span>
//         <span>keep scrolling</span>
//       </button>
//     </section>
//   );
// }

"use client";

import { ArrowUpRight, ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import MorphInfinity from "../MorphInfinity/MorphInfinity";
import backdrop from "./hero-backdrop.jpg"; // sits next to this file, no public/ folder needed

const SERVICES = [
  { number: "01", title: "Web Solutions", id: "services" },
  { number: "02", title: "Systems & Dashboard", id: "services" },
  { number: "03", title: "SEO & Analytics", id: "services" },
  { number: "04", title: "UI UX Design", id: "services" },
  { number: "05", title: "Branding", id: "services" },
];

function InfinityMark({ shown }) {
  return <MorphInfinity className={`coduo-infinity ${shown ? "is-in" : "is-pre"}`} active={shown} />;
}

// Typewriter, driven by CSS only so it starts on the very first paint (no waiting for JS to load).
// Each letter has its own delay (--d). "Ideas into" -> pause -> "Digital reality."
const SEG = [{ t: "Ideas into", start: 0 }, { t: "Digital", start: 10 }, { t: " reality.", start: 17 }];
const TOTAL = 26;
const delayOf = (n) => Math.round(n * 24 + (n >= 10 ? 70 : 0));
function Typed({ seg, last }) {
  const chars = seg.t.split("");
  return (
    <>
      {chars.map((c, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`tw-ch${last && i === chars.length - 1 ? " tw-last" : ""}`}
          style={{ whiteSpace: "pre", "--d": `${delayOf(seg.start + i)}ms` }}
        >{c}</span>
      ))}
    </>
  );
}

export default function Herosectionn() {
    const scrollTo = (id) => {
    const target = document.getElementById(id);
    if (!target) return;

    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - 78,
      behavior: "smooth",
    });
  };

  return (
    <section id="home" className="coduo-hero">
      <div className="dm-backdrop" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="dm-backdrop-img" src={backdrop.src} alt="" draggable="false" />
      </div>

      <main className="coduo-hero-inner">
        <div className="coduo-hero-copy">
          <h1 className="coduo-hero-title" aria-label="Ideas into Digital reality.">
            <span className="coduo-title-first">
              <span className="tw-line"><Typed seg={SEG[0]} /></span> <InfinityMark shown />
            </span>

            <span className="coduo-title-second">
              <span className="tw-line"><em><Typed seg={SEG[1]} /></em><Typed seg={SEG[2]} last /></span>
            </span>
          </h1>

          <p className="coduo-hero-description">
            We turn ambitious ideas into thoughtful digital
            <br className="hidden sm:block" />
            experiences — built to move your business forward.
          </p>

          <div className="coduo-hero-actions">
            <button
              type="button"
              className="coduo-outline-button"
              onClick={() => scrollTo("contact")}
            >
              Start a Project <span aria-hidden>↗</span>
            </button>

            <button
              type="button"
              className="coduo-solid-button"
              onClick={() => scrollTo("services")}
            >
              Explore services
            </button>
          </div>
        </div>

        <div className="coduo-service-list" aria-label="Our services">
          {SERVICES.map((service) => (
            <button
              type="button"
              key={service.number}
              className="coduo-service-pill"
              onClick={() => scrollTo(service.id)}
            >
              <span className="coduo-service-number">
                {service.number}
              </span>

              <span>{service.title}</span>

              <span className="coduo-service-arrow" aria-hidden>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </span>
            </button>
          ))}

          <button
            type="button"
            className="coduo-more-link"
            onClick={() => scrollTo("services")}
          >
            &amp; More
          </button>
        </div>
      </main>

      <button
        type="button"
        className="coduo-scroll-cue"
        onClick={() => scrollTo("services")}
        aria-label="Keep scrolling"
      >
        <span className="coduo-scroll-icon">
          <ArrowDown size={16} strokeWidth={1.5} />
        </span>
        <span>keep scrolling</span>
      </button>
    </section>
  );
}
