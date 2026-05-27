"use client";

import FadeUp from "./FadeUp";

const details = [
  {
    icon: "⌖",
    label: "Adresse",
    lines: ["26 rue de l'Agau", "30000 Nîmes"],
    href: null,
  },
  {
    icon: "✆",
    label: "Téléphone",
    lines: ["09 84 08 04 31"],
    href: "tel:0984080431",
  },
  {
    icon: "@",
    label: "Email",
    lines: ["charlotteetclaire@gmail.com"],
    href: "mailto:charlotteetclaire@gmail.com",
  },
];

const prestations = [
  "Réfection de mobilier",
  "Rideaux & Voilages",
  "Décors sur mesure",
  "Espace Pro",
  "Autre",
];

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-24 md:py-32 px-6 md:px-20">
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        {/* Info */}
        <FadeUp>
          <span className="block font-lato text-[0.62rem] tracking-[0.3em] uppercase text-gold mb-4">
            Nous trouver
          </span>
          <h2 className="font-cormorant text-[clamp(2rem,3.2vw,3rem)] font-light leading-[1.22] text-ink mb-5">
            Venez à <em>l&apos;atelier</em>
          </h2>
          <div className="w-10 h-px bg-gold mb-10" />

          <div className="flex flex-col gap-7 mb-10">
            {details.map((d) => (
              <div key={d.label} className="flex gap-4 items-start">
                <div className="w-9 h-9 border border-gold text-gold flex items-center justify-center text-sm flex-shrink-0">
                  {d.icon}
                </div>
                <div>
                  <p className="font-lato text-[0.62rem] tracking-[0.15em] uppercase text-taupe mb-1">
                    {d.label}
                  </p>
                  {d.href ? (
                    <a
                      href={d.href}
                      className="font-lato text-[0.92rem] text-ink hover:text-gold transition-colors duration-200"
                    >
                      {d.lines[0]}
                    </a>
                  ) : (
                    d.lines.map((l) => (
                      <p key={l} className="font-lato text-[0.92rem] text-ink leading-relaxed">
                        {l}
                      </p>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map placeholder */}
          <div className="bg-stone-100 border border-stone-200 h-48 flex items-center justify-center">
            <span className="font-lato text-[0.68rem] tracking-[0.12em] uppercase text-taupe">
              Carte — 26 rue de l&apos;Agau, Nîmes
            </span>
          </div>
        </FadeUp>

        {/* Form */}
        <FadeUp delay={0.15}>
          <span className="block font-lato text-[0.62rem] tracking-[0.3em] uppercase text-gold mb-4">
            Nous écrire
          </span>
          <h2 className="font-cormorant text-[clamp(2rem,3.2vw,3rem)] font-light leading-[1.22] text-ink mb-10">
            Demandez un <em>devis</em>
          </h2>

          <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="font-lato text-[0.62rem] tracking-[0.15em] uppercase text-taupe">
                  Nom
                </label>
                <input
                  type="text"
                  placeholder="Votre nom"
                  className="bg-ivory border border-stone-200 px-4 py-3 font-lato text-[0.88rem] text-ink outline-none focus:border-taupe transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-lato text-[0.62rem] tracking-[0.15em] uppercase text-taupe">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="votre@email.com"
                  className="bg-ivory border border-stone-200 px-4 py-3 font-lato text-[0.88rem] text-ink outline-none focus:border-taupe transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-lato text-[0.62rem] tracking-[0.15em] uppercase text-taupe">
                Téléphone
              </label>
              <input
                type="tel"
                placeholder="06 XX XX XX XX"
                className="bg-ivory border border-stone-200 px-4 py-3 font-lato text-[0.88rem] text-ink outline-none focus:border-taupe transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-lato text-[0.62rem] tracking-[0.15em] uppercase text-taupe">
                Type de prestation
              </label>
              <select
                className="bg-ivory border border-stone-200 px-4 py-3 font-lato text-[0.88rem] text-ink outline-none focus:border-taupe transition-colors appearance-none"
                defaultValue=""
              >
                <option value="" disabled>
                  Choisir une prestation
                </option>
                {prestations.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-lato text-[0.62rem] tracking-[0.15em] uppercase text-taupe">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Décrivez votre projet…"
                className="bg-ivory border border-stone-200 px-4 py-3 font-lato text-[0.88rem] text-ink outline-none focus:border-taupe transition-colors resize-y"
              />
            </div>

            <button
              type="submit"
              className="w-full font-lato text-[0.7rem] tracking-[0.2em] uppercase py-4 bg-taupe text-ivory hover:bg-anthracite transition-colors duration-300"
            >
              Envoyer ma demande
            </button>
          </form>
        </FadeUp>
      </div>
    </section>
  );
}
