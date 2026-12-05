"use client";
import SmoothScroll from "./SmoothScroll";
import Header from "./Header";
import Hero from "./Hero";
import Gallery from "./Gallery";
import Glossary from "./Glossary";
import Klase from "./Klase";
import Footer from "./Footer";

export default function Site() {
  return (
    <SmoothScroll>
      <a className="skip" href="#salita">Lumaktaw sa mga salita</a>
      <Header />
      <main>
        <Hero />
        <Gallery />
        <Glossary />
        <Klase />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
