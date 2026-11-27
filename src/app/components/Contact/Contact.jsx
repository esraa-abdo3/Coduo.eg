"use client";

import SocialLinks from "../SocialLinks/SocialLinks";
import logo from "./coduo-logo.png"; // sits next to this file, no public/ folder needed

export default function Contact() {
  return <footer className="coduo-contact" id="contact">
    <div className="coduo-container contact-inner">

      <div className="contact-bottom"><span>© 2026 CODUO</span><span>Port Said, Egypt</span><a href="#home">Back to top ↑</a></div>
      <div className="contact-logo-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="contact-logo" src={logo.src} alt="Coduo" draggable="false" />
      </div>
      <SocialLinks variant="row" />
    </div>
  </footer>;
}
