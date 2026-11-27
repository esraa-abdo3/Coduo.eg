"use client";

import { useEffect, useState } from "react";

export default function FigmaLoader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    let alive = true;
    const finish = () => { if (alive) setVisible(false); };
    if (document.readyState === "complete") {
      const images = [...document.images];
      Promise.all(images.map(img => img.complete ? Promise.resolve() : new Promise(resolve => {
        img.addEventListener("load", resolve, { once: true });
        img.addEventListener("error", resolve, { once: true });
      }))).then(() => window.setTimeout(finish, 250));
    } else {
      window.addEventListener("load", finish, { once: true });
    }
    const fallback = window.setTimeout(finish, 4200);
    return () => { alive = false; window.clearTimeout(fallback); };
  }, []);
  return <div className={`figma-loader ${visible ? "is-visible" : "is-hidden"}`} aria-hidden={!visible}>
    <span>Figma</span><i />
  </div>;
}
