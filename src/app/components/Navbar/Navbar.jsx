// "use client";
// import { useState } from "react";
// import { Globe, ArrowUpRight } from "lucide-react";

// const LINKS = [
//   { label: "About", id: "home" },
//   { label: "Services", id: "services" },
//   { label: "Selected Work", id: "works" },
//   { label: "Process", id: "process" },
//   { label: "Reviews", id: "Reviews" },
//   { label: "Contact us", id: "contact" },
// ];

// export default function Navbar() {
//   const [menu, setMenu] = useState(false);

//   const go = (event, id) => {
//     event.preventDefault();
//     setMenu(false);
//     const target = document.getElementById(id);
//     if (!target) return;
//     const top = target.getBoundingClientRect().top + window.scrollY - 78;
//     window.scrollTo({ top, behavior: "smooth" });
//   };

//   return (
//     <nav className="coduo-nav absolute inset-x-0 top-0 z-50 text-white w-[85%] m-auto">
//      <div className="mx-auto flex w-full items-center justify-between px-6 py-0 sm:px-9 lg:px-10">
//         <a
//           href="#home"
//           onClick={(e) => {
//             e.preventDefault();
//             setMenu(false);
//             window.scrollTo({ top: 0, behavior: "smooth" });
//           }}
//           className="coduo-wordmark"
//           aria-label="Coduo home"
//         >
//           <img src="/فيحما/WhatsApp Image 2026-11-22 at 12.50.33 PM 1.png"></img>
//         </a>

//         <div className="hidden items-center gap-7 md:flex lg:gap-8">
//           {LINKS.map((link) => (
//             <a
//               key={link.id}
//               href={`#${link.id}`}
//               onClick={(e) => go(e, link.id)}
//               className="coduo-nav-link"
//             >
//               {link.label}
//             </a>
//           ))}
//         </div>
// <div className="hidden md:flex items-center gap-5">
//   <button
//     type="button"
//     className="language-switcher inline-flex items-center gap-1.5"
//   >
//     <Globe size={16} strokeWidth={1.5} />
//     <span>AR</span>
//   </button>

//   <a
//     href="#contact"
//     onClick={(e) => go(e, "contact")}
//     className="coduo-talk inline-flex items-center gap-2"
//   >
//     Let’s Talk
//     <ArrowUpRight size={16} strokeWidth={1.5} />
//   </a>
// </div>

//         <button
//           type="button"
//           aria-label={menu ? "Close menu" : "Open menu"}
//           aria-expanded={menu}
//           onClick={() => setMenu((value) => !value)}
//           className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
//         >
//           <span className={`h-px w-6 bg-white transition-transform ${menu ? "translate-y-[3.5px] rotate-45" : ""}`} />
//           <span className={`h-px w-6 bg-white transition-transform ${menu ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
//         </button>
//       </div>

//       <div className={`coduo-mobile-menu md:hidden ${menu ? "is-open" : ""}`}>
//         {LINKS.map((link) => (
//           <a key={link.id} href={`#${link.id}`} onClick={(e) => go(e, link.id)}>
//             {link.label}
//           </a>
//         ))}
//         <a href="#contact" onClick={(e) => go(e, "contact")}>Let’s Talk ↗</a>
//       </div>
//     </nav>
//   );
// }

"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const LINKS = [
  { label: "About", id: "home" },
  { label: "Services", id: "services" },
  { label: "Selected Work", id: "works" },
  { label: "Process", id: "process" },
  { label: "Reviews", id: "Reviews" },
  { label: "Contact us", id: "contact" },
];

export default function Navbar() {
  const [menu, setMenu] = useState(false);

  const go = (event, id) => {
    event.preventDefault();
    setMenu(false);

    const target = document.getElementById(id);
    if (!target) return;

    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - 78,
      behavior: "smooth",
    });
  };

  return (
    <nav className="coduo-nav absolute inset-x-0 top-0 z-50 text-white">
      <div className="coduo-nav-inner flex w-full items-center justify-between px-6 py-0 sm:px-9 lg:px-10">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setMenu(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="coduo-wordmark"
          aria-label="Coduo home"
        >
          <img
            src="/فيحما/WhatsApp Image 2026-11-22 at 12.50.33 PM 1.png"
            alt="Coduo"
          />
        </a>

        <div className="coduo-desktop-links hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => go(e, link.id)}
              className="coduo-nav-link"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="#contact"
            onClick={(e) => go(e, "contact")}
            className="coduo-talk inline-flex items-center gap-2"
          >
            Let's Talk
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>
        </div>

        <button
          type="button"
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          onClick={() => setMenu((value) => !value)}
          className="coduo-menu-toggle relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-[6px] lg:hidden"
        >
          <span
            className={`h-px w-6 bg-white transition-transform ${
              menu ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-white transition-transform ${
              menu ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <div className={`coduo-mobile-menu lg:hidden ${menu ? "is-open" : ""}`}>
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => go(e, link.id)}
          >
            {link.label}
          </a>
        ))}

        <a href="#contact" onClick={(e) => go(e, "contact")}>
          Let's Talk ↗
        </a>
      </div>
    </nav>
  );
}
