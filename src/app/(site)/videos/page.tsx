import type { Metadata } from "next";
import Footer from "@/components/Footer";
import YouTubeFacade from "@/components/YouTubeFacade";
import s from "./page.module.css";

export const metadata: Metadata = { title: "Fanoos Ensemble - Videos" };

// Same player parameters as the live embeds (autoplay=1 is added when clicked).
const PARAMS = "iv_load_policy=3&rel=0&modestbranding=1&playsinline=1";

const VIDEOS = [
  { id: "tUjWKZjEXmE", title: "Fanoos Ensemble - Zindagi - زندگى (Life)" },
  { id: "cCmJR3G1I_g", title: "Fanoos Ensemble - Gada-e-Ishq - گداى عشق (Beggar of Love)" },
  { id: "ebToPzu2JE0", title: "Fanoos Ensemble - Nowroz - نوروز (“New Day” Persian New Year)" },
  { id: "ptsbsfva9qQ", title: "Fanoos Ensemble - Khabar Wakhla Zema - خبر وأخله زما (Take Notice of Me)" },
];

// Four YouTube players, each with its title underneath. Positions are absolute, as on
// the live page (each block has its own slightly different horizontal offset).
export default function VideosPage() {
  return (
    <main className={s.page}>
      <div className={s.root}>
        {VIDEOS.map((v, i) => (
          // display: contents; player and caption are positioned separately (see CSS).
          <div key={v.id} className={s.item} data-i={i + 1}>
            <YouTubeFacade className={s.player} id={v.id} title={v.title} params={PARAMS} />
            <p className={s.caption}>{v.title}</p>
          </div>
        ))}
        <Footer wide className={s.footer} />
      </div>
    </main>
  );
}
