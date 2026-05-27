"use client";

import Image from "next/image";
import FadeUp from "./FadeUp";

const items = [
  { base: "https://images.unsplash.com/photo-1737807478491-6e258b44bd04", w: 600, h: 720, caption: "Velours bordeaux, hôtel Santo Mauro" },
  { base: "https://images.unsplash.com/photo-1512880366380-a8446f4321e1", w: 600, h: 400, caption: "Coussins velours gris" },
  { base: "https://images.unsplash.com/photo-1705493625048-f3ae8452d249", w: 600, h: 580, caption: "Tissu sergé, finition artisanale" },
  { base: "https://plus.unsplash.com/premium_photo-1664391899883-59de759c56a8", w: 600, h: 700, caption: "Fauteuil velours, restauration complète" },
  { base: "https://images.unsplash.com/photo-1590251024078-8a6d9f90b02d", w: 600, h: 420, caption: "Coussin chanvre, canapé sur mesure" },
  { base: "https://images.unsplash.com/photo-1675784332655-675d1a1ddcf6", w: 600, h: 580, caption: "Lainage noir, finition soignée" },
  { base: "https://images.unsplash.com/photo-1593250816874-8edf4f732edb", w: 600, h: 600, caption: "Voilage lin blanc sur mesure" },
  { base: "https://images.unsplash.com/photo-1641320197434-6ae0ca235048", w: 600, h: 450, caption: "Confection sur mesure en atelier" },
  { base: "https://images.unsplash.com/photo-1707914703104-b70cddf191cb", w: 600, h: 420, caption: "Fils et matières d'exception" },
];

function unsplashUrl(base: string, w: number, h: number) {
  return `${base}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
}

export default function Gallery() {
  return (
    <section id="realisations" className="bg-ivory py-24 md:py-32 px-6 md:px-20">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end flex-wrap gap-8 mb-16">
          <FadeUp>
            <span className="block font-lato text-[0.62rem] tracking-[0.3em] uppercase text-gold mb-4">
              Portfolio
            </span>
            <h2 className="font-cormorant text-[clamp(2rem,3.2vw,3rem)] font-light leading-[1.22] text-ink mb-5">
              Nos <em>Réalisations</em>
            </h2>
            <div className="w-10 h-px bg-gold" />
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="font-lato text-[0.88rem] text-taupe leading-[1.78] max-w-[300px] italic">
              &ldquo;Chaque pièce est unique.<br />
              Chaque tissu est choisi.<br />
              Chaque finition est pensée.&rdquo;
            </p>
          </FadeUp>
        </div>

        {/* Masonry via CSS columns */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5">
          {items.map((item, i) => (
            <FadeUp key={item.base} delay={i * 0.06} className="break-inside-avoid mb-5">
              <div className="group relative overflow-hidden cursor-pointer">
                <Image
                  src={unsplashUrl(item.base, item.w, item.h)}
                  alt={item.caption}
                  width={item.w}
                  height={item.h}
                  className="w-full h-auto block brightness-95 transition duration-500 group-hover:scale-[1.05] group-hover:brightness-75"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-anthracite/0 group-hover:bg-anthracite/30 transition-colors duration-300">
                  <span className="font-cormorant italic text-ivory text-lg opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 text-center px-4 drop-shadow-md">
                    {item.caption}
                  </span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* CTA */}
        <FadeUp className="text-center mt-14">
          <a
            href="#contact"
            className="inline-flex items-center gap-4 font-lato text-[0.7rem] tracking-[0.2em] uppercase text-taupe border-b border-gold pb-1 hover:text-gold hover:gap-6 transition-all duration-300"
          >
            Voir toutes nos réalisations &rarr;
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
