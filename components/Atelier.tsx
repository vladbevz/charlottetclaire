"use client";

import Image from "next/image";
import FadeUp from "./FadeUp";

const badges = [
  "Devis gratuit sous 48h",
  "Déplacements en région",
  "Tarifs compétitifs",
];

export default function Atelier() {
  return (
    <section id="atelier" className="bg-ivory py-24 md:py-32 px-6 md:px-20">
      <div className="max-w-[1180px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28 items-center">
        {/* Text */}
        <FadeUp>
          <span className="block font-lato text-[0.62rem] tracking-[0.3em] uppercase text-gold mb-4">
            Notre histoire
          </span>
          <h2 className="font-cormorant text-[clamp(2rem,3.2vw,3rem)] font-light leading-[1.22] text-ink mb-5">
            Un atelier au cœur
            <br />
            de <em>Nîmes</em>
          </h2>
          <div className="w-10 h-px bg-gold mb-7" />
          <p className="font-lato text-[0.97rem] leading-[1.88] text-taupe mb-5">
            Charlotte et Claire sont tapissières décораtrices installées à Nîmes.
            Leur atelier, situé au 26 rue de l&apos;Agau, est un espace de création
            où chaque pièce est traitée avec le soin d&apos;une artisane passionnée.
          </p>
          <p className="font-lato text-[0.97rem] leading-[1.88] text-taupe mb-8">
            De la restauration complète d&apos;un fauteuil de style à la confection
            de rideaux sur mesure, elles maîtrisent l&apos;ensemble des métiers de la
            tapisserie d&apos;ameublement et de la décoration intérieure.
          </p>
          <div className="flex flex-wrap gap-3">
            {badges.map((badge) => (
              <span
                key={badge}
                className="font-lato text-[0.65rem] tracking-[0.14em] uppercase border border-taupe text-taupe px-5 py-2"
              >
                {badge}
              </span>
            ))}
          </div>
        </FadeUp>

        {/* Image with decorative frame */}
        <FadeUp delay={0.15}>
          <div className="relative pr-7 pb-7">
            {/* Decorative gold border */}
            <div className="absolute bottom-0 right-0 w-4/5 h-4/5 border border-gold pointer-events-none" />
            {/* Image */}
            <div className="relative overflow-hidden aspect-[4/5] group">
              <Image
                src="https://plus.unsplash.com/premium_photo-1682146130176-559777f5452b?auto=format&fit=crop&w=800&h=1000&q=80"
                alt="Atelier de tapisserie Charlotte et Claire à Nîmes"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
