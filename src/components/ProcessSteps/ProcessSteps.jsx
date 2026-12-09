import styles from "./ProcessSteps.module.css";

/** The delivery process as an ordered row of steps joined by a rail that draws in on scroll. */
export default function ProcessSteps({ steps }) {
  return (
    <div className={styles.wrap}>
      <span className={styles.rail} aria-hidden="true" />
      <ol className={styles.steps} role="list">
        {steps.map((step, index) => (
          <li key={step.title} className={styles.step} style={{ "--i": index }}>
            <span className={styles.marker} aria-hidden="true">
              <span />
            </span>
            <p className={styles.count}>Step {index + 1}</p>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.text}>{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
