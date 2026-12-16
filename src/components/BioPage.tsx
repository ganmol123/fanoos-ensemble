import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import type { Member } from "@/data/members";
import s from "./BioPage.module.css";

// Shared layout of the four /bio-* pages: photo, name + instrument, bio text, footer.
export default function BioPage({ member }: { member: Member }) {
  const textCls = member.trailingBlankLine ? `${s.text} ${s.trailing}` : s.text;
  return (
    <main className={s.page}>
      <section className={s.header}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={s.photo}
          src={member.photo}
          alt={member.name}
          width={member.photoWidth}
          height={member.photoHeight}
        />
        <Reveal className={textCls} delay={0.2}>
          <h1>
            {member.bioName}
            <br />
            {member.instrument}
          </h1>
          {member.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>
      </section>
      <Footer className={s.footer} />
    </main>
  );
}
