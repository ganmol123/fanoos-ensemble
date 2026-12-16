"use client";

import { useEffect, useRef, useState } from "react";
import { PAST_CONCERTS } from "@/data/concerts";
import s from "./PastConcerts.module.css";

// Horizontal, snap-scrolling row of past-concert cards with prev/next arrows
// (replaces Framer's Carousel). Arrows fade out at either end.
export default function PastConcerts() {
  const listRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft <= 1);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = listRef.current;
    if (!el) return;
    // One card (320px) plus the 10px gap per click.
    el.scrollBy({ left: dir * 330, behavior: "smooth" });
  };

  return (
    <div className={s.wrap}>
      <h2 className={s.heading}>Past Concerts</h2>
      <section className={s.carousel} aria-label="Past concerts">
        <ul className={s.list} ref={listRef}>
          {PAST_CONCERTS.map((c, i) => (
            <li key={i} className={s.card}>
              <div className={s.content}>
                {c.blankBefore && (
                  <p>
                    <br />
                  </p>
                )}
                <p>{c.date}</p>
                {c.lines.map((line, j) => (
                  <p key={j}>{line === "" ? <br /> : line}</p>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={`${s.arrow} ${s.prev}`}
          aria-label="Previous"
          onClick={() => step(-1)}
          data-hidden={atStart || undefined}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/icons/arrow-left.svg" alt="" width={25} height={25} />
        </button>
        <button
          type="button"
          className={`${s.arrow} ${s.next}`}
          aria-label="Next"
          onClick={() => step(1)}
          data-hidden={atEnd || undefined}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/icons/arrow-right.svg" alt="" width={25} height={25} />
        </button>
      </section>
    </div>
  );
}
