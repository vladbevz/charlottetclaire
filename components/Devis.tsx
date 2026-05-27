"use client";

import FadeUp from "./FadeUp";

const fabrics = [
  "Tissus Aquaclean",
  "Anti-griffes",
  "Tissu d'extérieur",
  "Collections grandes maisons",
];

export default function Devis() {
  return (
    <section id="devis" className="bg-ivory py-24 md:py-32 px-6 md:px-20">
      <div className="max-w-[700px] mx-auto text-center">
        <FadeUp>
          <span className="block font-lato text-[0.62rem] tracking-[0.3em] uppercase text-gold mb-4">
            Tarifs &amp; Devis
          </span>
          <h2 className="font-cormorant text-[clamp(2rem,3.2vw,3rem)] font-light leading-[1.22] text-ink mb-5">
            Un devis <em>gratuit</em>
            <br />
            sous 48 heures
          </h2>
          <div className="w-10 h-px bg-gold mx-auto mb-7" />
          <p className="font-lato text-[1rem] leading-[1.88] text-taupe mb-10">
            De la recouverture simple à la restauration complète de carcasse —
            nous établissons un devis précis, gratuit et personnalisé sous 48h,
            en atelier ou sur place en région.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="flex justify-center flex-wrap gap-7 mb-12">
            {fabrics.map((f) => (
              <span
                key={f}
                className="flex items-center gap-2 font-lato text-[0.68rem] tracking-[0.12em] uppercase text-taupe before:content-[''] before:block before:w-1.5 before:h-1.5 before:rounded-full before:bg-gold"
              >
                {f}
              </span>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.2}>
          <a
            href="#contact"
            className="inline-block font-lato text-[0.7rem] tracking-[0.2em] uppercase px-14 py-5 bg-taupe text-ivory hover:bg-anthracite transition-colors duration-300 hover:-translate-y-0.5 transition-transform"
          >
            Demander un devis gratuit
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
