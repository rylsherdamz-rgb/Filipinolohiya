"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react";
import { ENTRIES, PEOPLE, CATS, joinNames, type Entry } from "@/lib/derive";
import { Caret, Wordmark } from "./Brand";
import { useScrollTo } from "./scroll";

/* deterministic shuffle, so the static HTML and the browser agree */
function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const N = ENTRIES.length;
/* scroll budget, in screens: a short intro, then each word gets its own stretch */
const INTRO = 0.8, PER = 0.95, U = INTRO + N * PER;
const pad = (n: number) => String(n).padStart(3, "0");

type Word = { t: string; x: number; y: number };

/* every word, in a new order per visit */
function draw(seed: number) {
  const r = rng(seed);
  const order = ENTRIES.map(e => e);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  return { order };
}
/* three depths of drifting words: fixed, so the first paint never jumps when the order reshuffles */
const LAYERS: Word[][] = (() => {
  const r = rng(7);
  return [0, 1, 2].map(() => Array.from({ length: 16 }, () => ({
    t: ENTRIES[Math.floor(r() * N)].term, x: r() * 92, y: r() * 48,
  })));
})();
/* screens of drift per screen scrolled: far words crawl, near words outrun the scroll */
const SPEED = [0.45, 0.9, 1.6];

/* each layer is two identical screen-tall tiles, so it loops without a seam */
function Layer({ p, depth, words }: { p: MotionValue<number>; depth: number; words: Word[] }) {
  const y = useTransform(p, v => `${-((v * U * SPEED[depth]) % 1) * 50}%`);
  return (
    <motion.div className={`drift drift--${depth}`} style={{ y }} aria-hidden="true">
      {[0, 50].flatMap(off => words.map((w, i) => (
        <span key={`${off}-${i}`} style={{ left: `${w.x}%`, top: `${w.y + off}%` }}>{w.t}</span>
      )))}
    </motion.div>
  );
}

function Letter({ ch, p, from, to }: { ch: string; p: MotionValue<number>; from: number; to: number }) {
  const y = useTransform(p, [from, to], ["108%", "0%"]);
  const rotate = useTransform(p, [from, to], [12, 0]);
  return <motion.span style={{ y, rotate }}>{ch}</motion.span>;
}

/* one word: field, the term rising letter by letter, its meaning, who chose it */
function WordView({ p, i, e }: { p: MotionValue<number>; i: number; e: Entry }) {
  const a = (INTRO + i * PER) / U, w = PER / U, b = a + w;
  const at = (f: number) => a + f * w;
  const opacity = useTransform(p, [a, at(0.06), at(0.86), b], [0, 1, 1, 0]);
  const exitY = useTransform(p, [at(0.86), b], [0, -70]);
  const labelO = useTransform(p, [a, at(0.1)], [0, 1]);
  const labelY = useTransform(p, [a, at(0.1)], [24, 0]);
  const defO = useTransform(p, [at(0.24), at(0.36)], [0, 1]);
  const defY = useTransform(p, [at(0.24), at(0.36)], [30, 0]);
  const noteO = useTransform(p, [at(0.32), at(0.44)], [0, 1]);
  const chars = [...e.term];
  const step = (0.16 * w) / chars.length;
  return (
    <motion.div className="pair" style={{ opacity, y: exitY }} aria-hidden="true">
      <div className="pair__to">
        <motion.p className="pair__label" style={{ opacity: labelO, y: labelY }}>
          <Caret />{CATS[e.cat]}
        </motion.p>
        <p className={`pair__term${e.term.length > 12 ? " is-long" : ""}`}>
          {chars.map((ch, k) => (
            <Letter key={k} ch={ch} p={p} from={at(0.04) + k * step} to={at(0.18) + k * step} />
          ))}
        </p>
        <motion.p className="pair__def" style={{ opacity: defO, y: defY }}>{e.def}</motion.p>
        <motion.p className="pair__note" style={{ opacity: noteO }}>Pinili ni {joinNames(e.by.map(x => x.name))}</motion.p>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const scrollTo = useScrollTo();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // a fixed order renders on the server; each visit then shuffles its own,
  // and reshuffles every time the reader comes back to the top
  const [set, setSet] = useState(() => draw(11));
  const [at, setAt] = useState(-1);
  const passed = useRef(false);
  useEffect(() => { setSet(draw(1 + Math.floor(Math.random() * 2147483646))); }, []);
  const place = (v: number) => setAt(Math.min(N - 1, Math.floor((v * U - INTRO) / PER)));
  // also on native scroll, so a jump (anchor, skip button) never leaves the stage empty
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current; if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      place(Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useMotionValueEvent(p, "change", v => {
    place(v);
    if (v > 0.05) passed.current = true;
    if (v <= 0.002 && passed.current) {
      passed.current = false;
      setSet(draw(1 + Math.floor(Math.random() * 2147483646)));
    }
  });

  const introEnd = INTRO / U;
  const introO = useTransform(p, [0, introEnd * 0.6, introEnd], [1, 1, 0]);
  const introY = useTransform(p, [0, introEnd], [0, -90]);
  const cueO = useTransform(p, [0, introEnd * 0.4], [1, 0]);
  const meterO = useTransform(p, [introEnd * 0.8, introEnd], [0, 1]);
  const sunY = useTransform(p, [0, 1], ["55%", "0%"]);
  const sunS = useTransform(p, [0, 1], [0.8, 1.3]);

  const intro = (
    <div className="hero__intro">
      <h1><Wordmark className="hero__wm" /></h1>
      <p className="hero__line">
        {N} na salitang teknikal, pinili at ipinaliwanag ng {PEOPLE.length} na estudyante ng BSCS 1-3.
      </p>
    </div>
  );

  if (reduce) {
    return (
      <section className="hero hero--still" data-tone data-dark id="itaas">
        <div className="hero__stage">{intro}</div>
      </section>
    );
  }

  // only the word on screen and its neighbours exist, so 158 words stay light
  const near = [at - 1, at, at + 1].filter(i => i >= 0 && i < N);
  if (at < 1) near.unshift(0);

  return (
    <section ref={ref} className="hero" data-tone data-dark id="itaas" style={{ height: `${(U + 1) * 100}svh` }}>
      <div className="hero__stage">
        <div className="hero__drifts">{LAYERS.map((w, d) => <Layer key={d} p={p} depth={d} words={w} />)}</div>
        <motion.div className="hero__glow" style={{ y: sunY, scale: sunS }} aria-hidden="true" />
        <motion.div style={{ opacity: introO, y: introY }} className="hero__introwrap">{intro}</motion.div>
        {[...new Set(near)].map(i => <WordView key={set.order[i].term} p={p} i={i} e={set.order[i]} />)}
        <motion.p className="hero__cue" style={{ opacity: cueO }} aria-hidden="true">
          <Caret />Mag-scroll
        </motion.p>
        <motion.div className="hero__meter" style={{ opacity: meterO }}>
          <span className="hero__count" aria-hidden="true">{pad(Math.max(1, at + 1))} / {N}</span>
          {at >= 0 && <Link className="hero__open" href={`/salita/${set.order[at].slug}/`}>Buksan ang “{set.order[at].term}”</Link>}
          <button type="button" className="hero__skip" onClick={() => scrollTo("salita")}>Laktawan</button>
        </motion.div>
      </div>
    </section>
  );
}
