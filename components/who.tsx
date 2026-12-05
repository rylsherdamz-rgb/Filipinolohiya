"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { PEOPLE, type Person } from "@/lib/derive";

const STORE = "filipinolohiya:who";
type Ctx = { who: Person | null; setWho: (id: number | null) => void };
const WhoCtx = createContext<Ctx>({ who: null, setWho: () => {} });

export function WhoProvider({ children }: { children: React.ReactNode }) {
  const [who, set] = useState<Person | null>(null);

  // read after mount so the static HTML and the first render agree
  useEffect(() => {
    try {
      const v = localStorage.getItem(STORE);
      if (v !== null && PEOPLE[+v]) set(PEOPLE[+v]);
    } catch {}
  }, []);

  const setWho = useCallback((id: number | null) => {
    const p = id == null ? null : PEOPLE[id] ?? null;
    set(p);
    try { p ? localStorage.setItem(STORE, String(p.id)) : localStorage.removeItem(STORE); } catch {}
  }, []);

  return <WhoCtx.Provider value={{ who, setWho }}>{children}</WhoCtx.Provider>;
}

export const useWho = () => useContext(WhoCtx);
