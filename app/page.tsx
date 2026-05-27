import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Atelier from "@/components/Atelier";
import Prestations from "@/components/Prestations";
import Gallery from "@/components/Gallery";
import Editeurs from "@/components/Editeurs";
import Devis from "@/components/Devis";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Atelier />
        <Prestations />
        <Gallery />
        <Editeurs />
        <Devis />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
