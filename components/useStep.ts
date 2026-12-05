"use client";
import { useEffect, useRef, useState } from "react";

/* Which step card is crossing the middle of the screen. */
export function useStep(count: number) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [step, setStep] = useState(0);
  useEffect(() => {
    // on phones the graphic fills the top of the screen, so read the card at three-quarters down
    const phone = window.matchMedia("(max-width: 999px)").matches;
    const io = new IntersectionObserver(items => {
      items.forEach(it => { if (it.isIntersecting) setStep(Number((it.target as HTMLElement).dataset.step)); });
    }, { rootMargin: phone ? "-76% 0px -23% 0px" : "-50% 0px -50% 0px" });
    refs.current.slice(0, count).forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, [count]);
  const bind = (i: number) => ({ ref: (el: HTMLElement | null) => { refs.current[i] = el; }, "data-step": i });
  return { step, bind };
}
