"use client";
import { useLenis } from "lenis/react";
import { useCallback } from "react";

/* Scroll to an element, through Lenis when it is running. */
export function useScrollTo() {
  const lenis = useLenis();
  return useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -56, duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [lenis]);
}
