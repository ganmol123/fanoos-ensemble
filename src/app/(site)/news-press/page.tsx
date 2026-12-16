import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import s from "./page.module.css";

export const metadata: Metadata = { title: "Fanoos Ensemble - News & Press" };

type Article = {
  href: string;
  /** 16px headline. A trailing space is kept: the live text is pre-wrap and it affects centring. */
  title: string;
  /** 13px date line. */
  date: string;
  /**
   * How the live page marks up the card: "split" = headline and date in separate
   * paragraphs (date always on its own line); "inline" = one 13px paragraph with the
   * headline in a 16px span, so the date flows straight after it.
   */
  layout?: "split" | "inline";
};

const ARTICLES: Article[] = [
  {
    href: "https://www.wfyi.org/news/articles/interview-preserving-afghan-music-with-the-fanoos-ensemble",
    title: "“Interview: Preserving Afghan music with the Fanoos Ensemble,” WFYI, January 17, 2025",
    date: "",
  },
  {
    href: "https://youarecurrent.com/2025/01/09/fanoos-ensemble-presents-heart-of-afghanistan/",
    title: "“Fanoos Ensemble presents ‘Heart of Afghanistan,’” Current, January 9, 2025",
    date: "",
  },
  {
    href: "https://event.newschool.edu/fanoosfamily",
    title:
      'Fanoos Ensemble - Presenting Art of Afghanistan," The New School, Public Programs and Events, Friday, ',
    date: "November 10, 2023",
    layout: "inline",
  },
  {
    href: "https://www.economist.com/culture/2023/01/23/banned-at-home-afghan-music-is-thriving-in-the-diaspora",
    title: '"Banned at home, Afghan music is thriving in the diaspora," The Economist, ',
    date: "January 23, 2023",
    layout: "inline",
  },
  {
    href: "https://newyorkmusicdaily.wordpress.com/tag/neil-ochoa/",
    title:
      "“A Triumphant Return For Gorgeous Accordion  and Accordion-Adjacent Sounds at Bryant Park,” New York Music Daily, ",
    date: "September 17, 2022",
    layout: "inline",
  },
  {
    href: "https://worldmusiccentral.org/2022/08/17/artist-profiles-heart-of-afghanistan/",
    title: "Artist Profiles: “Heart of Afghanistan,” World Music Central, ",
    date: "August 17, 2022",
  },
  {
    href: "https://www.middleburycampus.com/article/2023/01/heart-of-afghanistan-showcases-afghan-history-through-music",
    title: '"Heart of Afghanistan showcases Afghan history through music," Middlebury Campus, ',
    date: "January 19, 2023",
    layout: "inline",
  },
  {
    href: "https://www.hollywoodsoapbox.com/interview-elham-fanoos-on-his-journey-to-find-the-heart-of-afghanistan/",
    title: "“Elham Fanoos on his journey to find “The Heart of Afghanistan,” Hollywood Soapbox, ",
    date: "May 12, 2022",
  },
  {
    href: "https://www.songlines.co.uk/news/heart-of-afghanistan",
    title: "“Heart of Afghanistan,” Songlines, ",
    date: "June 17, 2022",
  },
  {
    href: "https://www.broadwayworld.com/brooklyn/article/HEART-OF-AFGHANISTAN-Makes-US-Debut-In-Brooklyn-On-May-14-20220426",
    title: "“Heart of Afghanistan Makes U.S Debut In Brooklyn On May 14,” Broadway World, ",
    date: "April 26, 2022",
  },
];

function CardText({ a }: { a: Article }): ReactNode {
  if (a.layout === "inline")
    return (
      <p className={s.small}>
        <span className={s.big}>{a.title}</span>
        {a.date}
      </p>
    );
  return (
    <>
      <p className={s.big}>{a.title}</p>
      {a.date && <p className={s.small}>{a.date}</p>}
    </>
  );
}

// A grid of press cards, alternately filled dark blue, centred in a fixed-height page
// (the live page's height is fixed per breakpoint; the content is vertically centred in it).
export default function NewsPressPage() {
  return (
    <main className={s.page}>
      <div className={s.root}>
        <section className={s.section}>
          <h1 className={s.title}>News &amp; Press</h1>
          <div className={s.grid}>
            {ARTICLES.map((a) => (
              <a key={a.href} className={s.card} href={a.href} target="_blank" rel="noopener">
                <div className={s.text}>
                  <CardText a={a} />
                </div>
              </a>
            ))}
          </div>
          <Footer className={s.footer} />
        </section>
      </div>
    </main>
  );
}
