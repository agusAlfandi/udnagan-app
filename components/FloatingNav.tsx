"use client";

import { useInvitation } from "./InvitationProvider";

const links = [
  { href: "#section-sampul", icon: "fa-solid fa-house", label: "Sampul" },
  { href: "#section-acara", icon: "fa-regular fa-calendar-check", label: "Acara" },
  { href: "#section-cerita", icon: "fa-regular fa-heart", label: "Cerita" },
  { href: "#section-kado", icon: "fa-solid fa-gift", label: "Kado" },
  { href: "#section-ucapan", icon: "fa-regular fa-comment-dots", label: "Ucapan" },
];

export default function FloatingNav() {
  const { opened } = useInvitation();

  return (
    <nav
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-md bg-sage/95 backdrop-blur-md text-ivory border border-gold/40 rounded-full px-3 py-2 shadow-2xl shadow-black/25 transition-all duration-500 ${
        opened ? "" : "opacity-0 pointer-events-none"
      }`}
    >
      <ul className="flex items-center justify-around text-center">
        {links.map(({ href, icon, label }, index) => (
          <li key={href}>
            <a
              href={href}
              className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-full transition ${
                index === 0
                  ? "text-gold-light hover:text-white"
                  : "text-ivory/80 hover:text-gold-light"
              }`}
            >
              <i className={`${icon} text-sm`} />
              <span className="text-[10px] font-medium">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
