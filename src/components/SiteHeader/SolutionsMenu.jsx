import { solutions } from "../../content/solutions.js";
import DivisionLink from "../DivisionLink/DivisionLink.jsx";
import TextLink from "../TextLink/TextLink.jsx";
import styles from "./SolutionsMenu.module.css";

/** The desktop mega-menu panel listing every division. */
export default function SolutionsMenu({ id, open, onNavigate }) {
  return (
    <div id={id} className={styles.panel} data-open={open}>
      <ul className={styles.list} role="list">
        {solutions.map((solution) => (
          <li key={solution.slug}>
            <DivisionLink solution={solution} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
      <div className={`${styles.feature} theme-dark`}>
        <div>
          <strong className={styles.featureTitle}>Five disciplines. One connected system</strong>
          <p className={styles.featureText}>
            Software, energy, cybersecurity, smart systems and design, delivered by one integrated team.
          </p>
        </div>
        <TextLink href="/solutions">All solutions</TextLink>
      </div>
    </div>
  );
}
