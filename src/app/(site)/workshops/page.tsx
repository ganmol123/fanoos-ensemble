import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import s from "./page.module.css";

// The live page's <title> says "Mehran Fanoos" (a Framer copy-paste slip); use the page name.
export const metadata: Metadata = {
  title: "Fanoos Ensemble - Workshops",
  description: "Fanoos Ensemble - Workshops",
};

const ITEMS = [
  "Introduction to Afghan Music: Engaging talks in exploring the traditional music, its characteristics and the traditional instruments.",
  "Hands on Workshop with the Students: Exploring one or two traditional songs from iconic Afghan artists, teaching and collaborating with the students. emphasize on unique traditional rhythm and modes.",
  "Masterclasses: Each one of the members of the ensemble offers to teach private classes on their instruments, vocal, harmonium, piano, violin and Tabla. Piano and violin can be in western classical music as well as the mix of east/Afghan and west and some techniques that can masterfully mix the traditional instruments with the western classical instruments.",
  "Question and Answer session: Offering Q&A sessions to students and the audience members so they can learn about the ensemble, its history, their music, and the backgrounds of each member of the ensemble.",
  "Workshop on Afghan Music and Poetry: Explore the intricate relationship between music and poetry in Afghan music and culture, with a focus on composition and performance.",
];

const CLOSING = "The ensemble is hoping for these workshops and sessions to be a unique opportunity for students/audience to engage with Afghan music and culture, and to also learn and know more about the rich cultural heritage of Afghanistan.";

// Live text starts each item with a typed bullet: "•", word joiner, two spaces, word joiner.
const BULLET = "\u2022\u2060  \u2060";

export default function Page() {
  return (
    <main className={s.page}>
      <section className={s.content}>
        <Reveal className={s.text} delay={0.2}>
          <h1 className={s.title}>Educational Workshops</h1>
          <ul className={s.list}>
            {ITEMS.map((item) => (
              <li key={item}>
                <span aria-hidden="true">{BULLET}</span>
                {item}
              </li>
            ))}
          </ul>
          <p className={s.closing}>{CLOSING}</p>
        </Reveal>
      </section>
      <Footer className={s.footer} />
    </main>
  );
}
