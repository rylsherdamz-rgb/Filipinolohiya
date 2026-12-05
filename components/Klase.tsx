"use client";
import { motion, useReducedMotion } from "motion/react";
import { PEOPLE } from "@/lib/derive";

export default function Klase() {
  const reduce = useReducedMotion();
  return (
    <section className="klase" id="klase" data-tone aria-labelledby="klase-h">
      <div className="klase__head">
        <p className="kicker">Ang klase</p>
        <h2 id="klase-h">{PEOPLE.length} na estudyante, tig-tatlong salita.</h2>
        <p className="lead">Ang buong BSCS 1-3, at ang tatlong salitang pinili ng bawat isa.</p>
      </div>
      <ol className="klase__list">
        {PEOPLE.map((p, i) => (
          <motion.li key={p.id}
            initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -5% 0px" }} transition={{ duration: 0.5, delay: (i % 3) * 0.06, ease: [0.2, 0, 0, 1] }}>
            <span className="klase__n">{String(i + 1).padStart(2, "0")}</span>
            <span className="klase__name">{p.name}</span>
            <span className="klase__words">
              {p.words.map(w => <span key={w}>{w}</span>)}
            </span>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
