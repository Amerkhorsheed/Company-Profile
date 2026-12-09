"use client";

import { useState } from "react";
import { solutions } from "../../content/solutions.js";
import { mailtoHref, whatsappHref } from "../../lib/contact/enquiryLinks.js";
import Icon from "../Icon/Icon.jsx";
import FormField from "./FormField.jsx";
import styles from "./ContactForm.module.css";

const interests = [...solutions.map((solution) => solution.name), "Odoo ERP", "Something else"];

const channels = {
  email: { href: mailtoHref, note: "Your email app has opened with the message ready to send." },
  whatsapp: { href: whatsappHref, note: "WhatsApp has opened in a new tab with the message ready to send." },
};

/** Collects a project brief and hands it to the visitor's email app or WhatsApp. Nothing is stored. */
export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const channel = channels[event.nativeEvent.submitter?.value] ?? channels.email;
    const enquiry = Object.fromEntries(new FormData(event.currentTarget));
    const href = channel.href(enquiry);
    if (channel === channels.whatsapp) window.open(href, "_blank", "noopener");
    else window.location.href = href;
    setStatus(channel.note);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <FormField id="name" label="Your name" autoComplete="name" />
      <FormField id="company" label="Company" autoComplete="organization" optional />
      <FormField id="email" label="Email" type="email" autoComplete="email" />
      <FormField id="phone" label="Phone" type="tel" autoComplete="tel" optional />
      <FormField id="interest" label="What do you need help with?" as="select" options={interests} wide />
      <FormField id="message" label="Tell us about your project" as="textarea" wide />

      <div className={styles.actions}>
        <button type="submit" value="email" className={styles.primary}>
          <Icon name="mail" className={styles.icon} />
          Send by email
        </button>
        <button type="submit" value="whatsapp" className={styles.secondary}>
          <Icon name="chat" className={styles.icon} />
          Send on WhatsApp
        </button>
      </div>
      <p className={styles.note} role="status">
        {status || "Choosing a button opens your email app or WhatsApp with your message filled in."}
      </p>
    </form>
  );
}
