"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ENTRIES, CAT_COUNTS, CATS, type Entry } from "@/lib/derive";
import type { CatKey } from "@/lib/data";
import { useWho } from "./who";
import { useScrollTo } from "./scroll";

export default function Glossary() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CatKey | "">("");
  const [letter, setLetter] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { who, setWho } = useWho();
  const scrollTo = useScrollTo();

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return ENTRIES.filter(e => (!cat || e.cat === cat) &&
      (!s || [e.term, e.def, CATS[e.cat], ...e.by.map(p => p.name)].join(" ").toLowerCase().includes(s)));
  }, [q, cat]);

  const groups = useMemo(() => {
    const m = new Map<string, Entry[]>();
    shown.forEach(e => { if (!m.has(e.letter)) m.set(e.letter, []); m.get(e.letter)!.push(e); });
    return [...m];
  }, [shown]);

  // "/" jumps to search, as on most reference sites
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/INPUT|SELECT|TEXTAREA/.test((document.activeElement as HTMLElement)?.tagName)) return;
      e.preventDefault();
      scrollTo("salita");
      setTimeout(() => input.current?.focus({ preventScroll: true }), 300);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [scrollTo]);

  // the A–Z bar marks the letter you are reading
  useEffect(() => {
    const io = new IntersectionObserver(items => {
      items.forEach(it => { if (it.isIntersecting) setLetter((it.target as HTMLElement).dataset.letter!); });
    }, { rootMargin: "-30% 0px -69% 0px" });
    list.current?.querySelectorAll("[data-letter]").forEach(g => io.observe(g));
    return () => io.disconnect();
  }, [groups]);

  const reset = () => { setQ(""); setCat(""); input.current?.focus(); };
  const openPerson = (id: number) => { setWho(id); scrollTo("wrapped"); };

  return (
    <section className="gloss" id="salita" data-tone aria-labelledby="salita-h">
      <div className="gloss__head">
        <p className="kicker">Ang glosaryo</p>
        <h2 id="salita-h">Lahat ng {ENTRIES.length} na salita.</h2>
        <p className="lead">Hanapin ayon sa salita, kahulugan o pangalan. Pindutin ang <kbd>/</kbd> para maghanap kahit saan.</p>
      </div>

      <div className="gloss__tools">
        <label className="search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
          <span className="sr-only">Hanapin</span>
          <input ref={input} type="search" value={q} onChange={e => setQ(e.target.value)}
            onKeyDown={e => { if (e.key === "Escape" && q) { e.stopPropagation(); setQ(""); } }}
            placeholder="Hanapin: salita, kahulugan o pangalan" autoComplete="off" />
        </label>
        <div className="chips" role="group" aria-label="Larangan">
          <button type="button" aria-pressed={cat === ""} onClick={() => setCat("")}>Lahat <span>{ENTRIES.length}</span></button>
          {CAT_COUNTS.map(c => (
            <button key={c.k} type="button" aria-pressed={cat === c.k} onClick={() => setCat(cat === c.k ? "" : c.k)}>
              {c.label} <span>{c.n}</span>
            </button>
          ))}
        </div>
        <p className="gloss__count" aria-live="polite">
          {shown.length === ENTRIES.length ? `${shown.length} na salita` : `${shown.length} sa ${ENTRIES.length}`}
        </p>
      </div>

      {groups.length > 1 && (
        <nav className="az" aria-label="Mga titik">
          {groups.map(([l]) => (
            <a key={l} href={`#titik-${l}`} aria-current={letter === l ? "true" : undefined}>{l}</a>
          ))}
        </nav>
      )}

      <div className="gloss__list" ref={list}>
        {!shown.length && (
          <div className="empty">
            <p className="empty__title">Walang tumugma{q ? ` sa “${q}”` : ""}.</p>
            <p>Subukan ang ibang baybay, o tingnan ang buong listahan.</p>
            <button type="button" className="btn btn--ink" onClick={reset}>Ipakita lahat</button>
          </div>
        )}
        {groups.map(([l, items]) => (
          <section key={l} className="group" id={`titik-${l}`} data-letter={l} aria-label={l}>
            <h3 className="group__letter">{l}</h3>
            <ul className="group__list">
              {items.map(e => {
                const mine = !!who && e.by.some(p => p.id === who.id);
                return (
                  <motion.li key={e.term} className={`entry${mine ? " is-mine" : ""}`}
                    initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}>
                    <p className="entry__head">
                      <b>{e.term}</b>
                    </p>
                    <p className="entry__def"><span className="entry__cat">{CATS[e.cat]}.</span> {e.def}</p>
                    <p className="entry__by">
                      {"Pinili ni "}
                      {e.by.map((p, j) => (
                        <span key={p.id}>{j > 0 && " at "}<button type="button" onClick={() => openPerson(p.id)}>{p.name}</button></span>
                      ))}
                    </p>
                  </motion.li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
