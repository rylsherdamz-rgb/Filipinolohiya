"use client";
import SmoothScroll from "./SmoothScroll";
import { WhoProvider } from "./who";
import Header from "./Header";
import Hero from "./Hero";
import ClassStory from "./ClassStory";
import Gallery from "./Gallery";
import Glossary from "./Glossary";
import Wrapped from "./Wrapped";
import Klase from "./Klase";
import Footer from "./Footer";

export default function Site() {
  return (
    <WhoProvider>
      <SmoothScroll>
        <a className="skip" href="#salita">Lumaktaw sa mga salita</a>
        <Header />
        <main>
          <Hero />
          <ClassStory />
          <Gallery />
          <Glossary />
          <Wrapped />
          <Klase />
        </main>
        <Footer />
      </SmoothScroll>
    </WhoProvider>
  );
}
