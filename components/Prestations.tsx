"use client";

import Image from "next/image";
import FadeUp from "./FadeUp";

const cards = [
  {
    num: "01",
    title: "Réfection de mobilier",
    desc: "Canapés, fauteuils, chaises, banquettes — du mobilier de style au contemporain, restauration complète carcasse incluse.",
    src: "https://images.unsplash.com/photo-1573866926487-a1865558a9cf?auto=format&fit=crop&w=960&q=80",
    alt: "Chesterfield restauré — réfection de mobilier",
  },
  {
    num: "02",
    title: "Rideaux & Voilages",
    desc: "Confection sur mesure, finitions soignées. Toutes dimensions, tous styles — de l'épuré au plus orné.",
    src: "https://images.unsplash.com/photo-1769784123040-751bbe038003?auto=format&fit=crop&w=960&q=80",
    alt: "Rideaux velours rouge avec passementerie dorée",
  },
  {
    num: "03",
    title: "Décors sur mesure",
    desc: "Coussins, housses, tentures murales — chaque création est unique, chaque tissu est choisi pour vous.",
    src: "https://images.unsplash.com/photo-1553114552-c4ece3a33c93?auto=format&fit=crop&w=960&q=80",
    alt: "Coussins décoratifs sur mesure",
  },
  {
    num: "04",
    title: "Espace Pro",
    desc: "Hôtels, restaurants, architectes d'intérieur — projets sur mesure, interlocuteur dédié, devis détaillé.",
    src: "https://images.unsplash.com/photo-1775866914767-7e4646f2481a?auto=format&fit=crop&w=960&q=80",
    alt: "Espace professionnel hôtels restaurants",
  },
];

export default function Prestations() {
  return (
    <section id="prestations" className="bg-white py-24 md:py-32">
      {/* Header */}
      <FadeUp className="px-6 md:px-20 mb-16 text-center">
        <span className="block font-lato text-[0.62rem] tracking-[0.3em] uppercase text-gold mb-4">
          Savoir-faire
        </span>
        <h2 className="font-cormorant text-[clamp(2rem,3.2vw,3rem)] font-light leading-[1.22] text-ink mb-5">
          Nos <em>Prestations</em>
        </h2>
        <div className="w-10 h-px bg-gold mx-auto" />
      </FadeUp>

      {/* 2×2 grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stone-200">
        {cards.map((card, i) => (
          <div key={card.num} className="group relative overflow-hidden aspect-[16/10] bg-ivory cursor-default">
            <Image
              src={card.src}
              alt={card.alt}
              fill
              className="object-cover brightness-[0.82] transition-all duration-700 group-hover:scale-[1.05] group-hover:brightness-[0.65]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent flex flex-col justify-end p-10">
              <span className="font-lato text-[0.58rem] tracking-[0.28em] uppercase text-gold mb-2">
                {card.num}
              </span>
              <h3 className="font-cormorant text-[1.9rem] font-light text-ivory mb-2">
                {card.title}
              </h3>
              <p className="font-lato text-[0.78rem] text-ivory/68 leading-relaxed max-w-[290px] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
