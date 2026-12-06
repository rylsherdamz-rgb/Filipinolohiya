"use client";
import SmoothScroll from "./SmoothScroll";
import Header from "./Header";
import Hero from "./Hero";
import Glossary from "./Glossary";
import Klase from "./Klase";
import Footer from "./Footer";
import Dots from "./Dots";

export default function Site() {
  return (
    <SmoothScroll>
      <a className="skip" href="#salita">Lumaktaw sa mga salita</a>
      <Header />
      <Dots />
      <main>
        <Hero />
        <Glossary />
        <Klase />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
