"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import s from "./Marquee.module.css";

type Props = {
  children: ReactNode;
  /** Pixels per second (Framer Ticker "speed"). */
  speed?: number;
  /** Direction the content moves. */
  direction?: "left" | "right";
  /** Space between items, and between the end of one repeat and the next, in px. */
  gap?: number;
  /** Stop while hovered (Framer Ticker hoverFactor 0). Off by default. */
  pauseOnHover?: boolean;
  /** Fade out the outer 12.5% at each end (Framer Ticker's default fade). */
  fade?: boolean;
  /** Sizing, padding etc. for the outer box. Items are centred vertically in it. */
  className?: string;
};

// Endless horizontal ticker: the children are repeated enough times to fill the box,
// and a CSS keyframe animation shifts the row by exactly one repeat, so it loops
// seamlessly. JS only measures the repeat width (for the distance and duration).
export default function Marquee({
  children,
  speed = 40,
  direction = "left",
  gap = 10,
  pauseOnHover = false,
  fade = false,
  className,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const [period, setPeriod] = useState(0);
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    const root = rootRef.current;
    const set = setRef.current;
    if (!root || !set) return;
    const measure = () => {
      const p = set.getBoundingClientRect().width; // one repeat incl. its trailing gap
      if (p <= 0) return;
      setPeriod(p);
      setCopies(Math.max(2, Math.ceil(root.clientWidth / p) + 1));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    ro.observe(set);
    return () => ro.disconnect();
  }, []);

  const rootCls = [s.root, fade ? s.fade : "", pauseOnHover ? s.pause : "", className ?? ""]
    .filter(Boolean)
    .join(" ");
  const trackStyle = {
    "--marquee-period": `${period}px`,
    "--marquee-duration": `${speed > 0 ? period / speed : 0}s`,
  } as CSSProperties;
  const setStyle = { "--marquee-gap": `${gap}px` } as CSSProperties;

  return (
    <div ref={rootRef} className={rootCls}>
      <div
        className={s.track}
        style={trackStyle}
        data-direction={direction}
        data-running={period > 0 && speed > 0 ? "" : undefined}
      >
        {Array.from({ length: copies }, (_, i) => (
          <div
            key={i}
            ref={i === 0 ? setRef : undefined}
            className={s.set}
            style={setStyle}
            aria-hidden={i > 0 || undefined}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
