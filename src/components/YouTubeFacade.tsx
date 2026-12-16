"use client";

import { useState } from "react";
import s from "./YouTubeFacade.module.css";

type Props = {
  id: string;
  title: string;
  /** Query string for the embed (without autoplay; autoplay=1 is added on click). */
  params: string;
  /** Size and position come from the page. */
  className?: string;
};

// Click-to-load YouTube player, as Framer's YouTube component renders it on /videos:
// the video's thumbnail with YouTube's play button; the iframe loads only on click.
export default function YouTubeFacade({ id, title, params, className }: Props) {
  const [playing, setPlaying] = useState(false);
  const cls = className ? `${s.root} ${className}` : s.root;

  if (playing) {
    return (
      <div className={cls}>
        <iframe
          className={s.frame}
          src={`https://www.youtube.com/embed/${id}?${params}&autoplay=1`}
          title={title}
          allow="presentation; fullscreen; accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className={cls}>
      <div className={s.thumb} style={{ backgroundImage: `url(https://i.ytimg.com/vi_webp/${id}/maxresdefault.webp)` }} />
      <button type="button" className={s.play} aria-label={`Play: ${title}`} onClick={() => setPlaying(true)}>
        <svg height="100%" width="100%" viewBox="0 0 68 48" aria-hidden="true">
          <path
            className={s.bg}
            d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z"
          />
          <path d="M 45,24 27,14 27,34" fill="#fff" />
        </svg>
      </button>
    </div>
  );
}
