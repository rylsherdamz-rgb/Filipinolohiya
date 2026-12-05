"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { Wordmark } from "./Brand";
import { useScrollTo } from "./scroll";

const LINKS = [
  { id: "kuwento", label: "Kuwento" },
  { id: "salita", label: "Mga salita" },
  { id: "klase", label: "Ang klase" },
] as const;
const ease = [0.2, 0, 0, 1] as const;

export default function Header() {
  const { scrollY } = useScroll();
  const lenis = useLenis();
  const scrollTo = useScrollTo();
  const [dark, setDark] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);

  // light pills over blue sections, ink over paper: read the section right under the header
  const readTone = () => {
    const y = 34, el = document.elementsFromPoint(window.innerWidth / 2, y)
      .find(n => !n.closest(".top"))?.closest("[data-tone]");
    if (el) setDark(el.hasAttribute("data-dark"));
  };
  useEffect(() => {
    readTone();
    window.addEventListener("scroll", readTone, { passive: true });
    window.addEventListener("resize", readTone);
    return () => { window.removeEventListener("scroll", readTone); window.removeEventListener("resize", readTone); };
  }, []);

  // out of the way while reading down, back as soon as the reader scrolls up
  useMotionValueEvent(scrollY, "change", v => {
    const prev = scrollY.getPrevious() ?? 0;
    if (Math.abs(v - prev) < 4) return;
    setHidden(v > prev && v > 240);
  });

  // which section is being read
  useEffect(() => {
    const io = new IntersectionObserver(items => {
      items.forEach(it => { if (it.isIntersecting) setActive(it.target.id); });
    }, { rootMargin: "-45% 0px -54% 0px" });
    ["itaas", ...LINKS.map(l => l.id), "wrapped"].forEach(id => {
      const el = document.getElementById(id); if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // the full-screen menu holds the page still and closes on Escape
  useEffect(() => {
    if (!menu) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    document.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menu, lenis]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenu(false);
    requestAnimationFrame(() => scrollTo(id));
  };

  return (
    <>
      <header className={`top${dark ? " is-dark" : ""}${hidden && !menu ? " is-hidden" : ""}`}>
        <a href="#itaas" onClick={go("itaas")} className="pill top__home" aria-label="Filipinolohiya, bumalik sa itaas">
          <Wordmark />
        </a>
        <nav className="pill top__nav" aria-label="Mga bahagi">
          {LINKS.map(l => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} aria-current={active === l.id ? "true" : undefined}>
              {active === l.id && <motion.span layoutId="top-ind" className="top__ind" transition={{ duration: 0.45, ease }} />}
              <span>{l.label}</span>
            </a>
          ))}
          <a href="#wrapped" onClick={go("wrapped")} className="top__cta" aria-current={active === "wrapped" ? "true" : undefined}>
            Wrapped mo
          </a>
        </nav>
        <button type="button" className="pill top__menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(true)}>
          <span>Menu</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16M4 15h16" /></svg>
        </button>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div id="menu" className="menu" role="dialog" aria-modal="true" aria-label="Menu" data-dark
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease }}>
            <div className="menu__top">
              <Wordmark />
              <button type="button" className="menu__close" onClick={() => setMenu(false)} autoFocus>Isara</button>
            </div>
            <nav aria-label="Mga bahagi">
              <ol>
                {[...LINKS, { id: "wrapped", label: "Wrapped mo" }].map((l, i) => (
                  <motion.li key={l.id} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease }}>
                    <a href={`#${l.id}`} onClick={go(l.id)} aria-current={active === l.id ? "true" : undefined}>
                      <span className="menu__n">{String(i + 1).padStart(2, "0")}</span>{l.label}
                    </a>
                  </motion.li>
                ))}
              </ol>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
