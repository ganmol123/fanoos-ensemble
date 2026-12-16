import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import s from "./page.module.css";

export const metadata: Metadata = { title: "Fanoos Ensemble - Gallery" };

type Photo = {
  src: string;
  alt: string;
  /** Rendered width in px; height follows from `ratio` (width / height) or `h`. */
  w: number;
  ratio?: number;
  h?: number;
  /** object-position when not centred. */
  pos?: string;
  /** The live page leaves this one square-cornered. */
  square?: boolean;
};

const ELHAM = "/images/member-elham.jpeg";
const G = (n: string) => `/images/gallery/gallery-${n}.jpeg`;
const R3 = 1.50151; // 3:2 crops
const R1 = 0.996988; // near-square crops

// Four ticker rows (Framer Ticker, 40px/s, alternating left/right), in live order.
const ROWS: { direction: "left" | "right"; photos: Photo[] }[] = [
  {
    direction: "left",
    photos: [
      { src: ELHAM, alt: "Elham Fanoos at the piano", w: 303, ratio: R3 },
      { src: G("01"), alt: "Fanoos Ensemble musician portrait", w: 297, ratio: R3, pos: "47.1% 15.8%" },
      { src: G("02"), alt: "Fanoos Ensemble musician with harmonium", w: 215, h: 216, square: true },
      { src: G("03"), alt: "Fanoos Ensemble musician portrait", w: 215, ratio: R1 },
      { src: G("02"), alt: "Fanoos Ensemble musician with harmonium", w: 215, h: 216, square: true },
    ],
  },
  {
    direction: "right",
    photos: [
      { src: G("04"), alt: "Fanoos Ensemble musician at the piano", w: 298, ratio: R3 },
      { src: "/images/member-sohail.jpeg", alt: "Sohail Karimi with tabla", w: 276, ratio: R3 },
      { src: "/images/concert-new-school.jpeg", alt: "Fanoos Ensemble group portrait", w: 287, ratio: R3 },
      { src: ELHAM, alt: "Elham Fanoos at the piano", w: 311, ratio: R3 },
    ],
  },
  {
    direction: "left",
    photos: [
      { src: G("05"), alt: "Fanoos Ensemble musician portrait", w: 294, ratio: R3 },
      { src: G("06"), alt: "Fanoos Ensemble musician smiling", w: 341, ratio: R3 },
      { src: G("07"), alt: "Fanoos Ensemble musician at the piano", w: 312, ratio: R3 },
      { src: G("08"), alt: "Fanoos Ensemble musician at the piano", w: 232, ratio: R1, pos: "45.4% 10.5%" },
    ],
  },
  {
    direction: "right",
    photos: [
      { src: "/images/member-mehran.jpeg", alt: "Mehran Fanoos with violin", w: 319, ratio: R3 },
      { src: G("09"), alt: "Fanoos Ensemble group portrait", w: 322, ratio: R3 },
      { src: G("10"), alt: "Fanoos Ensemble musician with harmonium", w: 214, ratio: 1 },
      { src: G("11"), alt: "Fanoos Ensemble musician portrait", w: 213, ratio: R1 },
    ],
  },
];

export default function GalleryPage() {
  return (
    <main className={s.page}>
      <div className={s.root}>
        <section className={s.section}>
          <Reveal y={50} duration={0.7} className={s.rows}>
            {ROWS.map((row, r) => (
              <div key={r} className={s.row}>
                <Marquee
                  className={r === 0 ? `${s.ticker} ${s.tickerFirst}` : s.ticker}
                  speed={40}
                  direction={row.direction}
                  gap={10}
                  pauseOnHover
                  fade
                >
                  {row.photos.map((p, i) => (
                    <div
                      key={i}
                      className={p.square ? `${s.photo} ${s.square}` : s.photo}
                      style={{ width: p.w, ...(p.h ? { height: p.h } : { aspectRatio: p.ratio }) }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.src}
                        alt={p.alt}
                        width={p.w}
                        height={p.h ?? Math.round(p.w / (p.ratio ?? 1))}
                        style={p.pos ? { objectPosition: p.pos } : undefined}
                      />
                    </div>
                  ))}
                </Marquee>
              </div>
            ))}
          </Reveal>
        </section>
        <Footer className={s.footer} />
      </div>
    </main>
  );
}
