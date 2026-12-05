"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react";
import { ENTRIES, PEOPLE, E, CATS, joinNames } from "@/lib/derive";
import { Caret, Wordmark } from "./Brand";

/* deterministic scatter, so the static HTML and the browser agree */
function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/* terms short enough to fill the screen without wrapping badly */
const POOL = ENTRIES.filter(e => e.term.length <= 13 && e.def.length <= 120);
const toPair = (t: string) => ({
  term: t, cat: CATS[E[t].cat], def: E[t].def, note: `Pinili ni ${joinNames(E[t].by.map(p => p.name))}`,
});
type Pair = ReturnType<typeof toPair>;
type Word = { t: string; x: number; y: number };

/* three terms and three depths of drifting words, drawn from a seed */
function draw(seed: number) {
  const r = rng(seed);
  const picked = new Set<string>();
  while (picked.size < 3) picked.add(POOL[Math.floor(r() * POOL.length)].term);
  const layers: Word[][] = [0, 1, 2].map(() => Array.from({ length: 16 }, () => ({
    t: POOL[Math.floor(r() * POOL.length)].term, x: r() * 92, y: r() * 150,
  })));
  return { pairs: [...picked].map(toPair), layers };
}
const SPEED = ["-25%", "-55%", "-95%"];

function Layer({ p, depth, words }: { p: MotionValue<number>; depth: number; words: Word[] }) {
  const y = useTransform(p, [0, 1], ["0%", SPEED[depth]]);
  return (
    <motion.div className={`drift drift--${depth}`} style={{ y }} aria-hidden="true">
      {words.map((w, i) => (
        <span key={i} style={{ left: `${w.x}%`, top: `${w.y}%` }}>{w.t}</span>
      ))}
    </motion.div>
  );
}

function Letter({ ch, p, from, to }: { ch: string; p: MotionValue<number>; from: number; to: number }) {
  const y = useTransform(p, [from, to], ["105%", "0%"]);
  const rotate = useTransform(p, [from, to], [10, 0]);
  return <motion.span style={{ y, rotate }}>{ch}</motion.span>;
}

function PairView({ p, i, pair }: { p: MotionValue<number>; i: number; pair: Pair }) {
  const a = 0.15 + i * 0.26, b = a + 0.26;
  const opacity = useTransform(p, [a, a + 0.02, b - 0.04, b], [0, 1, 1, 0]);
  const exitY = useTransform(p, [b - 0.04, b], [0, -60]);
  // the caret marks the field, the term rises letter by letter, then its meaning
  const labelO = useTransform(p, [a, a + 0.03], [0, 1]);
  const labelY = useTransform(p, [a, a + 0.03], [24, 0]);
  const defO = useTransform(p, [a + 0.06, a + 0.09], [0, 1]);
  const defY = useTransform(p, [a + 0.06, a + 0.09], [30, 0]);
  const noteO = useTransform(p, [a + 0.08, a + 0.11], [0, 1]);
  const chars = [...pair.term];
  const step = 0.035 / chars.length;
  return (
    <motion.div className="pair" style={{ opacity, y: exitY }} aria-hidden="true">
      <div className="pair__to">
        <motion.p className="pair__label" style={{ opacity: labelO, y: labelY }}>
          <Caret />{pair.cat}
        </motion.p>
        <p className="pair__term">
          {chars.map((ch, k) => (
            <Letter key={k} ch={ch} p={p} from={a + 0.01 + k * step} to={a + 0.05 + k * step} />
          ))}
        </p>
        <motion.p className="pair__def" style={{ opacity: defO, y: defY }}>{pair.def}</motion.p>
        <motion.p className="pair__note" style={{ opacity: noteO }}>{pair.note}</motion.p>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // the same fixed set renders on the server; each visit then draws its own,
  // and a new set is drawn every time the reader comes back to the top
  const [set, setSet] = useState(() => draw(11));
  const passed = useRef(false);
  useEffect(() => { setSet(draw(1 + Math.floor(Math.random() * 2147483646))); }, []);
  useMotionValueEvent(p, "change", v => {
    if (v > 0.6) passed.current = true;
    if (v <= 0.01 && passed.current) {
      passed.current = false;
      setSet(draw(1 + Math.floor(Math.random() * 2147483646)));
    }
  });

  const introO = useTransform(p, [0, 0.08, 0.13], [1, 1, 0]);
  const introY = useTransform(p, [0, 0.13], [0, -90]);
  const cueO = useTransform(p, [0, 0.04], [1, 0]);
  const sunY = useTransform(p, [0, 1], ["55%", "0%"]);
  const sunS = useTransform(p, [0, 1], [0.8, 1.3]);

  const intro = (
    <div className="hero__intro">
      <h1><Wordmark className="hero__wm" /></h1>
      <p className="hero__line">
        {ENTRIES.length} na salitang teknikal, pinili at ipinaliwanag ng {PEOPLE.length} na estudyante ng BSCS 1-3.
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

  return (
    <section ref={ref} className="hero" data-tone data-dark id="itaas">
      <div className="hero__stage">
        <div className="hero__drifts">{set.layers.map((w, d) => <Layer key={d} p={p} depth={d} words={w} />)}</div>
        <motion.div className="hero__glow" style={{ y: sunY, scale: sunS }} aria-hidden="true" />
        <motion.div style={{ opacity: introO, y: introY }} className="hero__introwrap">{intro}</motion.div>
        {set.pairs.map((pair, i) => <PairView key={pair.term} p={p} i={i} pair={pair} />)}
        <motion.p className="hero__cue" style={{ opacity: cueO }} aria-hidden="true">
          <Caret />Mag-scroll
        </motion.p>
      </div>
    </section>
  );
}
