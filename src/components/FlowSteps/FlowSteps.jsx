import Icon from "../Icon/Icon.jsx";
import styles from "./FlowSteps.module.css";

/** A short example user journey drawn as connected steps. */
export default function FlowSteps({ steps, label = "Example workflow" }) {
  return (
    <figure className={styles.flow}>
      <figcaption className={styles.caption}>{label}</figcaption>
      <ol className={styles.steps} role="list">
        {steps.map((step, index) => (
          <li key={step} className={styles.step}>
            <span className={styles.pill}>{step}</span>
            {index < steps.length - 1 && <Icon name="arrowRight" className={styles.arrow} />}
          </li>
        ))}
      </ol>
    </figure>
  );
}
