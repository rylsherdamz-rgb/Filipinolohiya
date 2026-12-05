"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { E, CATS, joinNames } from "@/lib/derive";
import { Caret } from "./Brand";

const PICKS = ["Motherboard", "Kernel", "Queue", "Hyperlink", "Inheritance", "Deadlock", "Heap", "Spaghetti Code", "Phishing", "GIGO"]
  .filter(t => E[t]);
const TONES = ["dagat", "papel", "langit", "araw"];

function Card({ term, i }: { term: string; i: number }) {
  const e = E[term];
  return (
    <article className={`card card--${TONES[i % TONES.length]}`}>
      <header className="card__top">
        <span>{String(i + 1).padStart(2, "0")} / {String(PICKS.length).padStart(2, "0")}</span>
        <span>{CATS[e.cat]}</span>
      </header>
      <div className="card__word">
        <Caret className="card__caret" />
        <p className="card__term">{e.term}</p>
      </div>
      <footer className="card__foot">
        <p className="card__def">{e.def}</p>
        <p className="card__by">Pinili ni {joinNames(e.by.map(b => b.name))}</p>
      </footer>
    </article>
  );
}

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [dist, setDist] = useState(0);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, v => -v * dist);

  // how far the row must travel: its width less one screen
  useEffect(() => {
    const measure = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);

  const lead = (
    <div className="gallery__lead">
      <p className="kicker">Sampung salita</p>
      <h2>Mga salitang araw-araw nating naririnig.</h2>
      <p className="lead">Mula motherboard hanggang spaghetti code: ilan sa mga salitang pinili ng klase, sa sarili nilang paliwanag.</p>
    </div>
  );

  if (reduce) {
    return (
      <section className="gallery gallery--still" data-tone aria-label="Sampung salita">
        <div className="gallery__row">{lead}{PICKS.map((t, i) => <Card key={t} term={t} i={i} />)}</div>
      </section>
    );
  }

  return (
    <section ref={ref} className="gallery" data-tone style={{ height: `calc(${dist}px + 100svh)` }} aria-label="Sampung salita">
      <div className="gallery__sticky">
        <motion.div ref={track} className="gallery__row" style={{ x }}>
          {lead}
          {PICKS.map((t, i) => <Card key={t} term={t} i={i} />)}
        </motion.div>
      </div>
    </section>
  );
}
