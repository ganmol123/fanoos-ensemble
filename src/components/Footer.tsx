import s from "./Footer.module.css";

type Props = {
  /** Desktop: span the full viewport width (Home, Videos) instead of the 1200px column. */
  wide?: boolean;
  /** Page-specific overrides. Use two-class selectors (e.g. `.page .footer`) so they win. */
  className?: string;
};

// Logo on the left, copyright centred in the remaining space.
export default function Footer({ wide, className }: Props) {
  const cls = [s.footer, wide ? s.wide : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <footer className={cls}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.logo} src="/images/logo.jpeg" alt="Fanoos Ensemble" width={129} height={129} />
      <p className={s.copy}>© 2024 All Rights Reserved</p>
    </footer>
  );
}
