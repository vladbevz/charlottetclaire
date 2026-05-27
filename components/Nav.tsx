"use client";

import { useState, useEffect } from "react";

const links = [
  ["L'Atelier", "#atelier"],
  ["Prestations", "#prestations"],
  ["Réalisations", "#realisations"],
  ["Éditeurs", "#editeurs"],
  ["Contact", "#contact"],
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300 px-6 md:px-20 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-sm py-3 shadow-[0_1px_0_rgba(107,93,82,0.12)]"
          : "bg-transparent py-6"
      }`}
    >
      <a
        href="#"
        className={`font-cormorant text-xl tracking-wide transition-colors duration-300 ${
          scrolled ? "text-ink" : "text-ivory"
        }`}
      >
        Charlotte et Claire
      </a>

      <ul className="hidden md:flex items-center gap-10 list-none">
        {links.map(([label, href]) => (
          <li key={href}>
            <a
              href={href}
              className={`font-lato text-[0.68rem] tracking-[0.16em] uppercase transition-colors duration-300 ${
                scrolled
                  ? "text-taupe hover:text-gold"
                  : "text-ivory/80 hover:text-gold"
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
