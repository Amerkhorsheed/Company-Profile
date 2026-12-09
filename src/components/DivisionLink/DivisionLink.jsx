import Link from "next/link";
import ToneGlyph from "../ToneGlyph/ToneGlyph.jsx";
import styles from "./DivisionLink.module.css";

/** A compact link to one division page: glyph, name and a one-line description. */
export default function DivisionLink({ solution, onNavigate }) {
  return (
    <Link href={`/solutions/${solution.slug}`} className={`${styles.link} tone-${solution.tone}`} onClick={onNavigate}>
      <ToneGlyph icon={solution.icon} />
      <span className={styles.text}>
        <strong className={styles.name}>{solution.name}</strong>
        <span className={styles.line}>{solution.menuLine}</span>
      </span>
    </Link>
  );
}
