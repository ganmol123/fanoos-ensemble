import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { MEMBERS } from "@/data/members";
import s from "./page.module.css";

export const metadata: Metadata = {
  title: "Fanoos Ensemble - The Ensemble",
  description: "Fanoos Ensemble - The Ensemble",
};

const INTRO = "Fanoos Ensemble is composed of individuals from the renowned musical family, Ahmad Fanoos and his two sons, Elham Fanoos on the piano and Mehran Fanoos on violin. Together they are currently working with Sohail Karimi on tabla to perform songs in the Afghan Classical style, at the crossroads of Persian Poetry, Hindustani Rhythms and Central Asian and Western Harmonies.";

const ABOUT = [
  "Fanoos Ensemble repertoire includes Afghan folk songs, traditional ghazals based on the poetry of Rumi, originals and others, and some hits from the legendary singer, Ahmad Zahir, who was active in the 60s and 70s and is still one of the most popular singers. Notably, the group performs original Afghan works enriched with their original improvisations. They perform on traditional Afghan and western classical instruments. The group reunited in the U.S. in December 2021 after five years apart, and made their US debut in the spring of 2022, one year after the flight to freedom from the Taliban threats. Fanoos Ensemble’s mission is to unite people and cultures from all over the world through their music, while emphasizing Afghanistan's rich cultural and musical heritage. The ensemble aims to show a side of Afghanistan that has not yet been shown and experienced much before.",
  "Fanoos Ensemble has been performing under the “Heart of Afghanistan,” which is a program sponsored by American Voices. These performances include Musical Instrument Museum, MIM, in Phoenix, Arizona, Lincoln Center’s Summer For The City Music Series, Presented by Globalfest. In September of 2022, they performed and held workshops at Accordion Festival at New York’s Bryant Park, ARTFARM in Middletown, Connecticut, White Eagle Hall in New Jersey, Kaufman Interfaith Institute in Grand Rapids, Michigan and Old Town School of Folk Music, in Chicago, Cedar Cultural Center in Minneapolis. Fanoos Ensemble has also performed at Folklife Festival in Washington D.C., hosted by Richard Kurin and Yo-Yo Ma. Their most recent performances were at The Center for the Performing Arts in Carmel, Indiana, Patricia Reser Center for the Arts in Beaverton, Oregon, and The Perelman Performing Arts Center in New York City.",
];

// The ticker repeats the member cards so the strip can loop seamlessly; only the
// first copy is exposed to assistive tech and keyboard focus.
const COPIES = 3;

export default function Page() {
  return (
    <main className={s.page}>
      <section className={s.intro}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={s.banner}
          src="/images/ensemble-banner.jpeg"
          alt="Fanoos Ensemble performing on stage"
          width={1600}
          height={1200}
        />
        <Reveal className={s.text} delay={0.2}>
          <p>{INTRO}</p>
        </Reveal>
      </section>

      <div className={s.ticker}>
        <ul className={s.track}>
          {Array.from({ length: COPIES }, (_, copy) =>
            MEMBERS.map((m, i) => (
              <li
                key={`${copy}-${m.id}`}
                className={i === 0 ? s.tall : undefined}
                aria-hidden={copy > 0 || undefined}
              >
                <Link href={m.href} className={s.card} tabIndex={copy > 0 ? -1 : undefined}>
                  <span className={s.more}>Read more</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className={s.photo}
                    src={m.photo}
                    alt={copy > 0 ? "" : m.name}
                    width={m.photoWidth}
                    height={m.photoHeight}
                  />
                  <span className={s.caption}>
                    <span className={s.name}>{m.name}</span>
                    <span className={s.role}>{m.instrument}</span>
                  </span>
                </Link>
              </li>
            )),
          )}
        </ul>
      </div>

      <section className={s.about}>
        <Reveal className={s.text} delay={0.2}>
          {ABOUT.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>
      </section>

      <Footer className={s.footer} />
    </main>
  );
}
