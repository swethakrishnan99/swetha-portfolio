import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Roles from "@/components/Roles";
import Stavoz from "@/components/Stavoz";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Nav />
           <main id="top">
        <Hero />
        <Marquee />
        <Reveal><Roles /></Reveal>
        <Reveal><Stavoz /></Reveal>
        <Reveal><Experience /></Reveal>
        <Reveal><Contact /></Reveal>
      </main>
      <Footer />
    </>
  );
}