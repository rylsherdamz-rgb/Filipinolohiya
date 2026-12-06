import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BY_SLUG, CATS, ENTRIES, PEOPLE, E, joinNames, type Entry } from "@/lib/derive";
import { Caret, Wordmark } from "@/components/Brand";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ENTRIES.map(e => ({ slug: e.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = BY_SLUG[(await params).slug];
  if (!e) return {};
  const title = `${e.term} — Filipinolohiya`;
  return {
    title,
    description: e.def,
    alternates: { canonical: `salita/${e.slug}/` },
    openGraph: {
      title, description: e.def, type: "article", url: `salita/${e.slug}/`,
      images: [{ url: "brand/og.png", width: 1200, height: 630 }],
    },
  };
}

const pad = (n: number) => String(n).padStart(3, "0");
const href = (e: Entry) => `/salita/${e.slug}/`;

function Words({ list }: { list: Entry[] }) {
  return (
    <ul className="word__list">
      {list.map(w => (
        <li key={w.term}>
          <Link href={href(w)}>
            <b>{w.term}</b>
            <span>{w.def}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function WordPage({ params }: Props) {
  const e = BY_SLUG[(await params).slug];
  if (!e) notFound();

  const i = ENTRIES.indexOf(e);
  const prev = ENTRIES[(i - 1 + ENTRIES.length) % ENTRIES.length];
  const next = ENTRIES[(i + 1) % ENTRIES.length];
  // the other words each chooser picked, then more from the same field
  const mine = e.by.map(p => ({ p, words: p.words.filter(w => w !== e.term && E[w]).map(w => E[w]) }))
    .filter(x => x.words.length);
  const taken = new Set([e.term, ...mine.flatMap(x => x.words.map(w => w.term))]);
  const field = ENTRIES.filter(w => w.cat === e.cat && !taken.has(w.term));
  // start the field list just after this word, so neighbours differ page to page
  const from = field.findIndex(w => w.term.localeCompare(e.term) > 0);
  const same = [...field.slice(Math.max(0, from)), ...field.slice(0, Math.max(0, from))].slice(0, 6);

  return (
    <>
      <a className="skip" href="#kahulugan">Lumaktaw sa kahulugan</a>
      <div className="word" data-tone data-dark>
        <header className="word__top">
          <Link href="/" className="word__home" aria-label="Filipinolohiya, bumalik sa simula"><Wordmark /></Link>
          <Link href="/#salita" className="word__back">Lahat ng salita</Link>
        </header>
        <main className="word__main" id="kahulugan">
          <p className="kicker">{CATS[e.cat]} <span aria-hidden="true">·</span> {pad(i + 1)} / {ENTRIES.length}</p>
          <h1 className={`word__term${e.term.length > 12 ? " is-long" : ""}`}>{e.term}</h1>
          <p className="word__def">{e.def}</p>
          <p className="word__by"><Caret />Pinili ni {joinNames(e.by.map(p => p.name))}</p>
        </main>
      </div>

      <div className="word__band t-yellow" data-tone>
      <div className="word__more">
        {mine.map(({ p, words }) => (
          <section key={p.id} aria-labelledby={`pili-${p.id}`}>
            <h2 id={`pili-${p.id}`}>Pinili rin ni {p.first}</h2>
            <Words list={words} />
          </section>
        ))}
        {same.length > 0 && (
          <section aria-labelledby="larangan">
            <h2 id="larangan">Iba pa sa {CATS[e.cat]}</h2>
            <Words list={same} />
          </section>
        )}
      </div>

      <nav className="word__pager" aria-label="Iba pang salita">
        <Link href={href(prev)} rel="prev"><span>Nauna</span><b>{prev.term}</b></Link>
        <Link href={href(next)} rel="next"><span>Susunod</span><b>{next.term}</b></Link>
      </nav>
      </div>

      <footer className="word__foot" data-tone data-dark>
        <p>Isang proyekto ng BSCS 1-3, 2026. {ENTRIES.length} na salita mula sa {PEOPLE.length} na estudyante.</p>
        <Link href="/">Bumalik sa simula</Link>
        <p className="credit">Created by <a href="https://rylsher.dev" target="_blank" rel="noopener">Rylsher</a></p>
      </footer>
    </>
  );
}
