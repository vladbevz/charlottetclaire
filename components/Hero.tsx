"use client";

import { useScroll, useTransform, motion } from "framer-motion";

export default function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 280]);

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[680px] flex items-center justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 scale-110"
        style={{ y: bgY }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1920&q=80')",
            backgroundPosition: "center 40%",
          }}
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-anthracite/65 to-taupe/35" />

      {/* Content */}
      <div className="relative text-center text-ivory max-w-[800px] px-6">
        <motion.p
          className="font-lato text-[0.65rem] tracking-[0.32em] uppercase text-gold mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Tapissières · Décораtrices · Nîmes
        </motion.p>

        <motion.h1
          className="text-[clamp(2.6rem,5.5vw,4.4rem)] font-light leading-[1.15] mb-5 text-balance"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
        >
          Redonnez <em>vie</em> à vos meubles.
          <br />
          Sur mesure, à Nîmes.
        </motion.h1>

        <motion.p
          className="font-lato text-[0.8rem] tracking-[0.12em] text-ivory/70 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          Réfection &nbsp;·&nbsp; Confection &nbsp;·&nbsp; Décoration intérieure
        </motion.p>

        <motion.div
          className="flex gap-5 justify-center flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.35 }}
        >
          <a
            href="#realisations"
            className="font-lato text-[0.7rem] tracking-[0.18em] uppercase px-10 py-4 bg-gold text-ivory hover:bg-[#9e7b40] hover:-translate-y-0.5 transition-all duration-300"
          >
            Voir nos réalisations
          </a>
          <a
            href="#contact"
            className="font-lato text-[0.7rem] tracking-[0.18em] uppercase px-10 py-4 border border-ivory/45 text-ivory hover:bg-ivory/10 hover:border-ivory/80 hover:-translate-y-0.5 transition-all duration-300"
          >
            Demander un devis
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
      >
        <motion.div
          className="w-px bg-ivory/40"
          initial={{ height: 0 }}
          animate={{ height: 48 }}
          transition={{ duration: 1, delay: 2.4, ease: "easeIn" }}
        />
        <span className="font-lato text-[0.58rem] tracking-[0.22em] uppercase text-ivory/45">
          Découvrir
        </span>
      </motion.div>
    </section>
  );
}
