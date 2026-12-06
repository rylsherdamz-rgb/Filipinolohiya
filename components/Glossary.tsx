"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ENTRIES, CAT_COUNTS, CATS, type Entry } from "@/lib/derive";
import type { CatKey } from "@/lib/data";
import { useScrollTo } from "./scroll";

export default function Glossary() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CatKey | "">("");
  const [letter, setLetter] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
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
  // a name shows just that classmate's words
  const openPerson = (name: string) => { setCat(""); setQ(name); scrollTo("salita"); };

  return (
    <section className="gloss" id="salita" aria-labelledby="salita-h">
      <div className="gloss__band" data-tone>
      <div className="gloss__wrap">
      <div className="gloss__head">
        <div>
          <p className="kicker">Ang glosaryo</p>
          <h2 id="salita-h">Hanapin ang isang salita.</h2>
        </div>
        <p className="lead">Hanapin ayon sa salita, kahulugan o pangalan, o pindutin ang pangalan ng isang kaklase.</p>
      </div>

      <div className="gloss__tools">
        <div className="gloss__row">
        <label className="search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
          <span className="sr-only">Hanapin</span>
          <input ref={input} type="search" value={q} onChange={e => setQ(e.target.value)}
            onKeyDown={e => { if (e.key === "Escape" && q) { e.stopPropagation(); setQ(""); } }}
            placeholder="Salita, kahulugan o pangalan" autoComplete="off" />
          {!q && <kbd className="search__key" aria-hidden="true">/</kbd>}
        </label>
        <p className="gloss__count" aria-live="polite">
          <b>{shown.length}</b>{shown.length === ENTRIES.length ? " na salita" : ` sa ${ENTRIES.length}`}
        </p>
        </div>
        <div className="chips" role="group" aria-label="Larangan">
          <button type="button" aria-pressed={cat === ""} onClick={() => setCat("")}>Lahat <span>{ENTRIES.length}</span></button>
          {CAT_COUNTS.map(c => (
            <button key={c.k} type="button" aria-pressed={cat === c.k} onClick={() => setCat(cat === c.k ? "" : c.k)}>
              {c.label} <span>{c.n}</span>
            </button>
          ))}
        </div>
      </div>
      </div>
      </div>

      <div className="gloss__body t-blue" data-tone data-dark>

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
            <div className="group__side">
              <h3 className="group__letter">{l}</h3>
              <p className="group__n">{items.length} salita</p>
            </div>
            <ul className="group__list">
              {items.map(e => {
                return (
                  <li key={e.term} className="entry">
                    <p className="entry__head">
                      <Link href={`/salita/${e.slug}/`}><b>{e.term}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg></Link>
                      <span className="entry__cat">{CATS[e.cat]}</span>
                    </p>
                    <p className="entry__def">{e.def}</p>
                    <p className="entry__by">
                      {"Pinili ni "}
                      {e.by.map((p, j) => (
                        <span key={p.id}>{j > 0 && " at "}<button type="button" onClick={() => openPerson(p.name)}>{p.name}</button></span>
                      ))}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      </div>
    </section>
  );
}
