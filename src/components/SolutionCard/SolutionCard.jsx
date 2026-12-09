import Link from "next/link";
import DivisionArt from "../DivisionArt/DivisionArt.jsx";
import Icon from "../Icon/Icon.jsx";
import styles from "./SolutionCard.module.css";

/** A division preview: its illustration, name, focus and a one-line summary, linking to its page. */
export default function SolutionCard({ solution, size = "md" }) {
  return (
    <Link href={`/solutions/${solution.slug}`} className={`${styles.card} ${styles[size]} tone-${solution.tone}`}>
      <DivisionArt slug={solution.slug} className={styles.art} />
      <div className={styles.body}>
        <p className={styles.category}>{solution.category}</p>
        <h3 className={styles.name}>{solution.name}</h3>
        <p className={styles.summary}>{solution.summary}</p>
      </div>
      <span className={styles.go} aria-hidden="true">
        <Icon name="arrowUpRight" />
      </span>
    </Link>
  );
}
