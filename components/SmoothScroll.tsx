"use client";
import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

/* Eased, weighted scrolling. Off when the reader asks for less motion. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.09, anchors: { offset: -64 }, wheelMultiplier: 0.9 }}>
      {children}
    </ReactLenis>
  );
}
