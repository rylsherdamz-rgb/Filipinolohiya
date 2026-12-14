import Link from "next/link";
import { PEOPLE, E } from "@/lib/derive";

export default function Klase() {
  return (
    <section className="klase t-yellow" id="klase" data-tone aria-labelledby="klase-h">
      <div className="klase__wrap">
      <div className="klase__head">
        <div>
          <p className="kicker">Ang klase</p>
          <h2 id="klase-h">{PEOPLE.length} na estudyante, tig-tatlong salita.</h2>
        </div>
        <p className="lead">Ang buong BSCS 1-3, at ang tatlong salitang pinili ng bawat isa.</p>
      </div>
      <ol className="klase__list">
        {PEOPLE.map((p, i) => (
          <li key={p.id}>
            <span className="klase__n">{String(i + 1).padStart(2, "0")}</span>
            <span className="klase__name">{p.name}</span>
            <span className="klase__words">
              {p.words.map(w => E[w] ? <Link key={w} href={`/salita/${E[w].slug}/`}>{E[w].term}</Link> : <span key={w}>{w}</span>)}
            </span>
          </li>
        ))}
      </ol>
      </div>
    </section>
  );
}
