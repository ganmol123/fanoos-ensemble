import ContactForm from "./ContactForm";
import s from "./Contact.module.css";

// Management contact block + form. The text mirrors the original rich-text markup
// (mixed span sizes and <br>s) because that is what sets its exact line spacing.
export default function ContactSection() {
  return (
    <section id="contactt" className={s.section}>
      <div className={s.rich}>
        <h2 className={s.head}>
          <span className={s.contact}>Contact</span>
          <span className={s.br50}>
            <br />
          </span>
          <span className={s.mgmt}>Management</span>
          <span className={s.br16}>
            <br />
            <br />
          </span>
          <span className={`${s.t} ${s.w500}`}>Craig S. Hyman</span>
          <span className={`${s.br16} ${s.w500}`}>
            <br />
          </span>
          <span className={s.br16}>
            <br />
          </span>
          <span className={`${s.t} ${s.booking}`}>FOR ALL BOOKING, PRESS &amp; INDUSTRY INQUIRIES</span>
          <span className={s.br16}>
            <br />
          </span>
          <span className={s.t}>Please contact:</span>
          <span className={s.br16}>
            <br />
          </span>
          <span className={s.t}> </span>
        </h2>
        <h2 className={s.line}>Craig S. Hyman @ Numinous Music</h2>
        <h2 className={s.line}>
          <a href="mailto:craigshyman@gmail.com" target="_blank" rel="noopener">
            craigshyman@gmail.com
          </a>
        </h2>
        <h2 className={s.tail}>
          <span className={`${s.t} ${s.ls5}`}>Cell: </span>
          <a href="tel:+1 (917) 854-6315">
            <span className={`${s.t} ${s.ls5}`}>+1 (917) 854-6315</span>
            <span className={`${s.br16} ${s.ls5}`}>
              <br />
            </span>
          </a>
          <span className={s.br16}>
            <br />
          </span>
          <span className={`${s.t} ${s.note}`}>Alternatively, fill out the form below, and a member</span>
          <span className={s.br16}>
            <br />
          </span>
          <span className={`${s.t} ${s.note}`}>of our team will reach out to you.</span>
        </h2>
      </div>
      <ContactForm />
    </section>
  );
}
