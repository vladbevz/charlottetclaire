"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  ["L'Atelier", "#atelier"],
  ["Prestations", "#prestations"],
  ["Réalisations", "#realisations"],
  ["Éditeurs", "#editeurs"],
  ["Contact", "#contact"],
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300 px-6 md:px-20 ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-sm py-3 shadow-[0_1px_0_rgba(107,93,82,0.12)]"
            : "bg-transparent py-6"
        }`}
      >
        <a
          href="#"
          onClick={close}
          className={`font-cormorant text-xl tracking-wide transition-colors duration-300 ${
            scrolled ? "text-ink" : "text-ivory"
          }`}
        >
          Charlotte et Claire
        </a>

        {/* Desktop links */}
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

        {/* Burger button — mobile only */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 group"
        >
          <span
            className={`block w-6 h-px transition-all duration-300 origin-center ${
              open
                ? "rotate-45 translate-y-[7px] bg-ink"
                : scrolled
                ? "bg-ink"
                : "bg-ivory"
            }`}
          />
          <span
            className={`block w-6 h-px transition-all duration-300 ${
              open ? "opacity-0 bg-ink" : scrolled ? "bg-ink" : "bg-ivory"
            }`}
          />
          <span
            className={`block w-6 h-px transition-all duration-300 origin-center ${
              open
                ? "-rotate-45 -translate-y-[7px] bg-ink"
                : scrolled
                ? "bg-ink"
                : "bg-ivory"
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-ivory flex flex-col pt-28 pb-12 px-8 md:hidden"
          >
            <nav className="flex flex-col gap-1 flex-1">
              {links.map(([label, href], i) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={close}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.07, duration: 0.35 }}
                  className="font-cormorant text-[2.2rem] font-light text-ink hover:text-gold transition-colors duration-200 py-3 border-b border-stone-100"
                >
                  {label}
                </motion.a>
              ))}
            </nav>

            {/* Contact details at bottom */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col gap-1"
            >
              <p className="font-lato text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-2">
                Nous contacter
              </p>
              <a
                href="tel:0984080431"
                className="font-lato text-sm text-taupe hover:text-gold transition-colors"
              >
                09 84 08 04 31
              </a>
              <a
                href="mailto:charlotteetclaire@gmail.com"
                className="font-lato text-sm text-taupe hover:text-gold transition-colors"
              >
                charlotteetclaire@gmail.com
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
