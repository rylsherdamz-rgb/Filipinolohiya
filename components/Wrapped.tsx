"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "motion/react";
import { PEOPLE, E, CATS, DOUBLES, typeOf, joinNames, type Entry } from "@/lib/derive";
import { downloadCard } from "@/lib/share";
import { Caret } from "./Brand";
import { useWho } from "./who";
import PersonPicker from "./PersonPicker";

const DEPTH = [40, 120, 70];
const ease = [0.2, 0, 0, 1] as const;

function WordCard({ e, i, p }: { e: Entry; i: number; p: MotionValue<number> }) {
  const y = useTransform(p, [0, 1], [DEPTH[i], -DEPTH[i]]);
  return (
    <motion.li className="wcard" style={{ y }}
      initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease }}>
      <p className="wcard__n">{String(i + 1).padStart(2, "0")} · {CATS[e.cat]}</p>
      <Caret className="wcard__caret" />
      <p className="wcard__term">{e.term}</p>
      <p className="wcard__def">{e.def}</p>
    </motion.li>
  );
}

export default function Wrapped() {
  const ref = useRef<HTMLElement>(null);
  const { who, setWho } = useWho();
  const reduce = useReducedMotion();
  const [saving, setSaving] = useState<"" | "busy" | "done" | "fail">("");
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const still = useTransform(p, () => 0);

  const t = who ? typeOf(who) : null;
  const kin = who && t ? PEOPLE.filter(x => x.id !== who.id && typeOf(x).cat === t.cat) : [];
  const twin = who?.words.map(w => ({ e: E[w], p: E[w].by.find(x => x.id !== who.id) })).find(x => x.p);

  const save = async () => {
    if (!who || saving === "busy") return;
    setSaving("busy");
    try { await downloadCard(who); setSaving("done"); } catch { setSaving("fail"); }
    setTimeout(() => setSaving(""), 2200);
  };

  return (
    <section ref={ref} className="wrapped" id="wrapped" data-tone data-dark aria-labelledby="wrapped-h">
      <div className="wrapped__head">
        <p className="kicker">Wrapped</p>
        <h2 id="wrapped-h">Ang taon mo, sa tatlong salita.</h2>
        <PersonPicker />
      </div>

      <AnimatePresence mode="wait">
        {who && t ? (
          <motion.div key={who.id} className="wrapped__body"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: reduce ? 0 : 0.4 }}>
            <p className="wrapped__name" aria-live="polite">
              {who.name.split(" ").map((w, i) => (
                <span key={i} className="mask"><motion.span initial={{ y: "105%" }} animate={{ y: "0%" }}
                  transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : i * 0.08, ease }}>{w}</motion.span></span>
              ))}
            </p>
            <ol className="wrapped__words">
              {who.words.map((w, i) => <WordCard key={w} e={E[w]} i={i} p={reduce ? still : p} />)}
            </ol>
            <div className="wrapped__type">
              <p className="kicker">Ang uri mo</p>
              <p className="wrapped__typename">{t.name}</p>
              <p>{t.line}</p>
              <p className="wrapped__kin">
                {kin.length
                  ? `Kapareho mo: ${joinNames(kin.slice(0, 4).map(k => k.first))}${kin.length > 4 ? ` at ${kin.length - 4} pa` : ""}.`
                  : "Ikaw lang ang ganito sa buong klase."}
              </p>
              {twin?.p && (
                <p className="wrapped__twin">
                  Pinili rin ni {twin.p.first} ang “{twin.e.term}”. Isa ito sa {DOUBLES.length} lang na salitang dalawang beses napili.
                </p>
              )}
            </div>
            <div className="wrapped__act">
              <button type="button" className="btn btn--araw" onClick={save} disabled={saving === "busy"}>
                {{ "": "I-save bilang larawan", busy: "Ginagawa…", done: "Na-save na", fail: "Hindi na-save. Subukan ulit." }[saving]}
              </button>
              <button type="button" className="btn btn--line" onClick={() => setWho(null)}>Hindi ako ito</button>
            </div>
          </motion.div>
        ) : (
          <motion.p key="none" className="wrapped__empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            Pumili ng pangalan sa itaas, o hanapin ang pangalan mo sa listahan ng klase sa ibaba.
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  );
}
