import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Charlotte et Claire — Tapissières Décораtrices à Nîmes",
  description:
    "Atelier de tapisserie d'ameublement et décoration intérieure à Nîmes. Réfection de mobilier, confection sur mesure, rideaux, décors muraux.",
  openGraph: {
    title: "Charlotte et Claire — Tapissières Décораtrices à Nîmes",
    description:
      "Réfection de mobilier, confection sur mesure, rideaux & décoration intérieure. Devis gratuit sous 48h.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${lato.variable}`}>
      <body>{children}</body>
    </html>
  );
}
