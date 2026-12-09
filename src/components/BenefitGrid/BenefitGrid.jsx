import ToneGlyph from "../ToneGlyph/ToneGlyph.jsx";
import styles from "./BenefitGrid.module.css";

/** What sets the company apart, as a grid of short statements. */
export default function BenefitGrid({ benefits }) {
  return (
    <ul className={`${styles.grid} reveal-children`} role="list">
      {benefits.map((benefit) => (
        <li key={benefit.title} className={styles.item}>
          <ToneGlyph icon={benefit.icon} size="lg" />
          <h3 className={styles.title}>{benefit.title}</h3>
          <p className={styles.text}>{benefit.description}</p>
        </li>
      ))}
    </ul>
  );
}
