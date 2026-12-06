"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Wordmark } from "./Brand";
import { ENTRIES, PEOPLE } from "@/lib/derive";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["45%", "0%"]);
  return (
    <footer ref={ref} className="foot" data-tone data-dark>
      <div className="foot__cols">
        <p>Isang proyekto ng BSCS 1-3, 2026. {ENTRIES.length} na salita mula sa {PEOPLE.length} na estudyante.</p>
        <nav aria-label="Iba pa">
          <a href="#itaas">Bumalik sa itaas</a>
        </nav>
        <p className="credit">Created by <a href="https://rylsher.dev" target="_blank" rel="noopener">Rylsher</a></p>
      </div>
      <div className="foot__mark"><motion.div style={{ y }}><Wordmark /></motion.div></div>
    </footer>
  );
}
