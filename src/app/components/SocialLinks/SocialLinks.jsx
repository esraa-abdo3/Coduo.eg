"use client";

// Social links: <SocialLinks variant="side" /> = small icons stacked on the side of the screen (fixed, stays while scrolling)
//               <SocialLinks variant="row" />  = icons in a row (used under the footer logo)
const LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/coduo.eg/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596361262015",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 8.5h2.5V5H14c-2.2 0-3.8 1.6-3.8 3.8V11H8v3.5h2.2V21h3.6v-6.5h2.4l.5-3.5h-2.9V9c0-.3.1-.5.2-.5Z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/201274824210",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.5 20.5l1.2-4.3A8.5 8.5 0 1 1 8 19.4l-4.5 1.1Z" />
        <path d="M9 8.6c.2-.4.6-.5.9-.1l.8 1.1c.2.3.1.6-.1.9l-.4.5c.7 1.3 1.7 2.2 3 2.9l.6-.6c.2-.2.5-.3.8-.1l1.2.7c.3.2.4.5.2.9-.4 1-1.4 1.5-2.4 1.3-2.9-.6-5-2.7-5.7-5.4-.1-.7.1-1.6 1.1-2.1Z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@coduo.eg",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 3.5v11.2a3.7 3.7 0 1 1-3.7-3.7" />
        <path d="M14 3.5c.3 2.4 1.9 4 4.5 4.2" />
      </svg>
    ),
  },
];

export default function SocialLinks({ variant = "side" }) {
  return (
    <nav className={`social-links social-${variant}`} aria-label="Social media">
      {LINKS.map((l) => (
        <a key={l.name} href={l.href} target="_blank" rel="noreferrer" aria-label={l.name} title={l.name}>
          {l.icon}
        </a>
      ))}
    </nav>
  );
}
