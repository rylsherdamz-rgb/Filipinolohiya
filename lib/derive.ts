import { CATS, TERMS, ROSTER, type CatKey } from "./data";

export type Person = { id: number; name: string; first: string; words: string[] };
export type Entry = {
  key: string; term: string; fil: string; cat: CatKey; def: string; en?: string;
  by: Person[]; letter: string; slug: string;
};

/* "Object-Oriented Programming" → "object-oriented-programming", "%d" → "percent-d" */
export const slugify = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/%/g, "percent-").replace(/\+/g, "plus").replace(/#/g, "sharp")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* "Last, First, M." → "First Last" */
function displayName(raw: string) {
  const [last = "", first = ""] = raw.split(",").map(s => s.trim());
  return `${first} ${last}`.trim();
}

export const PEOPLE: Person[] = ROSTER.map(([raw, ...words], i) => {
  const name = displayName(raw);
  return { id: i, name, first: name.split(" ")[0], words };
});

const sortKey = (t: string) => t.replace(/^[^A-Za-z]+/, "");
export const ENTRIES: Entry[] = Object.entries(TERMS)
  .map(([key, [fil, cat, def, en]]) => ({
    key, term: key.replace(/#\d+$/, ""), fil, cat, def, en,
    by: PEOPLE.filter(p => p.words.includes(key)),
    letter: (sortKey(key)[0] || "#").toUpperCase(),
    slug: slugify(key.replace("#", " ")),
  }))
  .sort((a, b) => sortKey(a.term).localeCompare(sortKey(b.term), "en", { sensitivity: "base" }) || a.key.localeCompare(b.key));

export const E: Record<string, Entry> = Object.fromEntries(ENTRIES.map(e => [e.key, e]));
export const BY_SLUG: Record<string, Entry> = Object.fromEntries(ENTRIES.map(e => [e.slug, e]));

export const DOUBLES = ENTRIES.filter(e => e.by.length > 1);
export const IN_FILIPINO = ENTRIES.filter(e => e.en);
export const CAT_COUNTS = (Object.keys(CATS) as CatKey[])
  .map(k => ({ k, label: CATS[k] as string, n: ENTRIES.filter(e => e.cat === k).length }))
  .sort((a, b) => b.n - a.n);

/* The other-language rendering worth showing next to a term, if it says something new. */
export const salin = (e: Entry) =>
  e.fil.toLowerCase() !== e.term.toLowerCase() ? e.fil : e.en ?? "";

export const joinNames = (list: string[]) =>
  list.length < 2 ? list.join("") : `${list.slice(0, -1).join(", ")} at ${list.at(-1)}`;

/* Each person gets a "type" from the field most of their words belong to. */
export const TYPES: Record<CatKey, [string, string]> = {
  prog:  ["Ang Programmer",    "Mas komportable ka sa code kaysa sa small talk."],
  oop:   ["Ang Arkitekto",     "Para sa iyo, lahat ay object: may class, may minana."],
  ds:    ["Ang Tagaayos",      "Hindi ka mapakali hangga't hindi nakaayos ang datos."],
  found: ["Ang Pundasyon",     "Bago ang lahat ng code, binary at lohika muna."],
  hw:    ["Ang Technician",    "Ikaw ang tinatawag kapag ayaw mag-boot ng PC."],
  sys:   ["Ang Sysadmin",      "Terminal ang tahanan mo."],
  net:   ["Ang Tagapag-ugnay", "Para sa iyo, lahat ay konektado."],
  web:   ["Ang Web Dev",       "Nakikita mo ang mundo bilang HTML at CSS."],
  sec:   ["Ang Bantay",        "Laging may password, laging may firewall."],
  data:  ["Ang Data Scientist","Kung walang datos, opinyon lang iyan."],
};
export function typeOf(p: Person) {
  const count: Partial<Record<CatKey, number>> = {};
  p.words.forEach(w => { const c = E[w].cat; count[c] = (count[c] ?? 0) + 1; });
  const best = Math.max(...Object.values(count) as number[]);
  const cat = p.words.map(w => E[w].cat).find(c => count[c] === best)!;
  return { cat, name: TYPES[cat][0], line: TYPES[cat][1] };
}

export { CATS };
