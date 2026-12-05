"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Wordmark } from "./Brand";

const LINKS = [
  ["#kuwento", "Kuwento"],
  ["#salita", "Mga salita"],
  ["#wrapped", "Wrapped mo"],
  ["#klase", "Ang klase"],
] as const;

export default function Header() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [dark, setDark] = useState(true);

  // the header reads the section under it: light text over blue, ink over paper
  useEffect(() => {
    const io = new IntersectionObserver(items => {
      items.forEach(it => { if (it.isIntersecting) setDark(it.target.hasAttribute("data-dark")); });
    }, { rootMargin: "0px 0px -96% 0px" });
    document.querySelectorAll("[data-tone]").forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <header className={`top ${dark ? "is-dark" : ""}`}>
      <a href="#" className="top__home" aria-label="Filipinolohiya, bumalik sa itaas"><Wordmark /></a>
      <nav aria-label="Mga bahagi">
        {LINKS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <motion.span className="top__bar" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  );
}
