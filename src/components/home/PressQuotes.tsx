import s from "./PressQuotes.module.css";

// `source` lines are joined with a space; on phones they break onto separate lines.
type Quote = { key: "nydm" | "mtpr"; text: string; source: string[]; logo: string; logoSize: number };

const QUOTES: Quote[] = [
  {
    key: "nydm",
    text: "The ensemble, “opened this year’s mainstage concert with a brooding anthem, frontman/harmonium player Ahmad Fanoos singing with a simmering intensity over his pianist son Elham Fanoos’ glittering, neoromantic cascades. It came across as part Bollywood, part Egyptian classical, mirroring the ensemble’s home country’s role as a focal point over centuries of cultural cross-pollination.”",
    source: ["New York Daily Music"],
    logo: "/images/press-nydm.jpeg",
    logoSize: 50,
  },
  {
    key: "mtpr",
    text: "“With their unique combination of Middle Eastern and Western instruments and arrangements, the Fanoos Ensemble create their own genre unhindered by boundaries, musical or geographical.”",
    source: ["Musician’s Spotlight,", "Montana Public Radio"],
    logo: "/images/press-mtpr.jpeg",
    logoSize: 47,
  },
];

function Card({ q, hidden }: { q: Quote; hidden?: boolean }) {
  return (
    <li className={`${s.card} ${s[q.key]}`} aria-hidden={hidden || undefined}>
      <div className={s.content}>
        <h2 className={s.text}>{q.text}</h2>
        <div className={s.source}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={q.logo} alt="" width={q.logoSize} height={q.logoSize} />
          <h3>
            {q.source.map((line, i) => (
              <span key={i}>
                {i > 0 && (
                  <>
                    {" "}
                    <br className={s.phoneBreak} />
                  </>
                )}
                {line}
              </span>
            ))}
          </h3>
        </div>
      </div>
    </li>
  );
}

// Desktop/tablet: a left-scrolling ticker of 1200px cards (Framer Ticker, ~60px/s).
// Phone: the two quotes stacked, MTPR first.
export default function PressQuotes() {
  // The track holds the pair of cards several times so the loop never shows a gap;
  // the animation moves it by exactly one pair (2 x 1210px).
  const loops = [0, 1, 2];
  return (
    <section className={s.section} aria-label="Press quotes">
      <div className={s.ticker}>
        <ul className={s.track}>
          {loops.flatMap((i) => QUOTES.map((q) => <Card key={`${i}-${q.key}`} q={q} hidden={i > 0} />))}
        </ul>
      </div>
      <ul className={s.stack}>
        {[QUOTES[1], QUOTES[0]].map((q) => (
          <Card key={q.key} q={q} />
        ))}
      </ul>
    </section>
  );
}
