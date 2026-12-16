import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ContactSection from "@/components/home/ContactSection";
import PastConcerts from "@/components/home/PastConcerts";
import PressQuotes from "@/components/home/PressQuotes";
import UpcomingConcerts from "@/components/home/UpcomingConcerts";
import { ALBUM_URL } from "@/data/site";
import s from "./home.module.css";

// Framer's load-in effects on the hero: spring (stiffness 100, damping 30) ~ 1.2s ease-out.
const HERO_ANIM = { trigger: "load" as const, duration: 1.2 };

export default function Home() {
  return (
    <main className={s.page}>
      <header className={s.hero}>
        <Reveal {...HERO_ANIM} y={100}>
          <h1 className={s.title}>
            <span className={s.t1}>FANOOS </span>
            <span className={s.tbr}>
              <br />
            </span>
            <span className={s.t2}>ENSEMBLE</span>
          </h1>
        </Reveal>
        <Reveal {...HERO_ANIM} y={0} rotateX={40} delay={0.2} className={s.heroImage}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-stage.jpeg" alt="Fanoos Ensemble performing on stage" width={2400} height={1635} />
        </Reveal>
        <Reveal {...HERO_ANIM} y={100} delay={0.2} className={s.intro}>
          <p>
            A family of passionate musicians who are redefining Afghan music by blending traditions with western
            flair to showcase a unique perspective on Afghanistan and the country’s rich cultural heritage.
          </p>
        </Reveal>
      </header>

      <section className={s.video} aria-label="Video">
        <iframe
          src="https://www.youtube.com/embed/P597fLBHYkY?iv_load_policy=3&rel=0&modestbranding=1&playsinline=1"
          title="Fanoos Ensemble: Debut Album Teaser"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          loading="lazy"
        />
      </section>

      <div className={s.quotes}>
        <PressQuotes />
      </div>

      <section id="albums" className={s.album} aria-label="Recordings">
        <div className={s.albumBox}>
          <a className={s.albumCover} href={ALBUM_URL} target="_blank" rel="noopener">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/album-echoes.jpeg" alt="Echoes of Afghanistan album cover" width={585} height={585} />
          </a>
          <a className={s.albumTitle} href={ALBUM_URL} target="_blank" rel="noopener">
            Echoes of Afghanistan
          </a>
        </div>
      </section>

      <div className={s.past}>
        <PastConcerts />
      </div>

      <section id="tours-concerts" className={s.upcoming} aria-label="Upcoming concerts">
        <UpcomingConcerts />
      </section>

      <div className={s.contact}>
        <ContactSection />
      </div>

      <Footer wide className={s.footer} />
    </main>
  );
}
