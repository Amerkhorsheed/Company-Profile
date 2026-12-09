import StatList from "../../components/StatList/StatList.jsx";
import { mission, values, vision } from "../../content/company.js";
import { stats } from "../../content/site.js";
import styles from "./MissionVision.module.css";

/** Why the company exists, where it is headed, what it values, and the figures behind it. */
export default function MissionVision() {
  return (
    <section className="section" aria-label="Mission and vision">
      <div className={`container ${styles.layout}`}>
        <div className={`${styles.statements} reveal-children`}>
          <article className={styles.statement}>
            <h2 className={styles.label}>Our mission</h2>
            <p className={styles.text}>{mission}</p>
          </article>
          <article className={styles.statement}>
            <h2 className={styles.label}>Our vision</h2>
            <p className={styles.text}>{vision}</p>
          </article>
        </div>
        <div className={`${styles.side} reveal`}>
          <h2 className={styles.label}>What we value</h2>
          <ul className={styles.values} role="list">
            {values.map((value, index) => (
              <li key={value} className={styles.value} data-tile={index + 1}>
                {value}
              </li>
            ))}
          </ul>
          <StatList stats={stats} size="compact" />
        </div>
      </div>
    </section>
  );
}
