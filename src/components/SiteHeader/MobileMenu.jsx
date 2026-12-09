import Link from "next/link";
import { solutions } from "../../content/solutions.js";
import ButtonLink from "../ButtonLink/ButtonLink.jsx";
import DivisionLink from "../DivisionLink/DivisionLink.jsx";
import Icon from "../Icon/Icon.jsx";
import styles from "./MobileMenu.module.css";

/** Full-screen navigation sheet for small screens. */
export default function MobileMenu({ id, open, links, onNavigate }) {
  return (
    <div id={id} className={styles.sheet} data-open={open} inert={!open}>
      <section aria-labelledby={`${id}-solutions`}>
        <h2 id={`${id}-solutions`} className={styles.label}>
          Solutions
        </h2>
        <ul role="list">
          {solutions.map((solution) => (
            <li key={solution.slug}>
              <DivisionLink solution={solution} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      </section>
      <nav aria-label="Mobile">
        <ul className={styles.links} role="list">
          {[...links, { href: "/contact", label: "Contact" }].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={styles.link} onClick={onNavigate}>
                {link.label}
                <Icon name="arrowRight" className={styles.arrow} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ButtonLink href="/contact" className={styles.cta}>
        Talk to our team
      </ButtonLink>
    </div>
  );
}
