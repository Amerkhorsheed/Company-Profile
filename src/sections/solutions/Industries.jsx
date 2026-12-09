import SectionHeader from "../../components/SectionHeader/SectionHeader.jsx";
import { industries } from "../../content/company.js";
import styles from "./Industries.module.css";

/** The sectors the company designs connected systems for. */
export default function Industries() {
  return (
    <section id="market-focus" className={`section theme-dark ${styles.band}`} aria-labelledby="industries-title">
      <div className="container">
        <SectionHeader
          id="industries-title"
          kicker="Market focus"
          title={industries.title}
          accent={industries.accent}
          intro={industries.paragraphs[0]}
          layout="split"
        />
        <ul className={`${styles.list} reveal-children`} role="list" aria-label="Industries we serve">
          {industries.list.map((industry) => (
            <li key={industry} className={styles.item}>
              {industry}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
