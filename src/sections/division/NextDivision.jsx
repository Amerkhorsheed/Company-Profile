import Link from "next/link";
import Icon from "../../components/Icon/Icon.jsx";
import ToneGlyph from "../../components/ToneGlyph/ToneGlyph.jsx";
import { solutions } from "../../content/solutions.js";
import styles from "./NextDivision.module.css";

/** A large link onward to the next division, so visitors can tour all five. */
export default function NextDivision({ slug }) {
  const index = solutions.findIndex((solution) => solution.slug === slug);
  const next = solutions[(index + 1) % solutions.length];
  return (
    <nav className="container section-tight" aria-label="Next solution">
      <Link href={`/solutions/${next.slug}`} className={`${styles.link} tone-${next.tone}`}>
        <span className={styles.meta}>
          <ToneGlyph icon={next.icon} size="lg" />
          <span>
            <span className={styles.label}>Next solution</span>
            <span className={styles.name}>{next.name}</span>
            <span className={styles.category}>{next.menuLine}</span>
          </span>
        </span>
        <Icon name="arrowRight" className={styles.arrow} />
      </Link>
    </nav>
  );
}
