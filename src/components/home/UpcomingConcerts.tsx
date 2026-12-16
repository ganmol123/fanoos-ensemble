import { UPCOMING_CONCERTS } from "@/data/concerts";
import s from "./UpcomingConcerts.module.css";

// "Upcoming Concert" cards, one per entry in src/data/concerts.ts: a row of four on
// desktop, 2x2 on tablet, stacked on phone.
export default function UpcomingConcerts() {
  return (
    <div className={s.list}>
      {UPCOMING_CONCERTS.map((c) => (
        <article key={c.date + c.venue} className={s.card}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={s.photo}
            src={c.image}
            alt={c.venue.replace(/\s*\n\s*/g, " ")}
            width={320}
            height={178}
            style={c.imagePosition ? { objectPosition: c.imagePosition } : undefined}
          />
          <div className={s.body}>
            <h3 className={s.title}>Upcoming Concert</h3>
            <div className={s.details}>
              <p className={s.date}>{c.date}</p>
              <p className={s.venue}>{c.venue}</p>
              <p className={s.city}>{c.city}</p>
            </div>
            <a className={s.button} href={c.ticketsUrl} target="_blank" rel="noopener">
              Get Tickets!
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
