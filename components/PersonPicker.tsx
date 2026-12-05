"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PEOPLE } from "@/lib/derive";
import { useWho } from "./who";

/* A searchable name picker (combobox + listbox), styled to the brand.
   Arrow keys move, Enter picks, Escape closes; typing filters. */
export default function PersonPicker() {
  const { who, setWho } = useWho();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? PEOPLE.filter(p => p.name.toLowerCase().includes(s)) : PEOPLE;
  }, [q]);

  useEffect(() => { setActive(0); }, [q]);
  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const close = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const pick = (pid: number) => { setWho(pid); setOpen(false); setQ(""); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(a => Math.min(shown.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(a => Math.max(0, a - 1)); }
    else if (e.key === "Enter" && shown[active]) { e.preventDefault(); pick(shown[active].id); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
  };

  return (
    <div className="picker" ref={root}>
      <span className="picker__label" id={`${id}-l`}>Sino ka?</span>
      <button type="button" className="picker__btn" aria-haspopup="listbox" aria-expanded={open}
        aria-labelledby={`${id}-l ${id}-v`} onClick={() => setOpen(o => !o)}>
        <span id={`${id}-v`} className={who ? "" : "is-empty"}>{who ? who.name : "Pumili ng pangalan"}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className={open ? "is-open" : ""}><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="picker__pop" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}>
            <input ref={input} className="picker__search" type="text" value={q} onChange={e => setQ(e.target.value)} onKeyDown={onKey}
              placeholder="I-type ang pangalan" role="combobox" aria-expanded="true" aria-controls={`${id}-list`}
              aria-activedescendant={shown[active] ? `${id}-o${shown[active].id}` : undefined} aria-label="Hanapin ang pangalan" autoComplete="off" />
            <ul className="picker__list" id={`${id}-list`} role="listbox" ref={list} aria-label="Mga estudyante" data-lenis-prevent>
              {shown.map((p, i) => (
                <li key={p.id} id={`${id}-o${p.id}`} role="option" data-i={i}
                  aria-selected={who?.id === p.id} className={i === active ? "is-active" : ""}
                  onPointerEnter={() => setActive(i)} onClick={() => pick(p.id)}>
                  {p.name}
                </li>
              ))}
              {!shown.length && <li className="picker__none" role="presentation">Walang tumugma.</li>}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
