"use client";

import FadeUp from "./FadeUp";
import { motion } from "framer-motion";

const editeurs = [
  "Maison Thévenon",
  "Pierre Frey",
  "Casali Tissus",
  "Jabanstoetz",
  "Piel SA",
  "Samuel & Sons",
  "Houles",
  "Passementeries IDF",
  "Vano",
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Editeurs() {
  return (
    <section id="editeurs" className="bg-anthracite py-24 md:py-28 px-6 md:px-20">
      <div className="max-w-[920px] mx-auto text-center">
        <FadeUp>
          <span className="block font-lato text-[0.62rem] tracking-[0.3em] uppercase text-gold/65 mb-4">
            Partenaires
          </span>
          <h2 className="font-cormorant text-[clamp(1.8rem,3vw,2.6rem)] font-light leading-[1.22] text-ivory mb-5">
            Nos <em>Éditeurs de tissu</em>
          </h2>
          <div className="w-10 h-px bg-gold mx-auto mb-6" />
          <p className="font-lato text-[0.88rem] leading-[1.85] text-ivory/50 max-w-[560px] mx-auto italic mb-14">
            Nous travaillons avec les plus grandes maisons d&apos;édition pour vous
            offrir un choix de tissus d&apos;exception.
          </p>
        </FadeUp>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 border border-gold/18"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {editeurs.map((name) => (
            <motion.div
              key={name}
              variants={itemVariants}
              className="py-7 px-4 border-b border-r border-gold/18 font-cormorant text-[1.05rem] text-ivory/58 tracking-wide hover:text-gold hover:bg-gold/5 transition-colors duration-300 cursor-default
                [&:nth-child(3n)]:border-r-0
                [&:nth-last-child(-n+3)]:border-b-0"
            >
              {name}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
