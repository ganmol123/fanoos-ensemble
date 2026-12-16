"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Start offset in px (moves up into place). Framer default on this site: 20. */
  y?: number;
  /** Start tilt in degrees around the X axis (Home hero image uses 40). */
  rotateX?: number;
  /** Seconds. */
  delay?: number;
  /** Seconds; approximates Framer's spring settle time. */
  duration?: number;
  /** "inview": play when 50% visible (once). "load": play on page load. */
  trigger?: "inview" | "load";
  threshold?: number;
  id?: string;
  style?: CSSProperties;
};

// Re-implements Framer's appear / scroll-in effects: fade from opacity 0 plus a
// small translate or tilt, eased out. Plays once.
export default function Reveal({
  children,
  className,
  y = 20,
  rotateX = 0,
  delay = 0,
  duration = 0.5,
  trigger = "inview",
  threshold = 0.5,
  id,
  style,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (trigger === "load" || !("IntersectionObserver" in window)) {
      const raf = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [trigger, threshold]);

  const hidden: CSSProperties = {
    opacity: 0,
    transform: `perspective(1200px) translateY(${y}px) rotateX(${rotateX}deg)`,
  };
  return (
    <div
      ref={ref}
      id={id}
      className={className}
      data-reveal=""
      style={{
        ...style,
        ...(shown ? { opacity: 1, transform: "none" } : hidden),
        transition: `opacity ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
