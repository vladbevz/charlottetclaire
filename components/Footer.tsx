const socials = [
  { label: "Instagram", href: "https://www.instagram.com/charlotteetclaire" },
  { label: "Facebook", href: "#" },
  { label: "Houzz", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-anthracite px-6 md:px-20 py-14 flex flex-wrap items-center justify-between gap-8">
      <div className="flex flex-col gap-1.5">
        <span className="font-cormorant text-xl font-light text-ivory tracking-wide">
          Charlotte et Claire
        </span>
        <span className="font-lato text-[0.6rem] tracking-[0.2em] uppercase text-ivory/30">
          Tapissières Décораtrices · Nîmes
        </span>
      </div>

      <div className="flex gap-6">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-lato text-[0.62rem] tracking-[0.15em] uppercase text-ivory/40 hover:text-gold transition-colors duration-300"
          >
            {s.label}
          </a>
        ))}
      </div>

      <span className="font-lato text-[0.6rem] tracking-wide text-ivory/22">
        © {new Date().getFullYear()} Charlotte et Claire. Tous droits réservés.
      </span>
    </footer>
  );
}
