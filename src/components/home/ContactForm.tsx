"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_FORM_ENDPOINT } from "@/data/site";
import s from "./Contact.module.css";

type Status = "idle" | "sending" | "sent" | "error";

// Posts the three fields as JSON to CONTACT_FORM_ENDPOINT, a Formspree form
// (https://formspree.io/f/<id>). `_gotcha` is Formspree's spam-trap field; `_replyto`
// makes "Reply" in the notification email go to the sender.
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    data._replyto = data.Email;
    if (!CONTACT_FORM_ENDPOINT) {
      console.error("Contact form endpoint is not configured (NEXT_PUBLIC_CONTACT_ENDPOINT).");
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error("Contact form submit failed", err);
      setStatus("error");
    }
  }

  const label =
    status === "sending" ? "Sending..." : status === "sent" ? "Thank you!" : status === "error" ? "Something went wrong" : "Submit";

  return (
    <form className={s.form} onSubmit={onSubmit}>
      <label className={s.field}>
        <span className={s.label}>Name</span>
        <span className={s.box}>
          <input type="text" name="Name" placeholder="Please enter your full name" required />
        </span>
      </label>
      <label className={s.field}>
        <span className={s.label}>Email</span>
        <span className={s.box}>
          <input type="email" name="Email" placeholder="Please enter your email" required />
        </span>
      </label>
      <label className={s.field}>
        <span className={s.label}>Message</span>
        <textarea className={s.textarea} name="Message" placeholder="Please enter a message" required />
      </label>
      <input type="text" name="_gotcha" className={s.honeypot} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className={s.submit} disabled={status === "sending"}>
        {label}
      </button>
    </form>
  );
}
