import AnimatedNumber from "../AnimatedNumber/AnimatedNumber.jsx";
import styles from "./StatList.module.css";

/** Headline figures with their labels. */
export default function StatList({ stats, className = "", size = "regular" }) {
  return (
    <dl className={`${styles.list} ${className}`} data-size={size}>
      {stats.map((stat) => (
        <div key={stat.label} className={styles.stat}>
          <dt className={styles.label}>{stat.label}</dt>
          <dd className={styles.value}>
            <AnimatedNumber value={stat.value} />
            {stat.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
