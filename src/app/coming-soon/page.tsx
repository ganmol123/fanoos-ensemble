import Link from "next/link";
import s from "./page.module.css";

// White holding page without the site header (outside the (site) route group).
// The live "logo" is an empty 45x45 SVG, so the top slot renders blank, as on Framer.
export default function Page() {
  return (
    <main className={s.page}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.logo} src="/images/coming-soon-logo.svg" alt="" width={45} height={45} />
      <div className={s.content}>
        <h1 className={s.title}>Coming Soon</h1>
      </div>
      <Link href="/" className={s.home} aria-label="Home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/coming-soon-home.svg" alt="" width={60} height={60} />
      </Link>
    </main>
  );
}
