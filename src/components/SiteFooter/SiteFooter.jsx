import Link from "next/link";
import { nav, site } from "../../content/site.js";
import { solutions } from "../../content/solutions.js";
import Logo from "../Logo/Logo.jsx";
import SmartLink from "../SmartLink/SmartLink.jsx";
import styles from "./SiteFooter.module.css";

const year = new Date().getFullYear();

/** Site-wide footer: brand, sitemap and contact details. */
export default function SiteFooter() {
  const { contact } = site;
  return (
    <footer className={`${styles.footer} theme-dark`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.about}>
          <Link href="/" className={styles.brand} aria-label="Techno Solutions home">
            <Logo />
          </Link>
          <p>{site.description}</p>
        </div>

        <nav aria-labelledby="footer-solutions">
          <h2 id="footer-solutions" className={styles.heading}>
            Solutions
          </h2>
          <ul role="list" className={styles.list}>
            {solutions.map((solution) => (
              <li key={solution.slug}>
                <Link href={`/solutions/${solution.slug}`}>{solution.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-company">
          <h2 id="footer-company" className={styles.heading}>
            Company
          </h2>
          <ul role="list" className={styles.list}>
            {[...nav.filter((link) => link.href !== "/solutions"), { href: "/contact", label: "Contact" }].map(
              (link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className={styles.heading}>
            Contact
          </h2>
          <address className={styles.list}>
            <SmartLink href={contact.email.href}>{contact.email.label}</SmartLink>
            <SmartLink href={contact.whatsapp.href}>
              {contact.whatsapp.label} <span className="sr-only">on WhatsApp</span>
            </SmartLink>
            <SmartLink href={contact.address.href}>{contact.address.label}</SmartLink>
          </address>
        </section>
      </div>

      <div className={`container ${styles.base}`}>
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p>{site.offices.join(" · ")}</p>
      </div>
    </footer>
  );
}
