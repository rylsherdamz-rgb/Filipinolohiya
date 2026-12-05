"use client";
import { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { PEOPLE, ENTRIES, DOUBLES, CAT_COUNTS, E, joinNames } from "@/lib/derive";
import { useStep } from "./useStep";

const W = 600, H = 640;
const PICKS = PEOPLE.flatMap(p => p.words.map((term, j) => ({ key: `${p.id}-${j}`, p: p.id, j, term })));
const ALPHA = new Map(ENTRIES.map((e, i) => [e.term, i]));
const ROW = new Map(CAT_COUNTS.map((c, i) => [c.k, i]));
const IN_CAT = new Map<string, number>();
CAT_COUNTS.forEach(c => ENTRIES.filter(e => e.cat === c.k).forEach((e, k) => IN_CAT.set(e.term, k)));
const IS_DOUBLE = new Set(DOUBLES.map(d => d.term));
const TOP = CAT_COUNTS[0];

type Dot = { cx: number; cy: number; r: number; opacity: number };

function place(step: number, pick: (typeof PICKS)[number]): Dot {
  const e = E[pick.term];
  if (step <= 1) {
    const col = pick.p % 9, row = Math.floor(pick.p / 9);
    const x = W / 2 + (col - 4) * 58, y = H / 2 + (row - 2.5) * 62;
    if (step === 0) return { cx: x, cy: y, r: 15, opacity: 1 };
    const a = (pick.j * 120 - 90) * Math.PI / 180;
    return { cx: x + Math.cos(a) * 12, cy: y + Math.sin(a) * 12, r: 7, opacity: 1 };
  }
  if (step === 2) {
    const i = ALPHA.get(pick.term)!, col = i % 14, row = Math.floor(i / 14);
    return { cx: W / 2 + (col - 6.5) * 39, cy: H / 2 + (row - 5.5) * 42, r: IS_DOUBLE.has(pick.term) ? 13 : 9, opacity: 1 };
  }
  const ci = ROW.get(e.cat)!, k = IN_CAT.get(pick.term)!;
  const perLine = 40;
  return {
    cx: 36 + (k % perLine) * 13.4,
    cy: 46 + ci * 60 + 26 + Math.floor(k / perLine) * 13,
    r: 5.2,
    opacity: step === 4 && e.cat !== TOP.k ? 0.18 : 1,
  };
}

const STEPS = [
  { k: "Ang klase", t: <>Ito ang BSCS 1-3: <b>{PEOPLE.length} na estudyante.</b> Isang tuldok, isang tao.</> },
  { k: "Tatlong salita", t: <>Bawat isa ay pumili ng <b>tatlong salitang teknikal</b> at ipinaliwanag ito sa sariling salita. Lahat-lahat, {PICKS.length} na pili.</> },
  { k: "Magkapareho", t: <>May {DOUBLES.length} na salitang <b>dalawang beses napili</b>: {joinNames(DOUBLES.map(d => d.term))}. Kaya {ENTRIES.length} ang magkakaibang salita.</> },
  { k: "Ayon sa larangan", t: <>Kapag pinagsama-sama ayon sa larangan, makikita kung saan nakatutok ang klase.</> },
  { k: "Ang pinakamarami", t: <>Pinakamarami ang <b>{TOP.label}</b>: {TOP.n} sa {ENTRIES.length} na salita. Sumunod ang {CAT_COUNTS[1].label} ({CAT_COUNTS[1].n}) at {CAT_COUNTS[2].label} ({CAT_COUNTS[2].n}).</> },
];

export default function ClassStory() {
  const { step, bind } = useStep(STEPS.length);
  const reduce = useReducedMotion();
  const dots = useMemo(() => PICKS.map(pk => place(step, pk)), [step]);

  return (
    <section className="story" id="kuwento" data-tone aria-labelledby="kuwento-h">
      <h2 id="kuwento-h" className="sr-only">Ang kuwento ng klase</h2>
      <div className="story__graphic" aria-hidden="true">
        <svg viewBox={`0 0 ${W} ${H}`} className={`dots step-${step}`}>
          {CAT_COUNTS.map((c, i) => (
            <motion.text key={c.k} x={30} y={46 + i * 60 + 10} className={`dots__label${c.k === TOP.k ? " is-top" : ""}`}
              initial={false} animate={{ opacity: step >= 3 ? (step === 4 && c.k !== TOP.k ? 0.35 : 1) : 0 }}
              transition={{ duration: reduce ? 0 : 0.5, delay: step >= 3 && !reduce ? 0.35 : 0 }}>
              {c.label} <tspan className="dots__n">{c.n}</tspan>
            </motion.text>
          ))}
          {PICKS.map((pk, i) => {
            const d = dots[i];
            // moved with transforms (GPU), on one smooth curve, in a left-to-right wave
            return (
              <motion.circle key={pk.key} cx={0} cy={0}
                className={`dot${IS_DOUBLE.has(pk.term) ? " is-double" : ""}${E[pk.term].cat === TOP.k ? " is-top" : ""}`}
                initial={false} animate={{ x: d.cx, y: d.cy, r: d.r, opacity: d.opacity }}
                transition={reduce ? { duration: 0 } : { duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: (d.cx / W) * 0.35 + (d.cy / H) * 0.15 }} />
            );
          })}
        </svg>
      </div>
      <div className="story__steps">
        {STEPS.map((s, i) => (
          <div key={i} className={`step${step === i ? " is-on" : ""}`} {...bind(i)}>
            <div className="step__card">
              <p className="kicker">{String(i + 1).padStart(2, "0")} · {s.k}</p>
              <p className="step__text">{s.t}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
