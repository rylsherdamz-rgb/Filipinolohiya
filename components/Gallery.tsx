"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, useReducedMotion } from "motion/react";
import { E, CATS, joinNames, type Entry } from "@/lib/derive";
import { Caret } from "./Brand";

/* the words you hear every day in the Philippines, as one sideways row */
const COMMON = [
  "Computer", "Software", "Hardware", "Motherboard", "RAM", "Storage", "Website", "AI", "Hacker",
  "Phishing", "Malware", "Cybersecurity", "Cloud Computing", "Bandwidth", "Boot", "Error", "UPS",
  "Ethernet", "IP Address", "Coding", "Troubleshoot", "Operating System", "System Overheating", "FAQ", "Dokumento",
].filter(t => E[t]).map(t => E[t]);
const N = COMMON.length;
const TONES = ["dagat", "papel", "langit", "araw"];
const pad = (n: number) => String(n).padStart(2, "0");

function Card({ e, i }: { e: Entry; i: number }) {
  return (
    <article className={`card card--${TONES[i % TONES.length]}`}>
      <header className="card__top">
        <span>{pad(i + 1)} / {N}</span>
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
  const [at, setAt] = useState(0);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, v => -v * dist);
  const bar = useSpring(p, { stiffness: 140, damping: 30, restDelta: 0.001 });

  // which word is passing the middle of the screen
  useMotionValueEvent(p, "change", v => setAt(Math.min(N - 1, Math.max(0, Math.round(v * (N - 1))))));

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
      <p className="kicker">Araw-araw</p>
      <h2>Mga salitang naririnig natin araw-araw.</h2>
      <p className="lead">Sa bahay, sa computer shop, sa balita: {N} salitang teknikal na bahagi na ng ating pananalita, sa paliwanag ng klase.</p>
    </div>
  );

  if (reduce) {
    return (
      <section className="gallery gallery--still" id="mga-salita" data-tone aria-label="Mga salitang araw-araw">
        <div className="gallery__row">{lead}{COMMON.map((e, i) => <Card key={e.term} e={e} i={i} />)}</div>
      </section>
    );
  }

  return (
    <section ref={ref} className="gallery" id="mga-salita" data-tone style={{ height: `calc(${dist}px + 100svh)` }} aria-label="Mga salitang araw-araw">
      <div className="gallery__sticky">
        <motion.div ref={track} className="gallery__row" style={{ x }}>
          {lead}
          {COMMON.map((e, i) => <Card key={e.term} e={e} i={i} />)}
        </motion.div>
        <div className="gallery__meter" aria-hidden="true">
          <span className="gallery__letter">{COMMON[at].letter}</span>
          <span className="gallery__track"><motion.span style={{ scaleX: bar }} /></span>
          <span className="gallery__count">{pad(at + 1)} / {N}</span>
        </div>
      </div>
    </section>
  );
}
