"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useScrollTo } from "./scroll";

/* the page in three stops: the scrolling words, the glossary, the class */
const STOPS = [
  { id: "itaas", label: "Simula" },
  { id: "salita", label: "Glosaryo" },
  { id: "klase", label: "Ang klase" },
] as const;

export default function Dots() {
  const scrollTo = useScrollTo();
  const [active, setActive] = useState<string>(STOPS[0].id);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const read = () => {
      const mid = window.innerHeight / 2;
      // the stop whose top has passed the middle of the screen
      let cur: string = STOPS[0].id;
      STOPS.forEach(s => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= mid) cur = s.id;
      });
      setActive(cur);
      // light dots over blue, navy dots over yellow: read what sits behind them
      const under = document.elementsFromPoint(window.innerWidth - 24, mid)
        .find(n => !n.closest(".dots"))?.closest("[data-tone]");
      if (under) setDark(under.hasAttribute("data-dark"));
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => { window.removeEventListener("scroll", read); window.removeEventListener("resize", read); };
  }, []);

  return (
    <nav className={`dots${dark ? " is-dark" : ""}`} aria-label="Mga bahagi ng pahina">
      <ol>
        {STOPS.map(s => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}
              onClick={e => { e.preventDefault(); scrollTo(s.id); }}>
              <span className="dots__label">{s.label}</span>
              <span className="dots__slot" aria-hidden="true">
                {active === s.id && (
                  <motion.span layoutId="dots-ind" className="dots__ind"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
